# CLAUDE.md

このファイルは Claude Code（claude.ai/code）がこのリポジトリで作業する際のガイダンスです。

## リポジトリの目的

[Strudel.cc](https://strudel.cc/) を使ったライブコーディング音楽制作のプロジェクト（作曲用）。楽曲コードは `test/` 以下に `.js` ファイルとして保存する。

## Strudel 作曲タスクの必須手順

ユーザーから楽曲の作成・修正・ジャンル指定などを依頼された場合は、必ず以下のスキルを参照すること:

- **スキル本体**: `.claude/skills/strudel/SKILL.md`（ワークフロー・基本文法・当該スキルの使い方）
- **詳細リファレンス**: `.claude/skills/strudel/references/strudel-reference.md`（ミニ表記、効果、シンセ、シグナル等の網羅的仕様）
- **ジャンル別ガイド**: `.claude/skills/strudel/references/genre-styles.md`（ジャンル/アーティスト別の実装例）
- **パターンテンプレート**: `.claude/skills/strudel/assets/patterns/*.js`（techno / acid-bass / ambient-pad / generative-melody / breakbeat / polyrhythm）
- **URL エンコーダ**: `.claude/skills/strudel/scripts/strudel_url.py`（Strudel コードをブラウザ即再生可能な URL に変換）

### 標準ワークフロー（SKILL.md 準拠）

1. ユーザーの音楽的意図を確認する（ジャンル・テンポ・要素・複雑度）
2. 必要に応じて `references/` や `assets/patterns/` を読んでから Strudel コードを書く
3. **新規作成時**: コードと `strudel_url.py encode` で生成した URL の両方を提示する
4. **反復/微調整時**: コードのみ提示（URL は最終版で再生成）

### URL 生成コマンド

```bash
python3 .claude/skills/strudel/scripts/strudel_url.py encode "$(cat test/対象ファイル.js)"
```

## スキルのインストール / 再取得

`.claude/skills/` は `.gitignore` で除外されているため、クローン直後は空です。セットアップ手順:

```sh
mkdir -p .claude
npx skillfish add bfollington/terma strudel
```

- 配布元: [bfollington/terma](https://github.com/bfollington/terma)
- ライセンス: CC BY-SA 4.0

## ディレクトリ構成

- `test/` — 楽曲ファイル（`.js`）を配置
- `.claude/skills/strudel/` — Strudel スキル（git 除外）
- `README.md` — プロジェクト概要とセットアップ手順

## 作業上の注意

- 楽曲コードのコメントは日本語で書く
- 複数セクションを持つ楽曲は `arrange([cycles, pattern], ...)` で構成する
- 長めの曲を作る際は `const verse = stack(...)` のようにセクションを変数化して `arrange()` で並べると可読性が高い
