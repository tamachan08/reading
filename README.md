# ReadEase - 文書を美しく読みやすく

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/tamachan08/reading)

![ReadEase Preview](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🎯 概要

**ReadEase**は、テキストファイルやPDFを美しく読みやすいフォーマットに変換するWEBツールです。複数のテーマ、豊富な日本語フォント、細かいカスタマイズ設定により、最高の読書体験を提供します。

## ✨ 主な機能

### 📁 対応ファイル形式
- `.txt` (テキストファイル)
- `.md` (Markdown)
- `.pdf` (PDFドキュメント)

### 🎨 テーマ
- **ライト** - 明るく清潔な白ベース
- **ダーク** - 目に優しい暗いテーマ
- **セピア** - 読書に最適な落ち着いたトーン
- **オーシャン** - 深海のような青系テーマ

### 🔤 フォント
5種類の美しい日本語フォントを搭載：
- Noto Sans JP (ゴシック)
- Noto Serif JP (明朝) - デフォルト
- M PLUS Rounded (丸ゴシック)
- Zen Kaku Gothic (角ゴシック)
- Shippori Mincho (明朝体)

### 🔧 カスタマイズ設定
- 文字サイズ調整 (14px〜32px)
- 行間調整 (1.2〜2.5)
- 文字間隔調整
- 段落間隔調整
- 表示幅調整 (狭い/標準/広い/最大)

### ⌨️ キーボードショートカット
- `Ctrl/Cmd + O` - ファイルを開く
- `Ctrl/Cmd + S` - 整形後のテキストをダウンロード
- `Escape` - 設定を閉じる / 戻る

## 🚀 使い方

1. **ファイルをアップロード**
   - ドラッグ&ドロップ、または
   - 「ファイルを選択」ボタンをクリック

2. **設定を調整**（右上の歯車アイコン）
   - お好みのテーマを選択
   - フォントを変更
   - 文字サイズ、行間などを調整

3. **読みやすく整形された文書を閲覧**
   - 美しいレイアウトで表示
   - 必要に応じてダウンロード可能

## 📦 ローカル実行

```bash
# リポジトリをクローン
git clone https://github.com/tamachan08/reading.git

# ディレクトリに移動
cd reading

# ブラウザでindex.htmlを開く
```

または、お好きなローカルサーバーを使用してください：

```bash
# Python 3の場合
python -m http.server 8000

# Node.jsの場合
npx serve
```

## 🌐 デプロイ

### Vercel
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/tamachan08/reading)

### Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/tamachan08/reading)

## 🛠️ 技術スタック

- **HTML5** - セマンティックマークアップ
- **CSS3** - モダンなスタイリング、カスタムプロパティ、アニメーション
- **JavaScript (ES6+)** - バニラJS、非同期処理
- **PDF.js** - PDFファイルの読み込み
- **Google Fonts** - 高品質な日本語フォント

## 📄 ライセンス

MIT License - 詳細は[LICENSE](LICENSE)ファイルをご覧ください。

## 🤝 コントリビューション

プルリクエストを歓迎します！大きな変更の場合は、まずissueを開いて変更内容を議論してください。

## 📮 お問い合わせ

質問や提案がありましたら、[Issues](https://github.com/tamachan08/reading/issues)でお知らせください。

---

Created with ❤️ for better reading experience
