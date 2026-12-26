/** Sonido sintetizado (sin archivos): diésel, rodadura y avisos. */
export class GameAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode; private osc: OscillatorNode[] = []; private engine!: GainNode; private low!: BiquadFilterNode; private road!: GainNode;
  private on = true;

  start() {
    if (this.ctx) { void this.ctx.resume(); return; }
    try {
      const c = (this.ctx = new AudioContext());
      this.master = c.createGain(); this.master.gain.value = this.on ? 0.5 : 0; this.master.connect(c.destination);
      this.low = c.createBiquadFilter(); this.low.type = "lowpass"; this.low.frequency.value = 300; this.low.connect(this.master);
      this.engine = c.createGain(); this.engine.gain.value = 0; this.engine.connect(this.low);
      for (const [type, k] of [["sawtooth", 1], ["square", 0.5], ["sawtooth", 2.02]] as const) {
        const o = c.createOscillator(), g = c.createGain(); o.type = type; g.gain.value = k === 2.02 ? 0.25 : 0.5; o.connect(g).connect(this.engine); o.start(); this.osc.push(o);
      }
      const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0, v = 0; i < len; i++) { v = v * 0.93 + (Math.random() * 2 - 1) * 0.07; d[i] = v * 3; }
      const n = c.createBufferSource(); n.buffer = buf; n.loop = true;
      this.road = c.createGain(); this.road.gain.value = 0; n.connect(this.road).connect(this.master); n.start();
    } catch { this.ctx = null; }
  }

  update(speed: number, gas: number, ground: boolean) {
    const c = this.ctx; if (!c) return;
    const v = Math.abs(speed), gears = [0, 6, 12, 19, 27, 40];
    let g = 0; while (g < 4 && v > gears[g + 1]!) g++;
    const rev = (v - gears[g]!) / (gears[g + 1]! - gears[g]!), f = 26 + (g ? 16 : 0) + rev * (g ? 26 : 40) + gas * 4, t = c.currentTime;
    this.osc.forEach((o, i) => o.frequency.setTargetAtTime(f * [1, 0.5, 2.02][i]!, t, 0.05));
    this.engine.gain.setTargetAtTime(0.16 + gas * 0.16, t, 0.08);
    this.low.frequency.setTargetAtTime(240 + rev * 260 + gas * 380, t, 0.08);
    this.road.gain.setTargetAtTime(ground ? Math.min(v / 30, 1) * 0.5 : 0.02, t, 0.1);
  }

  /** Pitido corto. */
  beep(freq: number, dur = 0.09, vol = 0.12) {
    const c = this.ctx; if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = freq; g.gain.setValueAtTime(vol, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
    o.connect(g).connect(this.master); o.start(); o.stop(c.currentTime + dur);
  }
  thump() { this.beep(58, 0.28, 0.7); }
  silence() { if (this.ctx) { this.engine.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1); this.road.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1); } }
  mute(m: boolean) { this.on = !m; if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.5, this.ctx.currentTime, 0.02); }
  close() { void this.ctx?.close(); this.ctx = null; this.osc = []; }
}
