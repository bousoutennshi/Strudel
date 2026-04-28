// =====================================================
// STAY (The Kid LAROI & Justin Bieber) インスパイア・ナイトコア EDM
// BPM 170 / C# minor / 進行: C#m - A - E - B (i - VI - III - VII)
// =====================================================
setcpm(170/4)

// サイドチェイン LFO (キックでダッキング)
const duck     = saw.range(0.25, 1).fast(4)
const duckDeep = saw.range(0.1,  1).fast(4)

// =====================================================
// 楽曲の核 — STAY 象徴のプラックフック
// 各コードの 1-3-5-7 上昇形 → 5-3 で帰る (8分音符 8つ)
// =====================================================
const pluckHook = "<[c#5 e5 g#5 b5 g#5 e5 c#5 e5] [a4 c#5 e5 g#5 e5 c#5 a4 c#5] [e5 g#5 b5 e6 b5 g#5 e5 g#5] [b4 d#5 f#5 a#5 f#5 d#5 b4 d#5]>"

// オクターブ上のキラキラ版 (Drop 用)
const pluckHigh = "<[c#6 e6 g#6 b6 g#6 e6 c#6 e6] [a5 c#6 e6 g#6 e6 c#6 a5 c#6] [e6 g#6 b6 e7 b6 g#6 e6 g#6] [b5 d#6 f#6 a#6 f#6 d#6 b5 d#6]>"

// コード進行 (パッド/スタブ用)
const chordProg = "<[c#4,e4,g#4] [a3,c#4,e4] [e4,g#4,b4] [b3,d#4,f#4]>"

// ベースライン (ルート音)
const bassLine = "<c#2 a1 e2 b1>"

// =====================================================
// Intro (4 cycles): プラックフック + ふんわりパッド
// =====================================================
const intro = stack(
  note(pluckHook).s("triangle").gain(0.55).room(0.55).delay(0.3).delaytime(0.375).delayfeedback(0.4),
  note(chordProg).s("sawtooth").lpf(700).gain(0.15).attack(0.6).release(2).room(0.6),
)

// =====================================================
// Verse (8 cycles): ハーフタイム的キック + プラック
// =====================================================
const verse = stack(
  s("bd ~ ~ ~ ~ ~ bd ~").gain(0.85),
  s("~ ~ ~ ~ cp ~ ~ ~").gain(0.7).room(0.25),
  s("hh*4").gain(0.35),
  note(pluckHook).s("triangle").gain(0.6).room(0.4).delay(0.25).delaytime(0.375).delayfeedback(0.35),
  note(bassLine).s("sawtooth").lpf(500).gain(0.5).attack(0.01).release(0.4),
  note(chordProg).s("sawtooth").lpf(900).gain(0.13).attack(0.4).release(2).room(0.5),
)

// =====================================================
// Pre-Chorus (4 cycles): HH 8分 + 最後にスネアロール
// =====================================================
const preChorus = stack(
  s("bd ~ ~ ~ bd ~ ~ bd").gain(0.9),
  s("~ ~ cp ~ ~ ~ cp ~").gain(0.75),
  s("hh*8").gain(0.45),
  s("sd*16").mask("<0 0 0 1>").gain(0.5).room(0.3),
  note(pluckHook).s("triangle").gain(0.65).room(0.35).delay(0.2).delaytime(0.375).delayfeedback(0.4),
  note(bassLine).s("sawtooth").lpf(700).gain(0.55).attack(0.005).release(0.3),
  note(chordProg).s("sawtooth").lpf(1200).gain(0.18).attack(0.3).release(1.5).room(0.4),
)

