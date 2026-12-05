import sherpa_onnx, numpy as np, wave, json
M='/tmp/sherpa-onnx-whisper-base/'
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'base-encoder.int8.onnx',decoder=M+'base-decoder.int8.onnx',tokens=M+'base-tokens.txt',language='es',task='transcribe',num_threads=2)
w=wave.open('vo.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
segs=[(1.71,4.23),(4.75,8.46),(8.83,10.38),(10.89,12.40),(13.07,17.50),(17.99,20.21),(20.68,22.48),(22.99,24.92),(25.41,27.24),(27.64,29.43),(29.91,32.77),(33.11,36.34),(36.74,38.78),(39.22,45.50),(46.06,47.18),(47.55,49.83),(50.46,53.08)]
out=[]
for a,b in segs:
    s=rec.create_stream(); s.accept_waveform(16000,x[int((a-0.1)*16000):int((b+0.1)*16000)]); rec.decode_stream(s)
    print(f'{a:6.2f}-{b:6.2f} {s.result.text}'); out.append((a,b,s.result.text))
json.dump(out,open('segs.json','w'),ensure_ascii=False)
