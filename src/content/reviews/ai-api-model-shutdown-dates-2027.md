---
title: "2027年に終了するAI APIのモデル一覧:gpt-4oは1月14日まで。OpenAI・Claude・Geminiの終了日と乗り換え先の料金"
seoTitle: "gpt-4oのAPIはいつまで?2027年に終わるモデルの一覧"
description: "OpenAIのAPIでは gpt-4o・gpt-4o-mini・gpt-4.1 が2027年1月14日に終わります。whisper-1 は2月26日、Claude Opus 4.5 は1月22日です。3社の公式の予定表から、終了日・代わりのモデル・料金の差・止まったときの動きを日付順にまとめました。"
pubDate: 2026-12-31
category: "ガイド"
tags: ["API", "OpenAI", "Claude", "Gemini", "gpt-4o", "モデルの終了", "料金"]
affiliateDisclosure: false
---

## この記事の結論

- **OpenAI の API の gpt-4o・gpt-4o-mini・gpt-4.1・gpt-4.1-mini は、2027年1月14日に終わります**。公式が挙げる代わりは、4つとも gpt-6-luna です。
- 音声の文字起こしに使う **whisper-1 は2月26日**、画像の **gpt-image-2 は2月10日**までです。
- Claude は **Opus 4.5 が1月22日**に終わります。Gemini は、終了日が決まっている文章用のモデルでは **gemini-3.1-flash-lite の5月7日**が最初です。
- OpenAI の4つは、代わりのモデルのほうが単価が安くなります。一方、**Gemini の 3.1 Flash-Lite → 3.5 Flash-Lite は値上がり**、**Claude Opus 4.5 → 5.6 は、単価が下がっても月額はほぼ同じか少し増える**見込みです(理由は下の計算)。
- 終わったあとの動きは会社によって違います。**Claude はエラーを返し、Gemini には新しいモデルに自動で回されるものがあります。**

この記事は **API(プログラムから呼び出す使い方)** の話です。ChatGPT・Claude・Gemini のアプリの画面で選べるモデルは、別の予定で動いています。日付と料金は、3社の公式ページを2026年12月31日に確認したものです。

## 終了日の一覧(日付順)

| 終了日 | 会社 | 終わるモデル | 公式が挙げる代わり |
| --- | --- | --- | --- |
| 2027-01-06 | OpenAI | tts-1、tts-1-hd、gpt-4o-mini-tts(音声の読み上げ) | gpt-realtime-2.1-mini |
| **2027-01-14** | OpenAI | **gpt-4o、gpt-4o-mini、gpt-4.1、gpt-4.1-mini** | gpt-6-luna |
| 2027-01-20 | OpenAI | gpt-realtime、gpt-realtime-mini、gpt-4o-realtime、gpt-4o-mini-realtime | gpt-realtime-2.1(mini は gpt-realtime-2.1-mini) |
| 2027-01-20 | OpenAI | gpt-audio、gpt-audio-mini、gpt-4o-audio、gpt-4o-mini-audio | gpt-audio-1.5 |
| **2027-01-22** | Anthropic | **Claude Opus 4.5** | Claude Opus 5.6(または Opus 5.5) |
| 2027-01-30 | Google | gemini-3.1-flash-tts-preview、gemini-2.5-flash-preview-tts、gemini-2.5-pro-preview-tts | gemini-3.8-flash-tts、gemini-3.8-flash-lite-tts |
| 2027-02-10 | OpenAI | gpt-image-2(画像) | gpt-image-2.6-sunburst、gpt-image-2.6-flare |
| **2027-02-26** | OpenAI | **whisper-1**、gpt-4o-transcribe、gpt-4o-mini-transcribe、gpt-4o-transcribe-diarize(文字起こし) | gpt-transcribe、gpt-live-transcribe |
| 2027-03-15 | Google | gemini-2.5-flash-image(画像) | Gemini 3.1 Flash Lite Image |
| 2027-03-31 | Google | gemini-2.5-flash-native-audio-preview-12-2025 | gemini-live-1 |
| 2027-04-01 | OpenAI | gpt-5.1、gpt-5.3-codex | gpt-6.2-sol |
| 2027-04-01 | OpenAI | gpt-5.4-nano | gpt-6-luna |
| 2027-05-07 | Google | gemini-3.1-flash-lite | gemini-3.5-flash-lite |
| 2027-06-01 | OpenAI | gpt-realtime-2、gpt-live-1 | gpt-realtime-2.1、gpt-live-1.1 |

