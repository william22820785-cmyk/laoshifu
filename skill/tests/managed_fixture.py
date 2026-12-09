"""Synthetic consented sessions for CLI fixtures; never patches product guards."""
from contextlib import contextmanager
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile


@contextmanager
def managed_session(scripts):
    scripts = Path(scripts).resolve()
    # OS temp stays outside the checkout: session_store intentionally rejects
    # private stores below a Git repository. Every fixture gets a fresh session.
    with tempfile.TemporaryDirectory(prefix='laoshifu-ci-') as temp:
        base = Path(temp).resolve() / 'private-sessions'
        env = dict(os.environ, PYTHONUTF8='1', PYTHONDONTWRITEBYTECODE='1')

        def command(*arguments):
            result = subprocess.run(
                [sys.executable, str(scripts / 'session_store.py'), *arguments],
                cwd=temp, env=env, capture_output=True, text=True,
                encoding='utf-8', timeout=60,
            )
            if result.returncode:
                raise AssertionError(f'Synthetic session setup failed: {result.stdout}\n{result.stderr}')
            return json.loads(result.stdout)

        command('init', '--base', str(base))
        prepared = command('prepare', '--base', str(base))
        session = Path(prepared['session'])
        assert session.parent == base and session.name.startswith('s-')
        # The notice is confirmed only for generated synthetic test fixtures.
        assert prepared['notice'] and prepared['noticeSha256']
        confirmed = command('confirm', '--session', str(session),
                            '--notice-sha256', prepared['noticeSha256'], '--explicit-request')
        assert confirmed['confirmed'] is True
        yield session
