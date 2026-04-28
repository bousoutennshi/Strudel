// Milky Way inspired - Hyperpop × J-POP × EDM（エモ寄り）
// RiN feat. Angelize 「無限 The Milky Way!」をインスパイア源に、
// ボーカル部分をシンセメロディに置き換えたインスト版
//
// 170 BPM / Bb minor / 進行: Gb - Ab - Bbm - Db (VI-VII-i-III=王道進行)
// Intro(4) → Verse(8) → Pre(8) → Brk(1) → Chorus(16)
// → Verse(8) → Pre(8) → Brk(1) → Chorus(16)
// → Bridge(4) → Build(4) → Brk(1) → FinalChorus(16) → Outro(4)
// 計99サイクル ≈ 2:20
//
// Hyperpop要素:
//   - 歪ませたサブベース(shape)、4分刻みミッドベース
//   - 3層リード(メインFM + supersaw厚み + オクターブ上ハモリ)
//   - 32分ハットロール、トラップ系 808 キック、ピッチ揺らぎ

setcpm(170 / 4)

// サイドチェインLFO
const duck = saw.range(0.25, 1).fast(4)
const duckDeep = saw.range(0.1, 1).fast(4)

// コード進行・ベース・メロディは共通モチーフとして const 化
const chordProg = "<[gb3,bb3,db4,f4] [ab3,c4,eb4,g4] [bb3,db4,f4,ab4] [db4,f4,ab4,c5]>"
const bassLine  = "<gb1 ab1 bb1 db2>"
// サビ頂点メロディ: 各コードで「連打+跳躍」、最後のコードで最高音 db7 に到達
const hookLead  = "<[bb5 db6 bb5 f6 bb5 db6 f6 gb6] [c6 eb6 c6 g6 c6 eb6 g6 ab6] [db6 f6 db6 ab6 db6 f6 ab6 bb6] [f6 ab6 f6 c7 f6 ab6 c7 db7]>"

// ============================================================
// INTRO: キラキラ系シンセ + パッドの静かな幕開け
// ============================================================
const intro = stack(
  // 高音アルペジオ（浮遊感）
  note("<[bb5 db6 f6 ab6 f6 db6] [c6 eb6 g6 c7 g6 eb6] [db6 f6 ab6 db7 ab6 f6] [eb6 g6 bb6 eb7 bb6 g6]>*2")
    .s("triangle")
    .gain(0.32)
    .attack(0.001).release(0.3)
    .delay(0.7).delaytime(3/16).delayfeedback(0.65)
    .room(0.9)
    .pan(sine.range(0.3, 0.7).slow(4)),

  // パッド（M7コードでエモ）
  note(chordProg)
    .s("supersaw").detune(0.4)
    .lpf(sine.range(800, 2200).slow(4))
    .attack(1.5).release(2)
    .gain(0.35)
    .room(0.9)
    .tremolosync(16).tremolodepth(0.3),

  // サブベースパルス
  note(bassLine)
    .s("sine").gain(0.3)
    .attack(0.4).release(0.8),
)

// ============================================================
// VERSE: 808系トラップビート、抑えた伴奏
// ============================================================
const verse = stack(
  // 808トラップキック（シンコペ）
  s("bd ~ [~ bd] ~ ~ bd ~ bd")
    .gain(1.05).shape(0.3)
    .lpf(220),

  // スネア 2・4
  s("~ sd ~ sd").gain(0.7).room(0.3),

  // ハット（16分、たまに32分）
  s("hh*16").gain(perlin.range(0.22, 0.45)).hpf(7000)
    .sometimesBy(0.1, fast(2)),

  // サブベース
  note(bassLine)
    .s("sine").gain(0.55).shape(0.2)
    .attack(0.005).release(0.7),

  // ピアノ: コードアルペジオ
  note("<[gb3 bb3 db4 f4] [ab3 c4 eb4 g4] [bb3 db4 f4 ab4] [db4 f4 ab4 c5]>")
    .s("piano")
    .gain(0.42)
    .attack(0.005).release(0.4)
    .room(0.6)
    .pan(sine.range(0.4, 0.6).slow(4)),

  // 静かな中音メロディ（Verse のモチーフ）
  note("<[~ bb4 ~ db5] [~ c5 ~ eb5] [~ db5 ~ f5] [~ eb5 ~ g5]>*2")
    .s("triangle")
    .gain(0.35)
    .attack(0.001).release(0.3)
    .delay(0.5).delaytime(3/16).delayfeedback(0.45)
    .room(0.6),
)

