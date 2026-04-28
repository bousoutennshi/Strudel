// Nightcore EDM v2.2 - 力強い Drop + 短縮 Build 版
// 174 BPM / A minor / 進行: Am - F - C - G
// Verse(12) → Build(8) → Break(1) → Drop(1+15) → Verse(8) → Build(8) → Break(1) → Drop(1+19) → Outro(4)
// 計78サイクル ≈ 1:48
//
// v2 変更点:
//   - サイドチェインのダッキング深度を強化（サブ用はさらに深く）
//   - Drop にサブベース層(sine)を追加 → 低域の支えを獲得
//   - Drop リードをフック型モチーフ（反復3音）に変更 → 記憶残存性UP
//   - Drop 頭1サイクルにインパクト(crash + sub hit)を分離配置
//   - Drop 8サイクル目に1拍ミニブレイク → "呼吸"を作る
//   - Build にシンセライザー(音程上昇スイープ)を追加
//   - Break にダウンリフターを追加 → Drop への落差演出
//   - Nightcore感の高音プラック(triangle + delay)を追加

setcpm(174 / 4)

// サイドチェインLFO（キック頭で凹んで次のキックまでに復帰）
const duck = saw.range(0.25, 1).fast(4)
const duckDeep = saw.range(0.1, 1).fast(4)  // サブベース用に深め

// ============================================================
// VERSE: アンビエント / 幻想的
// ============================================================
const verse = stack(
  // サブベースパルス
  note("<a2 f2 c3 g2>")
    .s("sine").gain(0.32)
    .attack(0.4).release(0.8),

  // ピアノ: コードトーンをゆったり
  note("<[a3 e4 c5 e4] [f3 c4 a4 c4] [c4 g4 e5 g4] [g3 d4 b4 d4]>")
    .s("piano")
    .gain(0.48)
    .attack(0.005).release(0.55)
    .room(0.7)
    .pan(sine.range(0.35, 0.65).slow(4)),

  // 幻想的ベルアルペジオ
  note("<[a4 c5 e5 a5 e5 c5] [f4 a4 c5 f5 c5 a4] [c5 e5 g5 c6 g5 e5] [g4 b4 d5 g5 d5 b4]>*2")
    .s("triangle")
    .gain(0.38)
    .attack(0.001).release(0.28)
    .delay(0.6).delaytime(3/16).delayfeedback(0.6)
    .room(0.85)
    .pan(sine.range(0.25, 0.75).slow(6)),

  // エセリアルパッド
  note("<[a3,c4,e4] [f3,a3,c4] [c4,e4,g4] [g3,b3,d4]>")
    .s("supersaw").detune(0.4)
    .lpf(sine.range(700, 2200).slow(8))
    .attack(1.2).release(2)
    .gain(0.28)
    .room(0.9)
    .tremolosync(16).tremolodepth(0.35),

  // 疎らな高音シマー
  note("<~ e6 ~ g6 ~ ~ c7 ~ ~ a6 ~ ~ ~ e7 ~ ~>*2")
    .s("triangle")
    .gain(0.28)
    .attack(0.001).release(0.4)
    .delay(0.7).delaytime(5/16).delayfeedback(0.65)
    .room(0.85),
)

