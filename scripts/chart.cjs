/** Managed Bazi+Ziwei CLI adapter. Delegates to the same consented session flow. */
'use strict';
const path = require('node:path');
const {spawnSync} = require('node:child_process');
function main(argv) {
  let session;
  const birth = [];
  for (let i=0;i<argv.length;i++) {
    const arg=argv[i];
    if (arg==='--session' || arg.startsWith('--session=')) {
      if (session!==undefined) throw new Error('Only one --session is accepted');
      session=arg==='--session'?argv[++i]:arg.slice('--session='.length);
      if (!session || session.startsWith('--')) throw new Error('An explicit --session path is required');
    } else {
      if (arg==='--output' || arg.startsWith('--output=')) throw new Error('Output is fixed to the managed session/chart.json; --output is not accepted');
      birth.push(arg);
    }
  }
  if (!session) throw new Error('A consented, unexpired --session is required. Use session_store.py init/prepare, show its notice, and record explicit user consent before confirm/run.');
  const python=process.env.PYTHON===undefined?'python':process.env.PYTHON;
  if (!python || python!==python.trim() || /[\0\r\n]/.test(python) || /^["']|["']$/.test(python)) throw new Error('PYTHON must name one unquoted executable');
  const result=spawnSync(python,[path.join(__dirname,'session_store.py'),'run','--session',session,'--kind','birth','--',...birth],{
    encoding:'utf8',shell:false,windowsHide:true,timeout:150000,maxBuffer:16*1024*1024,
    env:{...process.env,PYTHONUTF8:'1',PYTHONIOENCODING:'utf-8',PYTHONDONTWRITEBYTECODE:'1'},
  });
  if(result.error)throw result.error;
  if(result.stdout)process.stdout.write(result.stdout);
  if(result.stderr)process.stderr.write(result.stderr);
  process.exitCode=result.status===null?1:result.status;
}
try {main(process.argv.slice(2));} catch(error) {process.stderr.write('出生排盘未完成：'+error.message+'\n');process.exitCode=1;}
