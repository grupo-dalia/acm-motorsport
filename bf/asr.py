import sherpa_onnx, numpy as np, wave, json, subprocess, sys
M='/tmp/sherpa-onnx-whisper-base/'
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'base-encoder.int8.onnx',decoder=M+'base-decoder.int8.onnx',tokens=M+'base-tokens.txt',language='es',task='transcribe',num_threads=2)
for n in 'abc':
    out=subprocess.run(['ffmpeg','-i',f'{n}/vo.wav','-af','silencedetect=noise=-38dB:d=0.28','-f','null','-'],capture_output=True,text=True).stderr
    ev=[(l.split('silence_')[1].split(':')[0],float(l.split(': ')[1].split()[0])) for l in out.splitlines() if 'silence_start' in l or 'silence_end' in l]
    w=wave.open(f'{n}/vo.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768; d=len(x)/16000
    segs=[]; st=0.0
    for k,v in ev:
        if k=='start':
            if v-st>0.15: segs.append((st,v))
        else: st=v
    if d-st>0.2 and (not segs or segs[-1][0]!=st): segs.append((st,d))
    print('==',n,round(d,2))
    res=[]
    for a,b in segs:
        s=rec.create_stream(); s.accept_waveform(16000,x[max(0,int((a-0.1)*16000)):int((b+0.1)*16000)]); rec.decode_stream(s)
        print(f'{a:6.2f}-{b:6.2f} {s.result.text}'); res.append((round(a,2),round(b,2),s.result.text))
    json.dump(res,open(f'{n}/asr.json','w'),ensure_ascii=False)
    hop=640; m=len(x)//hop+1
    r=np.array([np.sqrt(np.mean(x[i*hop:(i+1)*hop]**2)) if i*hop<len(x) else 0 for i in range(m)])
    r=r/np.percentile(r[r>0.005],95); np.save(f'{n}/rms.npy',np.clip(r,0,1.2))