// ============================================================
// PRE-CHORUS: サビに向けて盛り上げ
// ============================================================
const pre = stack(
  // 4つ打ちキック
  s("bd*4").gain(0.95).shape(0.25).fast("<1 1 1 1 1 1 2 2>"),

  // クラップ 2・4
  s("~ cp ~ cp").gain(0.78).room(0.4).fast("<1 1 1 1 1 1 2 2>"),

  // ハット（16分、終盤加速）
  s("hh*16").gain(perlin.range(0.26, 0.5)).hpf(7000)
    .sometimesBy(0.2, fast(2)),

  // スネアロール（加速）
  s("sd")
    .fast("<1 2 4 4 8 8 16 16>")
    .gain(saw.range(0.3, 0.75).slow(8))
    .room(0.3),

  // ノイズライザー
  s("white*32")
    .lpf(saw.range(200, 13000).slow(8))
    .gain(saw.range(0.12, 0.55).slow(8)),

  // ベース（フィルター開放）
  note("<gb1 ab1 bb1 db2>*2")
    .s("supersaw").detune(0.4)
    .lpf(saw.range(350, 2500).slow(8))
    .gain(0.55)
    .attack(0.005).release(0.1),

  // ブリッジメロディ（Pre用、音域段階上昇）
  note("<[bb4 db5 f5 bb5] [c5 eb5 g5 c6] [db5 f5 ab5 db6] [eb5 g5 bb5 eb6]>*2")
    .add("<0 0 0 0 12 12 12 12>")
    .s("sawtooth").fm(2).fmh(2)
    .lpf(saw.range(1500, 6800).slow(8))
    .gain(saw.range(0.28, 0.55).slow(8))
    .attack(0.005).release(0.13)
    .delay(0.45).delaytime(3/16).delayfeedback(0.55)
    .room(0.5)
    .pan(sine.range(0.3, 0.7).slow(3)),

  // トップメロディ（最終2サイクルで駆け上がり）
  note("<~ ~ ~ ~ ~ ~ [bb5 db6 f6 bb6 db7 f7 bb7 db8] [c6 eb6 g6 c7 eb7 g7 c8 eb8]>")
    .s("triangle")
    .gain(0.5)
    .attack(0.001).release(0.1)
    .delay(0.3).delaytime(1/8).delayfeedback(0.45)
    .room(0.4),
)

// ============================================================
// BREAK: サビ直前の1サイクル（後半は静寂）
// ============================================================
const brk = stack(
  s("cr").speed(-1).gain(1).room(0.7),

  s("white*32")
    .lpf(saw.range(8000, 16000).fast(2))
    .gain(saw.range(0.3, 0.75).fast(2))
    .mask("1 0"),

  note("bb3")
    .s("supersaw").detune(0.5)
    .attack(0.15).release(0.35)
    .gain(0.5)
    .room(0.9)
    .mask("1 0"),

  s("white*16")
    .lpf(saw.range(16000, 400).fast(2))
    .hpf(200)
    .gain(0.5)
    .mask("1 0"),
)

// ============================================================
// CHORUS: ハイパーポップ × J-POP サビ
// ============================================================
const chorus = stack(
  // サビ頭（1サイクル目のみ）のクラッシュインパクト
  s("cr").mask("<1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0>").gain(0.95).room(0.7),
  // 同じくサビ頭のサブヒット
  note("bb1").s("sine")
    .mask("<1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0>")
    .struct("x ~ ~ ~")
    .gain(1.25).shape(0.25)
    .attack(0.001).release(0.5),

  // 歪み強キック（8サイクル目の最後1拍抜き=ミニブレイク）
  s("bd!4").gain(1.3).shape(0.4)
    .mask("<1 1 1 1 1 1 1 [1 1 1 0] 1 1 1 1 1 1 1 1>"),

  // クラップ
  s("~ cp ~ cp").gain(1).room(0.45)
    .mask("<1 1 1 1 1 1 1 [1 1 1 0] 1 1 1 1 1 1 1 1>"),

  // ハット（トラップ調32分ロール時々）
  s("hh*16").gain(perlin.range(0.28, 0.55)).hpf(7000)
    .sometimesBy(0.18, fast(2)),

  // オープンハット
  s("~ oh ~ oh").gain(0.4),

  // 4サイクルごとにクラッシュ
  s("cr").struct("<x ~ ~ ~>").gain(0.55).room(0.5),

  // サブベース（歪み強=ハイパーポップ808感）
  note("<gb1 ab1 bb1 db2>*2")
    .s("sine").gain(duckDeep.mul(0.9))
    .shape(0.5)
    .attack(0.005).release(0.15),

  // ミッドベース（supersaw、4分刻みでキック同期の押し）
  note("<gb1 ab1 bb1 db2>*4")
    .s("supersaw").detune(0.4)
    .lpf(1600).lpq(6)
    .gain(duck.mul(0.55))
    .attack(0.005).release(0.1)
    .shape(0.25),

  // コードスタブ（M7/m7、8分刻みで密度UP）
  note(chordProg).fast(8)
    .s("supersaw").detune(0.5)
    .lpf(sine.range(2000, 5500).slow(8))
    .gain(duck.mul(0.58))
    .attack(0.005).release(0.15)
    .room(0.4)
    .delay(0.3).delaytime(3/16).delayfeedback(0.35),

  // メインメロディFMリード（hookLead を共有）
  note(hookLead)
    .s("sawtooth").fm(3).fmh(2)
    .vib(7).vibmod(0.2)
    .gain(duck.mul(0.95))
    .attack(0.001).release(0.14)
    .delay(0.5).delaytime(3/16).delayfeedback(0.5)
    .room(0.55)
    .pan(sine.range(0.3, 0.7).slow(4)),

  // 厚みレイヤー（supersaw、同一パターンで空間感）
  note(hookLead)
    .s("supersaw").detune(0.5)
    .lpf(sine.range(3000, 7000).slow(4))
    .gain(duck.mul(0.58))
    .attack(0.001).release(0.12)
    .room(0.6)
    .pan(sine.range(0.15, 0.85).slow(3)),

  // オクターブ上ハモり（triangle で J-POP の天井感）
  note(hookLead)
    .add(12)
    .s("triangle")
    .gain(duck.mul(0.38))
    .attack(0.001).release(0.1)
    .delay(0.35).delaytime(3/16).delayfeedback(0.4)
    .room(0.6),

  // シマーパッド（ベースラインを2oct上げて中音域に）
  note(bassLine).add(24)
    .s("supersaw").detune(0.3)
    .lpf(2800).attack(0.3).release(1)
    .gain(duck.mul(0.22))
    .room(0.8)
    .tremolosync(8).tremolodepth(0.3),
)

