import contextlib
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT=Path(__file__).resolve().parents[1]
SCRIPTS=ROOT/'scripts'
sys.path.insert(0,str(SCRIPTS))
import session_store as store

@contextlib.contextmanager
def session(consent=True):
    with tempfile.TemporaryDirectory(prefix='skill-websync-') as folder:
        base=Path(folder)/'private'
        store.init_root(base)
        info=store.prepare(base,24)
        current=Path(info['session'])
        if consent:store.confirm(current,info['noticeSha256'],explicit_request=True)
        try:yield current
        finally:
            if current.exists():
                plan=store.cleanup_plan(base,current.name,include_active=True)
                store.cleanup(base,plan['planSha256'],current.name,include_active=True)

class BridgeTests(unittest.TestCase):
    def call(self,current,data,ok=True):
        p=subprocess.run([sys.executable,str(SCRIPTS/'consultation_session.py'),'--session',str(current)],
            input=json.dumps(data,ensure_ascii=False),text=True,encoding='utf-8',capture_output=True,timeout=45)
        self.assertEqual(p.returncode==0,ok,p.stderr)
        return json.loads(p.stdout) if ok else p.stderr
    def chart(self,current):
        value={'question':{'text':'合成问题'},'methods':{'liuyao':{'signal':'六冲'},'qimen':{'signal':'空亡'}}}
        store._write(current/'fusion.json',value)
        return value
    def test_consent_required_before_any_interpretation(self):
        with session(False) as current:
            self.call(current,{'action':'begin','input':{'kind':'event','question':'合成问题'}},ok=False)
    def test_active_private_source_is_derived_and_cannot_be_replaced(self):
        with session() as current:
            source=self.chart(current)
            files={p.name:p.read_bytes() for p in current.iterdir()}
            begin={'action':'begin','input':{'kind':'event','language':'zh','question':'合成问题'}}
            result=self.call(current,begin)
            self.assertEqual(result['status'],'needs_model')
            self.assertEqual(result['state']['source'],source)
            self.assertEqual(files,{p.name:p.read_bytes() for p in current.iterdir()})
            self.call(current,{'action':'begin','input':{**begin['input'],'source':source}},ok=False)
            result['state']['source']['methods']['liuyao']['signal']='虚构'
            self.call(current,{'action':'advance','state':result['state']},ok=False)
    def test_another_session_id_and_missing_chart_are_rejected(self):
        with session() as current:
            self.call(current,{'action':'begin','input':{'kind':'birth','question':'合成问题'}},ok=False)
            self.chart(current)
            result=self.call(current,{'action':'begin','input':{'kind':'event','question':'合成问题'}})
            result['state']['sessionId']='s-'+'b'*32
            self.call(current,{'action':'advance','state':result['state']},ok=False)
    def test_coin_cast_keeps_all_moving_lines_and_allows_static_hexagram(self):
        for totals in ['7,8,7,8,7,8','6,7,8,9,6,9']:
            with self.subTest(totals=totals),session() as current:
                args=['--question=合成问题：月底能否签约','--category=career','--method=coins','--numbers='+totals,
                      '--year=2026','--month=12','--day=25','--hour=9','--minute=0','--timeZone=8','--timeBasis=local']
                store.run(current,'event',args)
                value=json.loads((current/'fusion.json').read_text(encoding='utf-8'))
                self.assertIn('liuyao',value['methods']);self.assertIn('qimen',value['methods'])
                self.assertEqual(len(value['diagramData']['rows']),6)
                moving=[x for x in value['diagramData']['rows'] if x['moving']]
                self.assertEqual(len(moving),0 if totals=='7,8,7,8,7,8' else 4)
                self.assertEqual(value['question']['text'],'合成问题：月底能否签约')
                rendered=subprocess.run([sys.executable,str(SCRIPTS/'diagram_render.py'),'--fusion',str(current/'fusion.json'),'--out',str(current/'diagram-output')],capture_output=True,text=True,encoding='utf-8',timeout=45)
                self.assertEqual(rendered.returncode,0,rendered.stderr)
                self.assertTrue((current/'diagram-output/diagram.png').read_bytes().startswith(bytes([137,80,78,71,13,10,26,10])))
    @unittest.skipUnless(os.name=='nt','Windows short-path preservation')
    def test_windows_short_path_is_preserved_for_session_marker_identity(self):
        import ctypes
        with tempfile.TemporaryDirectory(prefix='skill-websync-short-') as folder:
            kernel=ctypes.WinDLL('kernel32',use_last_error=True)
            kernel.GetShortPathNameW.argtypes=[ctypes.c_wchar_p,ctypes.c_wchar_p,ctypes.c_uint]
            buffer=ctypes.create_unicode_buffer(32768)
            self.assertTrue(kernel.GetShortPathNameW(folder,buffer,len(buffer)))
            base=Path(buffer.value)/'private'
            store.init_root(base);info=store.prepare(base,24);current=Path(info['session'])
            try:
                store.confirm(current,info['noticeSha256'],explicit_request=True)
                self.chart(current)
                result=self.call(current,{'action':'begin','input':{'kind':'event','question':'合成问题'}})
                self.assertEqual(result['status'],'needs_model')
            finally:
                plan=store.cleanup_plan(base,current.name,include_active=True)
                store.cleanup(base,plan['planSha256'],current.name,include_active=True)
    def test_birth_engine_runs_unchanged_and_enters_the_same_consultation_gate(self):
        with session() as current:
            store.run(current,'birth',['--year=2000','--month=1','--day=1','--hour=12','--minute=0',
                      '--gender=male','--calendar=solar','--timeZone=8','--currentYear=2026'])
            source=json.loads((current/'chart.json').read_text(encoding='utf-8'))
            self.assertTrue(source['bazi']);self.assertTrue(source['ziwei'])
            result=self.call(current,{'action':'begin','input':{'kind':'birth','question':'合成问题：适合怎样的工作？'}})
            self.assertEqual(result['status'],'needs_model')
    def test_invalid_dates_and_coin_totals_do_not_create_a_chart(self):
        for patch in [['--numbers=1,2,3,4,5,6'],['--day=31','--month=2']]:
            with session() as current:
                args=['--question=合成问题','--category=career','--method=coins','--numbers=6,7,8,9,7,8',
                      '--year=2026','--month=12','--day=25','--hour=9','--minute=0','--timeZone=8']+patch
                with self.assertRaises(Exception):store.run(current,'event',args)
                self.assertFalse((current/'fusion.json').exists())

if __name__=='__main__':unittest.main()
