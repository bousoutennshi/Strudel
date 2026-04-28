// Bridge Nightcore EDM
// Milky Way インスパイア作の bridge パート（ピアノアルペジオ）を
// 「軸モチーフ」として全曲に展開した Nightcore × EDM
//
// 174 BPM / Bb minor / 進行: Gb - Ab - Bbm - Db (VI-VII-i-III)
// Intro(4) → Verse(8) → Pre(8) → Brk(1) → Drop(16)
// → Verse(8) → Pre(8) → Brk(1) → Drop(16)
// → Bridge(8) → Build(4) → Brk(1) → FinalDrop(16) → Outro(4)
// 計103サイクル ≈ 2:22
//
// 設計思想:
//   - bridge のピアノ 6連符モチーフ(1-3-5-7-5-3) を全セクションで鳴らし続ける
//   - Verse/Bridge: ピアノそのまま（静）
//   - Pre/Build: 1oct 上げて sawtooth 化（盛り上げ）
//   - Drop: ピアノ維持 + 別途 hookLead(2oct上の 8音版) を 3層重ね

setcpm(174 / 4)

// サイドチェインLFO
const duck = saw.range(0.25, 1).fast(4)
const duckDeep = saw.range(0.1, 1).fast(4)

// 軸モチーフ: bridge のピアノアルペジオ（各コード6音 = 1-3-5-7-5-3）
const motifArp  = "<[gb3 bb3 db4 f4 db4 bb3] [ab3 c4 eb4 g4 eb4 c4] [bb3 db4 f4 ab4 f4 db4] [db4 f4 ab4 c5 ab4 f4]>"
// Drop 用リード: motifArp を 2oct 上げて 8音/コードに拡張したフック型
const hookLead  = "<[gb5 bb5 db6 f6 db6 bb5 gb5 bb5] [ab5 c6 eb6 g6 eb6 c6 ab5 c6] [bb5 db6 f6 ab6 f6 db6 bb5 db6] [db6 f6 ab6 c7 ab6 f6 db6 f6]>"
const chordProg = "<[gb3,bb3,db4,f4] [ab3,c4,eb4,g4] [bb3,db4,f4,ab4] [db4,f4,ab4,c5]>"
const bassLine  = "<gb1 ab1 bb1 db2>"

// ============================================================
// INTRO: 軸モチーフの静かな提示
// ============================================================
const intro = stack(
  note(motifArp)
    .s("piano")
    .gain(0.42)
    .attack(0.005).release(0.4)
    .room(0.85)
    .pan(sine.range(0.35, 0.65).slow(4)),

  note(chordProg)
    .s("supersaw").detune(0.4)
    .lpf(sine.range(800, 2000).slow(4))
    .attack(1.5).release(2)
    .gain(0.3)
    .room(0.9)
    .tremolosync(16).tremolodepth(0.3),

  note(bassLine).add(12)
    .s("sine").gain(0.28)
    .attack(0.4).release(0.8),

  // 疎らキラキラ
  note("<~ f6 ~ bb6 ~ ~ db7 ~>*2")
    .s("triangle")
    .gain(0.25)
    .attack(0.001).release(0.4)
    .delay(0.7).delaytime(5/16).delayfeedback(0.65)
    .room(0.9),
)

// ============================================================
// VERSE: 軸モチーフ + 軽いトラップビート（Bridge の延長）
// ============================================================
const verse = stack(
  // 軸モチーフ（ピアノそのまま）
  note(motifArp)
    .s("piano")
    .gain(0.5)
    .attack(0.005).release(0.4)
    .room(0.7)
    .pan(sine.range(0.35, 0.65).slow(3)),

  // パッド
  note(chordProg)
    .s("supersaw").detune(0.4)
    .lpf(sine.range(800, 2000).slow(4))
    .attack(1.2).release(1.5)
    .gain(0.28)
    .room(0.85),

  // 808シンコペキック
  s("bd ~ [~ bd] ~ ~ bd ~ bd")
    .gain(1).shape(0.25).lpf(220),

  // スネア 2・4
  s("~ sd ~ sd").gain(0.65).room(0.3),

  // ハット
  s("hh*16").gain(perlin.range(0.2, 0.42)).hpf(7000)
    .sometimesBy(0.08, fast(2)),

  // サブベース
  note(bassLine)
    .s("sine").gain(0.55).shape(0.2)
    .attack(0.005).release(0.7),

  // 疎らキラキラ
  note("<~ f6 ~ bb6 ~ ~ db7 ~>*2")
    .s("triangle")
    .gain(0.3)
    .attack(0.001).release(0.4)
    .delay(0.7).delaytime(5/16).delayfeedback(0.65)
    .room(0.85),
)