出典は、OpenAI の[終了の予定表](https://developers.openai.com/api/docs/deprecations)、Anthropic の[モデルの終了](https://platform.claude.com/docs/en/about-claude/model-deprecations)、Google の[Gemini の終了予定](https://aistudio.google.com/docs/deprecations)と[料金ページ](https://aistudio.google.com/docs/pricing)です。サイバーセキュリティ用など、使える人が限られるモデルは省きました。

- **日付入りの名前も同じ日に終わります。** gpt-4o-2024-08-06、gpt-4o-2024-11-20、gpt-4.1-2025-04-14 なども対象です。
- **追加学習したモデルも、元のモデルと同じ日に終わります**(OpenAI)。
- **Google の日付は「早くてもこの日」**という意味です。確定した日は、事前に知らせるとしています。

## もう終わったモデル(2026年11〜12月)

「急に動かなくなった」ときは、こちらも見てください。

| 終わった日 | モデル | 代わり |
| --- | --- | --- |
| 2026-11-30 | Claude Sonnet 4.5 | Claude Sonnet 5.6 |
| 2026-12-01 | gemini-2.5-pro | gemini-3.8-flash に自動で回される |
| 2026-12-01 | gemini-2.5-flash | gemini-3.5-flash-lite に自動で回される |
| 2026-12-01 | gpt-image-1.5、gpt-image-1-mini | gpt-image-2.6 系 |
| 2026-12-11 | gpt-5、gpt-5-pro、o3、o3-pro | gpt-6.2-sol |
| 2026-12-11 | gpt-5-mini | gpt-6.1-terra |
| 2026-12-11 | gpt-5-nano | gpt-6-luna |
| 2026-12-15 | gemini-4-argon | gemini-4-carbon に自動で回される(Carbon の料金) |

## 乗り換えると料金はどう変わるか

100万トークンあたりの標準の単価と、同じ使い方をしたときの月額です。月額は「**1回に入力3,000・出力500トークン、月2,000回**」(メールの要約を想定)で当サイトが計算しました。

| 今のモデル | 単価(入力/出力) | 月額 | 代わり | 単価(入力/出力) | 月額 |
| --- | --- | --- | --- | --- | --- |
| gpt-4o | $2.50 / $10.00 | $25.00 | gpt-6-luna | $0.10 / $0.50 | **$1.10** |
| gpt-4.1 | $2.00 / $8.00 | $20.00 | gpt-6-luna | $0.10 / $0.50 | **$1.10** |
| gpt-4.1-mini | $0.40 / $1.60 | $4.00 | gpt-6-luna | $0.10 / $0.50 | **$1.10** |
| gpt-4o-mini | $0.15 / $0.60 | $1.50 | gpt-6-luna | $0.10 / $0.50 | **$1.10** |
| Claude Opus 4.5 | $5.00 / $25.00 | $55.00 | Claude Opus 5.6 | $4.00 / $20.00 | $44.00 → 下の理由で **約$57.20** |
| gemini-3.1-flash-lite | $0.25 / $1.50 | $3.00 | gemini-3.5-flash-lite | $0.30 / $2.50 | **$4.30(値上がり)** |

文字起こしは分単位です。whisper-1 は1分0.006ドル、gpt-transcribe は1分0.0045ドルなので、月1,000分なら6.00ドルが4.50ドルになります。

**この表どおりにならない理由が2つあります。**

1. **Claude は、同じ文章でもトークンの数が増えます。** Anthropic は、Claude 4.7 以降のモデルでは新しい数え方になり、同じ文章で約30%多くなると書いています。入力3,900・出力650トークンで計算し直すと、Opus 5.6 は月57.20ドルで、Opus 4.5 の55.00ドルとほぼ同じです。
2. **gpt-6-luna は、答える前に考えます。** 考える量の最初の設定は「medium」で、考えた分のトークンも出力として請求されます。gpt-4o のようにすぐ答えさせたいときは、`reasoning.effort` を `none` にして比べてください。

自分の回数で計算するなら、[AI APIの料金計算ツール](/tools/ai-api-cost-calculator/)に終わるモデルの単価も入れてあります。

## 終わった日を過ぎるとどうなるか

| 会社 | 終わったモデルを呼び出したとき |
| --- | --- |
| Anthropic | 失敗する。Messages API は 404 の `not_found_error` を返す |
| Google | 原則は停止。ただし gemini-2.5-pro や gemini-2.5-flash のように、**新しいモデルに自動で回される**ものがある |
| OpenAI | モデルが使えなくなる。`model_not_found` のエラーだけでは終了とは限らないので、使えるモデルの一覧で確かめるよう案内している |

Google の自動の切り替えは、止まらない代わりに**気づきにくい**のが難点です。gemini-4-argon は、切り替え先の Carbon の料金になると書かれています。

## 知らせはどれくらい前に来るか

- **Anthropic**: 一般公開のモデルは、少なくとも60日前。使っている人にはメールも届きます。
- **OpenAI**: 一般提供のモデルは少なくとも6か月前、派生のモデルと画像のモデルは少なくとも3か月前、preview と付くものは2週間ほどの場合もある、と書かれています。ただし gpt-4o・gpt-4.1 の行は**告知日が2026年10月14日**で、終了日までは3か月です。
- **Google**: 予定表とリリースノートで知らせます。

**Amazon Bedrock と、Google Cloud が運営する Claude は、日付が別です。** Claude Sonnet 4.5 は Anthropic の API では終わりましたが、Bedrock の一部では使えると書かれています。クラウド経由で使っている人は、そのクラウドの表を見てください。

## 今日やることの手順

1. **使っているモデルの名前を探す。** プログラム、設定ファイル、環境変数、Google スプレッドシートのスクリプト、ノーコードのツールの設定欄で「gpt-4o」「gpt-4.1」「whisper-1」「opus-4-5」を検索します。
2. **使用量の画面で裏を取る。** Claude は Console の「Usage」→「Export」で、APIキーとモデルごとの使用量を CSV で出せます。担当者が辞めた仕組みも、ここで見つかります。
3. **同じ入力を10〜20件、今のうちに両方へ流す。** 終わったあとは、古いモデルの答えを取り直せません。
4. **書式を確かめる。** JSON の形、文字数、敬語の使い方が変わると、後ろの処理が止まります。
5. **切り替えて、1週間は使用量を見る。** 出力の長さが変わると、料金も変わります。
6. **モデルの名前を1か所にまとめる。** 次の終了のときに、直す場所が1つで済みます。

外注先に作ってもらった仕組みなら、この文で聞けます。

> お世話になっております。納品いただいた仕組みで使っている AI のモデル名を教えてください。OpenAI の gpt-4o・gpt-4o-mini・gpt-4.1 は、2027年1月14日に API の提供が終わると公式に案内されています。該当する場合、切り替えの予定日と費用、切り替え後の動作確認の方法をご連絡ください。

## 1月に変わる料金

| 日付 | 内容 |
| --- | --- |
| 2027-01-01 | Gemini 3.8 Flash と 3.6 Flash の単価が2倍に(入力0.75→1.50ドル、出力3.75→7.50ドル)。3.8 Flash の読み上げ用モデルも2倍 |
| 2027-01-12 | Gemini 4 の全モデルで、キャッシュの書き込みに入力単価の1.25倍がかかる |

アプリの月額プランを含む変更は[AIツールの料金改定まとめ](/reviews/ai-tools-price-changes-2026/)に載せています。

## よくある質問

**Q. ChatGPT の画面でも gpt-4o が使えなくなるのですか**
この記事の日付は API のものです。ChatGPT の画面で選べるモデルは別に決まっているため、ChatGPT の公式のリリースノートで確かめてください。

**Q. gpt-4o の代わりは、必ず gpt-6-luna でなければいけませんか**
いいえ。公式の表に載っている推奨が gpt-6-luna というだけです。答えの質が足りないときは、gpt-6.1-terra(入力1.00ドル・出力5.00ドル)なども比べてください。上の計算例では、gpt-6.1-terra は月11.00ドルです。

**Q. Claude Haiku 4.5 はいつ終わりますか**
2026年12月31日の時点で、終了日は出ていません。公式の表では「2026年10月15日より前には終わらない」という目安だけが書かれ、状態は現役です。目安の日は過ぎているので、次の告知を見ておくと安心です。

**Q. 文字起こしのアプリが whisper を使っている場合、影響はありますか**
OpenAI の API の whisper-1 を呼び出しているアプリは、2月26日までに切り替えが必要です。公開されている Whisper のプログラムを自分のパソコンで動かす使い方は、この API の終了とは別です。

**Q. 期限までに間に合わないときは、延ばせますか**
OpenAI は、専用の容量を契約すると終了日のあとも使える場合があるとして、営業への相談を案内しています。小さな仕組みなら、モデルの名前を差し替えて試すほうが早く済みます。

## 関連する記事とツール

- [AI APIの料金計算ツール](/tools/ai-api-cost-calculator/)
- [文字数からトークン数の目安を出すツール](/tools/token-counter/)
- [AIコーディングツールの比較](/reviews/ai-coding-tools-comparison/)
- [ChatGPT・Claude・Gemini が使えないときの確認先](/reviews/chatgpt-claude-gemini-down-status/)

## この記事の確認

- 確認者: 運営者
- 確認日: 2026年12月31日
- 見た公式ページ: OpenAI の[終了の予定表](https://developers.openai.com/api/docs/deprecations)・[gpt-4o](https://developers.openai.com/api/docs/models/gpt-4o)・[gpt-4.1](https://developers.openai.com/api/docs/models/gpt-4.1)・[gpt-6-luna](https://developers.openai.com/api/docs/models/gpt-6-luna)・[whisper-1](https://developers.openai.com/api/docs/models/whisper-1)・[gpt-transcribe](https://developers.openai.com/api/docs/models/gpt-transcribe)のページ、Anthropic の[モデルの終了](https://platform.claude.com/docs/en/about-claude/model-deprecations)・[料金](https://platform.claude.com/docs/en/about-claude/pricing)、Google の[終了予定](https://aistudio.google.com/docs/deprecations)・[料金](https://aistudio.google.com/docs/pricing)
- 当サイトで各モデルの答えの質は比べていません。月額は公式の単価から計算したものです
- この記事の下書きには Claude を使っています。3社の扱いに差をつけず、公式の記載だけを並べました
- 確認の手順は[運営者情報と編集方針](/about/)に書いています
