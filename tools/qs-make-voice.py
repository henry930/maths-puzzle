#!/usr/bin/env python3
"""Record the Quick Sums voice clips with the open-source Kokoro model (voice 'af_heart' = the same 'Heart' voice as every game intro).
   node tools/qs-voice-texts.js /tmp/qsv.json
   python3 tools/qs-make-voice.py /tmp/qsv.json audio/quicksums <model.onnx> <voices.bin>
Resumable: clips that already exist are skipped. Output: trimmed mono 24 kHz mp3, one file per phrase (file name = hash of the phrase)."""
import sys,os,json,subprocess,tempfile,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
texts=json.load(open(sys.argv[1]));out=sys.argv[2];os.makedirs(out,exist_ok=True)
k=Kokoro(sys.argv[3],sys.argv[4])
todo=[(h,t) for h,t in texts.items() if not os.path.exists(f'{out}/{h}.mp3')]
print(len(todo),'to record',flush=True)
for i,(h,t) in enumerate(todo):
    a,sr=k.create(t,voice='af_heart',speed=0.95,lang='en-us')
    a=np.asarray(a,dtype='float32');pk=float(np.max(np.abs(a))) or 1.0;a=a/pk*0.85          # even loudness
    with tempfile.NamedTemporaryFile(suffix='.wav',delete=False) as f: w=f.name
    sf.write(w,a,sr)
    trim='silenceremove=start_periods=1:start_silence=0.03:start_threshold=-42dB'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af',f'{trim},areverse,{trim},areverse','-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','32k',f'{out}/{h}.mp3'],check=True)
    os.unlink(w)
    if i%20==0: print(i,'/',len(todo),t[:40],flush=True)
print('done')