// ============================================================
// PRE-CHORUS: 軸モチーフを 1oct 上げて sawtooth 化、ビルド要素追加
// ============================================================
const pre = stack(
  // ピアノ軸モチーフ（維持）
  note(motifArp)
    .s("piano")
    .gain(0.42)
    .attack(0.005).release(0.35)
    .room(0.6),

  // 4つ打ちキック
  s("bd*4").gain(0.95).shape(0.25).fast("<1 1 1 1 1 1 2 2>"),

  // クラップ
  s("~ cp ~ cp").gain(0.78).room(0.4).fast("<1 1 1 1 1 1 2 2>"),

  // ハット
  s("hh*16").gain(perlin.range(0.26, 0.5)).hpf(7000)
    .sometimesBy(0.2, fast(2)),

  // スネアロール加速
  s("sd")
    .fast("<1 2 4 4 8 8 16 16>")
    .gain(saw.range(0.3, 0.75).slow(8))
    .room(0.3),

  // ノイズライザー
  s("white*32")
    .lpf(saw.range(200, 13000).slow(8))
    .gain(saw.range(0.12, 0.55).slow(8)),

  // ベース（フィルター開放）
  note(bassLine).fast(2)
    .s("supersaw").detune(0.4)
    .lpf(saw.range(350, 2500).slow(8))
    .gain(0.55)
    .attack(0.005).release(0.1),

  // 軸モチーフ sawtooth 版（1oct上、段階的にさらに1oct上へ）
  note(motifArp).add("<12 12 12 12 24 24 24 24>")
    .s("sawtooth").fm(2).fmh(2)
    .lpf(saw.range(1500, 6500).slow(8))
    .gain(saw.range(0.28, 0.55).slow(8))
    .attack(0.005).release(0.13)
    .delay(0.45).delaytime(3/16).delayfeedback(0.55)
    .room(0.5)
    .pan(sine.range(0.3, 0.7).slow(3)),

  // トップメロディ（終盤駆け上がり）
  note("<~ ~ ~ ~ ~ ~ [bb5 db6 f6 bb6 db7 f7 bb7 db8] [c6 eb6 g6 c7 eb7 g7 c8 eb8]>")
    .s("triangle")
    .gain(0.5)
    .attack(0.001).release(0.1)
    .delay(0.3).delaytime(1/8).delayfeedback(0.45)
    .room(0.4),
)

// ============================================================
// BREAK: サビ直前の1サイクル（後半静寂）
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
// DROP: 軸モチーフをピアノで維持しつつ、高音域で hookLead 3層展開
// ============================================================
const drop = stack(
  // サビ頭インパクト
  s("cr").mask("<1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0>").gain(0.95).room(0.7),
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

  // ハット（トラップ調）
  s("hh*16").gain(perlin.range(0.28, 0.55)).hpf(7000)
    .sometimesBy(0.18, fast(2)),

  // オープンハット
  s("~ oh ~ oh").gain(0.4),

  // 4サイクルごとにクラッシュ
  s("cr").struct("<x ~ ~ ~>").gain(0.55).room(0.5),

  // サブベース（歪み強=Hyperpop808感）
  note(bassLine).fast(2)
    .s("sine").gain(duckDeep.mul(0.9))
    .shape(0.5)
    .attack(0.005).release(0.15),

  // ミッドベース（4分刻み）
  note(bassLine).fast(4)
    .s("supersaw").detune(0.4)
    .lpf(1600).lpq(6)
    .gain(duck.mul(0.55))
    .attack(0.005).release(0.1)
    .shape(0.25),

  // コードスタブ（8分刻み）
  note(chordProg).fast(8)
    .s("supersaw").detune(0.5)
    .lpf(sine.range(2000, 5500).slow(8))
    .gain(duck.mul(0.55))
    .attack(0.005).release(0.15)
    .room(0.4)
    .delay(0.3).delaytime(3/16).delayfeedback(0.35),

  // 【軸モチーフ】ピアノ（Drop でも前面に残してモチーフの継続性）
  note(motifArp)
    .s("piano")
    .gain(duck.mul(0.6))
    .attack(0.005).release(0.35)
    .room(0.6)
    .pan(sine.range(0.35, 0.65).slow(3)),

  // メインFMリード（hookLead=motifArpの2oct上8音版）
  note(hookLead)
    .s("sawtooth").fm(3).fmh(2)
    .vib(7).vibmod(0.2)
    .gain(duck.mul(0.92))
    .attack(0.001).release(0.14)
    .delay(0.5).delaytime(3/16).delayfeedback(0.5)
    .room(0.55)
    .pan(sine.range(0.3, 0.7).slow(4)),

  // 厚みレイヤー（supersaw）
  note(hookLead)
    .s("supersaw").detune(0.5)
    .lpf(sine.range(3000, 7000).slow(4))
    .gain(duck.mul(0.55))
    .attack(0.001).release(0.12)
    .room(0.6)
    .pan(sine.range(0.15, 0.85).slow(3)),

  // オクターブ上ハモり（triangle=Nightcore感）
  note(hookLead).add(12)
    .s("triangle")
    .gain(duck.mul(0.35))
    .attack(0.001).release(0.1)
    .delay(0.35).delaytime(3/16).delayfeedback(0.4)
    .room(0.6),

  // シマーパッド
  note(bassLine).add(24)
    .s("supersaw").detune(0.3)
    .lpf(2800).attack(0.3).release(1)
    .gain(duck.mul(0.22))
    .room(0.8)
    .tremolosync(8).tremolodepth(0.3),
)

