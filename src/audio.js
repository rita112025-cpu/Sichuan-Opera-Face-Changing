/* 聲音：鑼、鼓、木魚、嗩吶都用 Web Audio 現場合成，沒有音檔。第一次點擊前不會建立。 */
const Sound = (() => {
  let A = null, out = null, noiseBuf = null, muted = false; const NOTE = { L: 587.33, R: 440, U: 783.99, D: 392 }; // 四張臉各一個音
  function init(ctx) { if (A) { if (A.state !== 'running' && A.resume) A.resume().catch(() => {}); return; }
    try { const K = window.AudioContext || window.webkitAudioContext; if (!ctx && !K) return; A = ctx || new K({ latencyHint: 'interactive' }); } catch (e) { A = null; return; }
    const comp = A.createDynamicsCompressor(); comp.threshold.value = -12; comp.ratio.value = 5; comp.attack.value = .003; comp.release.value = .16; out = A.createGain(); out.gain.value = muted ? 0 : .6; out.connect(comp); comp.connect(A.destination);
    noiseBuf = A.createBuffer(1, A.sampleRate, A.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; if (A.state !== 'running' && A.resume) A.resume().catch(() => {}); }
  const env = (t, v, dec, att = .002) => { const g = A.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + att + dec); g.connect(out); return g; };
  const osc = (t, type, f0, f1, v, dec, att) => { const o = A.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dec * .7); o.connect(env(t, v, dec, att)); o.start(t); o.stop(t + dec + .1); return o; };
  const noise = (t, type, f0, f1, q, v, dec, att) => { const s = A.createBufferSource(), f = A.createBiquadFilter(); s.buffer = noiseBuf; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t + dec); s.connect(f); f.connect(env(t, v, dec, att)); s.start(t, Math.random() * .5); s.stop(t + dec + (att || 0) + .1); };
  const S = {
    ban(t, v = 1) { osc(t, 'sine', 1180, 900, .34 * v, .055); osc(t, 'triangle', 2300, 1900, .12 * v, .03); },
    drum(t, v = 1) { osc(t, 'sine', 170, 72, .72 * v, .24); noise(t, 'lowpass', 900, 200, .7, .3 * v, .07); },
    small(t, v = 1) { for (const [r, a] of [[1, .2], [1.52, .1], [2.31, .07]]) osc(t, 'triangle', 640 * r, 760 * r, a * v, .3); noise(t, 'bandpass', 3200, 2600, 1.2, .1 * v, .12); }, // 小鑼：尾音上揚
    gong(t, v = 1) { for (const [f, a, d] of [[132, .34, 1.7], [198, .24, 1.4], [271, .18, 1.1], [352, .13, .8], [467, .1, .6], [611, .07, .4]]) osc(t, 'sine', f * 1.04, f * .97, a * v, d, .006); noise(t, 'bandpass', 1500, 500, .8, .22 * v, .5); },
    cym(t, v = 1) { noise(t, 'highpass', 5200, 7000, .6, .3 * v, .26); noise(t, 'bandpass', 3400, 2800, 2.5, .16 * v, .16); },
    horn(t, dir, v = 1, len = .26) { const f = NOTE[dir] || 587; const o = A.createOscillator(), o2 = A.createOscillator(), b = A.createBiquadFilter(), g = env(t, .17 * v, len, .018); o.type = 'sawtooth'; o2.type = 'square'; o.frequency.setValueAtTime(f * .94, t); o.frequency.linearRampToValueAtTime(f, t + .045); o2.frequency.value = f * 1.004; b.type = 'bandpass'; b.frequency.value = f * 2.6; b.Q.value = 1.1; o.connect(b); o2.connect(b); b.connect(g); o.start(t); o2.start(t); o.stop(t + len + .1); o2.stop(t + len + .1); },
    pluck(t, f, v = 1) { osc(t, 'triangle', f, f * .998, .16 * v, .42); osc(t, 'sine', f * 2, f * 2, .06 * v, .2); },
    whoosh(t, v = 1) { noise(t, 'bandpass', 500, 3000, .9, .42 * v, .13, .03); },
    rip(t) { noise(t, 'bandpass', 1500, 380, 1.6, .5, .22); osc(t, 'sawtooth', 196, 122, .1, .3); },
    boo(t) { for (const f of [150, 178, 131]) osc(t, 'sawtooth', f, f * .7, .06, .8, .08); noise(t, 'lowpass', 520, 260, .8, .35, .8, .1); },
    cheer(t, v = 1) { noise(t, 'bandpass', 900, 1300, 1, .3 * v, 1.1, .1); noise(t, 'bandpass', 2300, 2600, 1.4, .12 * v, 1, .16); for (let i = 0; i < 16; i++) noise(t + .05 + i * .06 + Math.random() * .03, 'bandpass', 1500 + Math.random() * 900, 1300, 1.6, .15 * v, .03); },
    tick(t) { osc(t, 'sine', 880, 990, .12, .06); }
  };
  return { init, S, play(n, delay = 0, ...a) { if (A && !muted) try { S[n](A.currentTime + Math.max(.001, delay), ...a); } catch (e) {} },
    lat() { return A && !muted ? Math.min(.25, Math.max(0, (A.outputLatency || A.baseLatency || 0))) : 0; }, get on() { return !!A; }, get muted() { return muted; },
    mute(m) { muted = m; if (out) out.gain.setTargetAtTime(m ? 0 : .6, A.currentTime, .015); }, sleep(z) { if (A && A.suspend) (z ? A.suspend() : A.resume()).catch(() => {}); } };
})();