// ============================================================
// BUILD: ドロップに向けて盛り上げ
// ============================================================
const build = stack(
  // 4つ打ちキック（終盤で密度アップ）
  s("bd*4").gain(0.95).fast("<1 1 1 1 1 1 2 2>"),

  // クラップ 2 & 4
  s("~ cp ~ cp").gain(0.75).room(0.4).fast("<1 1 1 1 1 1 2 2>"),

  // 16分ハット
  s("hh*16").gain(perlin.range(0.25, 0.55)).hpf(7000),

  // 加速スネアロール
  s("sd")
    .fast("<1 2 4 4 8 8 16 16>")
    .gain(saw.range(0.3, 0.75).slow(8))
    .room(0.3),

  // ノイズライザー
  s("white*32")
    .lpf(saw.range(200, 14000).slow(8))
    .gain(saw.range(0.15, 0.6).slow(8)),

  // ベース（フィルター開放）
  note("<a1 f1 c2 g1>*2")
    .s("supersaw").detune(0.4)
    .lpf(saw.range(300, 2400).slow(8))
    .gain(0.55)
    .attack(0.005).release(0.1),

  // ブリッジメロディ（後半1oct上昇）
  note("<[a4 c5 e5 a5] [f4 a4 c5 f5] [c5 e5 g5 c6] [g4 b4 d5 g5]>*2")
    .add("<0 0 0 0 12 12 12 12>")
    .s("sawtooth").fm(2).fmh(2)
    .lpf(saw.range(1400, 6500).slow(8))
    .gain(saw.range(0.28, 0.55).slow(8))
    .attack(0.005).release(0.14)
    .delay(0.45).delaytime(3/16).delayfeedback(0.55)
    .room(0.5)
    .pan(sine.range(0.3, 0.7).slow(3)),

  // トップメロディ（最終2サイクルで駆け上がり）
  note("<~ ~ ~ ~ ~ ~ [a5 c6 e6 a6 c7 e7 a7 c8] [e6 g6 b6 e7 g7 b7 e8 g8]>")
    .s("triangle")
    .gain(0.5)
    .attack(0.001).release(0.1)
    .delay(0.3).delaytime(1/8).delayfeedback(0.45)
    .room(0.4),

  // v2追加: シンセライザー（10サイクルで音程スイープ上昇）
  note(saw.range(36, 84).slow(8))
    .s("supersaw").detune(0.3)
    .lpf(saw.range(600, 9000).slow(8))
    .gain(saw.range(0.1, 0.35).slow(8))
    .attack(0.001).release(0.08)
    .room(0.4),
)

// ============================================================
// BREAK: ドロップ直前の1サイクル
//   v2.1: 音を前半のみに圧縮 → 後半は"静寂"で Drop の頭を際立たせる
// ============================================================
const brk = stack(
  // リバースクラッシュ（1サイクル全体、Drop 頭でピークに収束）
  s("cr").speed(-1).gain(1).room(0.7),

  // 駆け上がり最終ピーク（前半に圧縮）
  s("white*32")
    .lpf(saw.range(8000, 16000).fast(2))
    .gain(saw.range(0.3, 0.75).fast(2))
    .mask("1 0"),

  // パッドスウェル（短縮）
  note("a3")
    .s("supersaw").detune(0.5)
    .attack(0.15).release(0.35)
    .gain(0.5)
    .room(0.9)
    .mask("1 0"),

  // ダウンリフター（前半のみ）
  s("white*16")
    .lpf(saw.range(16000, 400).fast(2))
    .hpf(200)
    .gain(0.5)
    .mask("1 0"),
)

// ============================================================
// DROP インパクト: Drop の頭1サイクルだけ重ねる
// ============================================================
const dropImpact = stack(
  // サブヒット
  note("a1").s("sine")
    .struct("x ~ ~ ~")
    .gain(1.3).attack(0.001).release(0.6)
    .shape(0.2),
  // クラッシュ
  s("cr").struct("x ~ ~ ~").gain(1).room(0.8),
  // ホワイトノイズヒット
  s("white").struct("x ~ ~ ~").gain(0.6).lpf(8000),
)

