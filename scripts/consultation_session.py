#!/usr/bin/env python3
"""Read a consented, active local chart and run the host-model conversation bridge. No files written."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import session_store


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--session', required=True)
    args = parser.parse_args()
    session = session_store._plain_path(args.session)
    session_store.load_session(session, require_consent=True)
    raw = sys.stdin.read(3500001)
    if len(raw) > 3500000:
        raise ValueError('INPUT_TOO_LARGE')
    data = json.loads(raw)
    if data.get('action') == 'begin':
        value = data['input']
        kind = value['kind']
        if value.get('source') is not None:
            raise ValueError('SOURCE_IS_PROGRAM_OWNED')
        value['sessionId'] = session.name
    elif data.get('action') == 'advance':
        value = data['state']
        kind = value['kind']
        if value.get('sessionId') != session.name:
            raise ValueError('SESSION_MISMATCH')
    else:
        raise ValueError('INVALID_ACTION')
    if kind not in ('birth', 'event'):
        raise ValueError('INVALID_KIND')
    source = session_store._read(session / ('chart.json' if kind == 'birth' else 'fusion.json'), max_size=1500000)
    source = json.loads(source)
    if data['action'] == 'advance':
        if value.get('source') != source:
            raise ValueError('SOURCE_MISMATCH')
    else:
        value['source'] = source
    env = {k: v for k, v in os.environ.items() if k.upper() in {'PATH', 'SYSTEMROOT', 'WINDIR', 'TMP', 'TEMP', 'TMPDIR'}}
    node = shutil.which('node')
    if not node:
        raise ValueError('NODE_REQUIRED')
    result = subprocess.run([node, str(Path(__file__).with_name('consultation.cjs'))],
        input=json.dumps(data, ensure_ascii=False), capture_output=True, text=True, encoding='utf-8',
        timeout=30, env=env, shell=False, creationflags=subprocess.CREATE_NO_WINDOW if os.name == 'nt' else 0)
    if result.returncode:
        raise ValueError('CONSULTATION_NODE_REJECTED_' + str(result.returncode))
    sys.stdout.write(result.stdout)


if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stdin.reconfigure(encoding='utf-8')
    try:
        main()
    except Exception as error:
        code=str(error) if isinstance(error,ValueError) and str(error).startswith('CONSULTATION_NODE_REJECTED_') else type(error).__name__
        sys.stderr.write('CONSULTATION_SESSION_REJECTED:'+code+'\n')
        sys.exit(1)