// =====================================================
// Drop / Chorus (8 cycles): 4つ打ち + ダブルプラック
// =====================================================
const drop = stack(
  // 1拍目クラッシュ (1サイクル目のみ)
  s("crash ~ ~ ~ ~ ~ ~ ~").mask("<1 0 0 0 0 0 0 0>").gain(0.7).room(0.4),
  // 4つ打ちキック
  s("bd*4").gain(1.1).shape(0.3),
  // クラップ 2-4
  s("~ cp ~ cp").gain(0.85).room(0.3),
  // 8分ハット + オープン
  s("hh*8").gain(0.5),
  s("~ ~ oh ~ ~ ~ oh ~").gain(0.5).room(0.2),
  // メインプラック (オクターブ高、キラキラ)
  note(pluckHigh).s("triangle").gain(0.7).room(0.35).delay(0.22).delaytime(0.375).delayfeedback(0.4),
  // 厚いリード (saw 二重デチューン)
  note(pluckHook).s("sawtooth").gain(0.32).lpf(3500).attack(0.005).release(0.15).mul(duck),
  note(pluckHook).add(0.05).s("sawtooth").gain(0.30).lpf(3500).attack(0.005).release(0.15).mul(duck),
  // ディストーションサブベース
  note(bassLine).s("sawtooth").lpf(700).gain(0.7).shape(0.4).mul(duckDeep),
  // 4つ打ちサイドベース (リズム強化)
  note(bassLine).struct("1 1 1 1").s("sawtooth").lpf(1300).gain(0.32).attack(0.005).release(0.1),
  // 8分コードスタブ
  note(chordProg).fast(2).s("sawtooth").lpf(2500).gain(0.22).attack(0.01).release(0.2).mul(duck),
)

// =====================================================
// Bridge (4 cycles): 抜き気味、プラック+パッド+サブ
// =====================================================
const bridge = stack(
  s("bd ~ ~ ~ ~ ~ ~ ~").gain(0.7),
  s("~ ~ ~ ~ cp ~ ~ ~").gain(0.55).room(0.4),
  note(pluckHook).s("triangle").gain(0.55).room(0.6).delay(0.3).delaytime(0.375).delayfeedback(0.45),
  note(chordProg).s("sawtooth").lpf(900).gain(0.18).attack(0.8).release(2.5).room(0.7),
  note(bassLine).s("sine").gain(0.4).attack(0.05).release(0.5),
)

// =====================================================
// Final Drop (8 cycles): 全部入りフィナーレ
// =====================================================
const finalDrop = stack(
  s("crash ~ ~ ~ ~ ~ ~ ~").mask("<1 0 0 0 0 0 0 0>").gain(0.75).room(0.4),
  s("bd*4").gain(1.15).shape(0.35),
  s("~ cp ~ cp").gain(0.9).room(0.3),
  s("hh*16").gain(0.45),
  s("~ ~ oh ~ ~ ~ oh ~").gain(0.55).room(0.2),
  // 二重プラック (高低重ね)
  note(pluckHigh).s("triangle").gain(0.7).room(0.35).delay(0.22).delaytime(0.375).delayfeedback(0.4),
  note(pluckHook).s("triangle").gain(0.6).room(0.3),
  // 厚いリード
  note(pluckHook).s("sawtooth").gain(0.34).lpf(4000).attack(0.005).release(0.15).mul(duck),
  note(pluckHook).add(0.07).s("sawtooth").gain(0.32).lpf(4000).attack(0.005).release(0.15).mul(duck),
  // オクターブ上ハーモニー
  note(pluckHook).add(12).s("triangle").gain(0.25).room(0.3),
  // ベース
  note(bassLine).s("sawtooth").lpf(800).gain(0.75).shape(0.45).mul(duckDeep),
  note(bassLine).struct("1 1 1 1").s("sawtooth").lpf(1500).gain(0.35),
  // コードスタブ
  note(chordProg).fast(2).s("sawtooth").lpf(2800).gain(0.25).attack(0.01).release(0.2).mul(duck),
)

// =====================================================
// Outro (4 cycles): プラックがフェード
// =====================================================
const outro = stack(
  note(pluckHook).s("triangle").gain(0.5).room(0.7).delay(0.4).delaytime(0.375).delayfeedback(0.5),
  note(chordProg).s("sawtooth").lpf(600).gain(0.13).attack(0.8).release(3).room(0.7),
)

// =====================================================
// 楽曲構成 (合計 64 cycles ≒ 1:30)
//   Intro 4 → Verse 8 → Pre 4 → Drop 8 → Verse 8 → Pre 4 →
//   Drop 8 → Bridge 4 → FinalDrop 8 → Outro 4
// =====================================================
arrange(
  [4, intro],
  [8, verse],
  [4, preChorus],
  [8, drop],
  [8, verse],
  [4, preChorus],
  [8, drop],
  [4, bridge],
  [8, finalDrop],
  [4, outro],
)