// ============================================================
// BRIDGE: 軸モチーフをピアノ単独で（原案そのまま、静寂の対比）
// ============================================================
const bridge = stack(
  note(motifArp)
    .s("piano")
    .gain(0.5)
    .attack(0.005).release(0.5)
    .room(0.8)
    .pan(sine.range(0.35, 0.65).slow(3)),

  note(chordProg)
    .s("supersaw").detune(0.4)
    .lpf(1500)
    .attack(1).release(2)
    .gain(0.4)
    .room(0.9),

  note("<gb2 ab2 bb2 db3>")
    .s("sine").gain(0.45)
    .attack(0.3).release(1),

  note("<~ f6 ~ bb6 ~ ~ db7 ~>*2")
    .s("triangle")
    .gain(0.35)
    .attack(0.001).release(0.4)
    .delay(0.7).delaytime(5/16).delayfeedback(0.65)
    .room(0.85),
)

// ============================================================
// BUILD: ラスサビ直前の短いビルド（軸モチーフ sawtooth 化）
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

  // 軸モチーフ sawtooth 版（1oct上）
  note(motifArp).add(12)
    .s("sawtooth").fm(2).fmh(2)
    .lpf(saw.range(1500, 7000).slow(4))
    .gain(saw.range(0.25, 0.5).slow(4))
    .attack(0.005).release(0.1)
    .room(0.5),
)

// ============================================================
// FINAL DROP: ラスサビ、上層の高音シマーを追加
// ============================================================
const finalDrop = stack(
  drop,
  note("<[~ bb6 ~ f7 ~ db7 ~ gb7] [~ c7 ~ g7 ~ eb7 ~ ab7] [~ db7 ~ ab7 ~ f7 ~ bb7] [~ f7 ~ c8 ~ ab7 ~ db8]>")
    .s("triangle")
    .gain(duck.mul(0.32))
    .attack(0.001).release(0.15)
    .delay(0.65).delaytime(3/16).delayfeedback(0.65)
    .room(0.85)
    .pan(sine.range(0.2, 0.8).slow(5)),
)

// ============================================================
// OUTRO: 軸モチーフをエコー的に残しつつフェードアウト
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
  // 軸モチーフのエコー
  note(motifArp)
    .s("piano")
    .gain(saw.range(0.4, 0).slow(4))
    .attack(0.005).release(0.4)
    .room(0.9)
    .delay(0.5).delaytime(3/16).delayfeedback(0.5),
  s("cr").struct("x ~ ~ ~ ~ ~ ~ ~").gain(0.5).room(0.7),
)

// ============================================================
// 全体構成 ≈ 2:22
// ============================================================
arrange(
  [4,  intro],
  [8,  verse],
  [8,  pre],
  [1,  brk],
  [16, drop],
  [8,  verse],
  [8,  pre],
  [1,  brk],
  [16, drop],
  [8,  bridge],
  [4,  build],
  [1,  brk],
  [16, finalDrop],
  [4,  outro],
)