// ============================================================
// DROP: サビ、最大盛り上がり（v2大幅改良）
// ============================================================
const drop = stack(
  // キック（8サイクル目の最後の1拍を抜いてミニブレイク）
  s("bd!4").gain(1.35).shape(0.35)
    .mask("<1 1 1 1 1 1 1 [1 1 1 0] 1 1 1 1 1 1 1 1>"),

  // クラップ（同じくミニブレイクで抜く）
  s("~ cp ~ cp").gain(1).room(0.45)
    .mask("<1 1 1 1 1 1 1 [1 1 1 0] 1 1 1 1 1 1 1 1>"),

  // 16分ハット + たまに三連符化でNightcore感
  s("hh*16").gain(perlin.range(0.28, 0.55)).hpf(7000)
    .sometimesBy(0.12, fast(1.5)),

  // 裏拍オープンハット
  s("~ oh ~ oh").gain(0.42),

  // 4サイクルごとにクラッシュ
  s("cr").struct("<x ~ ~ ~>").gain(0.6).room(0.5),

  // v2追加: サブベース層（sine、深めダッキング）/ v2.2: 密度2倍
  note("<a1 f1 c2 g1>*2")
    .s("sine").gain(duckDeep.mul(0.9))
    .attack(0.005).release(0.15),

  // ミッドベース（supersaw、4分刻みで迫力UP）
  note("<a1 f1 c2 g1>*4")
    .s("supersaw").detune(0.4)
    .lpf(1500).lpq(6)
    .gain(duck.mul(0.55))
    .attack(0.005).release(0.1)
    .shape(0.18),

  // コードスタブ
  note("<[a4,c5,e5] [f4,a4,c5] [c5,e5,g5] [g4,b4,d5]>*8")
    .s("supersaw").detune(0.5)
    .lpf(sine.range(1800, 5500).slow(8))
    .gain(duck.mul(0.6))
    .attack(0.005).release(0.18)
    .room(0.4)
    .delay(0.3).delaytime(3/16).delayfeedback(0.35),

  // v2.2強化: 力強いフックモチーフ（連打+オクターブ跳躍+最後に呼吸）
  note("<[a5 a5 c6 a5 e6 e6 a6 ~] [f5 f5 a5 f5 c6 c6 f6 ~] [c6 c6 e6 c6 g6 g6 c7 ~] [g5 g5 b5 g5 d6 d6 g6 ~]>")
    .s("sawtooth").fm(3).fmh(2)
    .vib(7).vibmod(0.2)
    .gain(duck.mul(0.95))
    .attack(0.001).release(0.14)
    .delay(0.5).delaytime(3/16).delayfeedback(0.5)
    .room(0.55)
    .pan(sine.range(0.3, 0.7).slow(4)),

  // v2.2追加: 厚みレイヤー（supersaw、同一パターンで空間を広げて迫力UP）
  note("<[a5 a5 c6 a5 e6 e6 a6 ~] [f5 f5 a5 f5 c6 c6 f6 ~] [c6 c6 e6 c6 g6 g6 c7 ~] [g5 g5 b5 g5 d6 d6 g6 ~]>")
    .s("supersaw").detune(0.5)
    .lpf(sine.range(3000, 7000).slow(4))
    .gain(duck.mul(0.6))
    .attack(0.001).release(0.12)
    .room(0.6)
    .pan(sine.range(0.15, 0.85).slow(3)),

  // v2.2追加: オクターブ上ハモり（叫ぶような頂点感）
  note("<[a5 a5 c6 a5 e6 e6 a6 ~] [f5 f5 a5 f5 c6 c6 f6 ~] [c6 c6 e6 c6 g6 g6 c7 ~] [g5 g5 b5 g5 d6 d6 g6 ~]>")
    .add(12)
    .s("sawtooth").fm(2).fmh(3)
    .gain(duck.mul(0.4))
    .attack(0.001).release(0.1)
    .delay(0.35).delaytime(3/16).delayfeedback(0.4)
    .room(0.6),

  // v2追加: Nightcore系高音プラック（裏拍キラキラ）
  note("<[~ a6 ~ e7] [~ f6 ~ c7] [~ c7 ~ g7] [~ g6 ~ d7]>*2")
    .s("triangle")
    .gain(duck.mul(0.4))
    .attack(0.001).release(0.15)
    .delay(0.65).delaytime(3/16).delayfeedback(0.6)
    .room(0.7),

  // シマーパッド
  note("<a3 f3 c4 g3>")
    .s("supersaw").detune(0.3)
    .lpf(2600).attack(0.3).release(1)
    .gain(duck.mul(0.22))
    .room(0.8)
    .tremolosync(8).tremolodepth(0.3),
)

// ============================================================
// OUTRO: フェードアウト
// ============================================================
const outro = stack(
  note("<a3>")
    .s("supersaw").detune(0.4)
    .attack(0.5).release(4)
    .gain(saw.range(0.45, 0).slow(4))
    .room(0.95),
  s("cr").struct("x ~ ~ ~ ~ ~ ~ ~").gain(0.5).room(0.7),
)

// ============================================================
// 全体構成（約1:53）
//   Drop 頭1サイクルは drop + dropImpact を重ねてインパクト演出
// ============================================================
arrange(
  [12, verse],
  [8, build],
  [1,  brk],
  [1,  stack(drop, dropImpact)],
  [15, drop],
  [8,  verse],
  [8, build],
  [1,  brk],
  [1,  stack(drop, dropImpact)],
  [19, drop],
  [4,  outro],
)