// ============================================================
// BRIDGE: サビ後の落ち着き、感情的な静けさ
// ============================================================
const bridge = stack(
  // ピアノ（エモいアルペジオ）
  note("<[gb3 bb3 db4 f4 db4 bb3] [ab3 c4 eb4 g4 eb4 c4] [bb3 db4 f4 ab4 f4 db4] [db4 f4 ab4 c5 ab4 f4]>*2")
    .s("piano")
    .gain(0.5)
    .attack(0.005).release(0.5)
    .room(0.8)
    .pan(sine.range(0.35, 0.65).slow(3)),

  // パッド
  note(chordProg)
    .s("supersaw").detune(0.4)
    .lpf(1500)
    .attack(1).release(2)
    .gain(0.4)
    .room(0.9),

  // サブベース（長音）
  note("<gb2 ab2 bb2 db3>")
    .s("sine").gain(0.45)
    .attack(0.3).release(1),

  // 疎らキラキラ
  note("<~ f6 ~ bb6 ~ ~ db7 ~>*2")
    .s("triangle")
    .gain(0.35)
    .attack(0.001).release(0.4)
    .delay(0.7).delaytime(5/16).delayfeedback(0.65)
    .room(0.85),
)

// ============================================================
// BUILD: ラスサビ直前の短いビルド
// ============================================================
const build = stack(
  s("bd*4").gain(0.95),
  s("hh*16").gain(perlin.range(0.3, 0.6)).hpf(7000),
  s("sd").fast("<2 4 8 16>").gain(saw.range(0.4, 0.8).slow(4)).room(0.3),
  s("white*32")
    .lpf(saw.range(400, 14000).slow(4))
    .gain(saw.range(0.2, 0.6).slow(4)),
  note(saw.range(36, 84).slow(4))
    .s("supersaw").detune(0.3)
    .lpf(saw.range(800, 9000).slow(4))
    .gain(saw.range(0.15, 0.4).slow(4))
    .attack(0.001).release(0.08)
    .room(0.4),
)

// ============================================================
// FINAL CHORUS: ラスサビ、さらに上層の高音シマーを追加
// ============================================================
const finalChorus = stack(
  chorus,
  // 追加: さらに上のキラキラ
  note("<[~ bb6 ~ f7 ~ db7 ~ gb7] [~ c7 ~ g7 ~ eb7 ~ ab7] [~ db7 ~ ab7 ~ f7 ~ bb7] [~ f7 ~ c8 ~ ab7 ~ db8]>")
    .s("triangle")
    .gain(duck.mul(0.32))
    .attack(0.001).release(0.15)
    .delay(0.65).delaytime(3/16).delayfeedback(0.65)
    .room(0.85)
    .pan(sine.range(0.2, 0.8).slow(5)),
)

// ============================================================
// OUTRO: フェードアウト
// ============================================================
const outro = stack(
  note("<bb2>")
    .s("supersaw").detune(0.4)
    .attack(0.5).release(4)
    .gain(saw.range(0.45, 0).slow(4))
    .room(0.95),
  note("<bb3>")
    .s("triangle")
    .attack(0.3).release(3)
    .gain(saw.range(0.35, 0).slow(4))
    .delay(0.6).delaytime(3/16).delayfeedback(0.55)
    .room(0.9),
  s("cr").struct("x ~ ~ ~ ~ ~ ~ ~").gain(0.5).room(0.7),
)

// ============================================================
// 全体構成 ≈ 2:20
// ============================================================
arrange(
  [4,  intro],
  [8,  verse],
  [8,  pre],
  [1,  brk],
  [16, chorus],
  [8,  verse],
  [8,  pre],
  [1,  brk],
  [16, chorus],
  [4,  bridge],
  [4,  build],
  [1,  brk],
  [16, finalChorus],
  [4,  outro],
)
