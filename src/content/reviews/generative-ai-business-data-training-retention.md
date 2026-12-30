---
title: "生成AIに入れた内容は学習に使われるか:法人プランと個人プランを6サービスで比較(保存期間・管理者が見られる範囲)"
seoTitle: "生成AIの入力は学習に使われる?法人・個人プラン比較"
description: "ChatGPT・Claude・Gemini・Microsoft 365 Copilot・Notion AI・DeepLについて、入力した内容がAIの学習に使われるか、消した会話がいつ消えるか、会社の管理者が会話を見られるかを、公式ページで確認して法人プランと個人プランに分けて比べました。"
pubDate: 2026-12-30
category: "AIチャット・エージェント"
tags: ["生成AI", "学習", "セキュリティ", "法人", "ChatGPT Business", "Claude", "Gemini", "Copilot", "DeepL"]
affiliateDisclosure: false
---

## この記事の結論

- **法人向けのプランは、6サービスとも「学習に使わない」が初期設定**です。ChatGPT Business・Claude Team・Google Workspace の Gemini・Microsoft 365 Copilot・Notion AI・DeepL Pro が当てはまります。
- **個人向けのプランは扱いが分かれます。** ChatGPT の Free・Plus・Pro は最初からオンで、自分でオフにします。無料版の DeepL は、入力した文章を一定期間保存し、訓練に使うと書いています。
- 「学習に使わない」は「保存しない」ではありません。**会話は消すまで残るのが基本**で、消したあとも最大30日ほど提供元に残るサービスが多くあります。
- **会社のアカウントでの会話は、管理者が見られることがあります。** ChatGPT Business は、管理者が会話を見る・書き出す・消すことができると明記しています。
- 高評価・低評価のボタンには注意が必要です。Claude は、評価を送ると、その会話全体を最長5年保存し、学習に使う場合があるとしています。

各社の公式ページで2026年12月30日に確かめました。当サイトで各社の法人契約は使っていません。

## 学習に使われるかの比較表

| サービス | 個人向け | 法人向け |
| --- | --- | --- |
| ChatGPT | Free・Plus・Pro は最初からオン。設定でオフにできる | Business・Enterprise・Edu は初期設定で使わない |
| Claude | Free・Pro・Max は「モデルの改善」を許可した場合などに使う。設定で変えられる | Team・Enterprise は初期設定で使わない |
| Gemini | 「Gemini の履歴」の設定で、学習に使うかを選ぶ。18歳以上は履歴が最初からオン | 対象の Google Workspace では、許可なく使わない。人による確認もない |
| Microsoft 365 Copilot | この記事では対象外(法人向けの製品) | 入力・回答・社内のデータを、基盤のモデルの学習に使わない |
| Notion AI | どのプランも初期設定で使わない | 同じ |
| DeepL | 無料版は、文章とファイルを一定期間保存し、訓練と性能の向上に使う | Pro は、翻訳に必要な間だけ保存し、終わると消す。改善には使わない |

DeepL の無料版には、もう1つ大事な決まりがあります。**個人データを含む文章の翻訳や推敲は、利用規約で認められていません。** 取引先の名前やメールアドレスが入った文章を無料版に貼るのは、学習の有無より前に規約の問題になります。

## 会話はいつまで残るか

| サービス | 残る期間 | 消したあと |
| --- | --- | --- |
| ChatGPT | 消すまで。会社のプランは管理者が期間を決められる | 30日以内に削除の予定。法律や安全上の理由で長く残る場合あり |
| Claude(Team・Enterprise) | 消すまで。保存期間を細かく決める機能は Enterprise | 30日以内に提供元の保存場所からも削除 |
| Gemini アプリ(Workspace) | 管理者が3か月・18か月・36か月から選ぶ。初期設定は18か月 | 履歴をオフにしても、最長72時間は残る |
| Gemini アプリ(個人) | 初期設定は18か月で自動削除 | 人が確認した会話は、アカウントから切り離して最長3年 |
| Microsoft 365 Copilot | 会社の保持の決まり(Microsoft Purview)に従う | 本人が履歴を消せる。会社の設定で残る場合あり |
| Notion AI | Free・プラス・ビジネスは、AIの提供元が最長30日。エンタープライズは、ほとんどのモデルで保存なし | ページとワークスペースは30日以内なら戻せる |
| DeepL Pro | 翻訳に必要な間だけ | 翻訳が終わると削除(用語集や保存した訳は残る) |

規約違反の疑いで自動的に印が付いた会話は、別の扱いです。Claude は、入力と出力を最長2年、判定の点数を最長7年残すと書いています。

個人の Gemini は、履歴をオフにしても、会話が2か月ほど保存されると説明されています。「オフにしたから何も残らない」とは考えないでください。

## 会社の管理者は会話を見られるか

| サービス | 公式の記載 |
| --- | --- |
| ChatGPT Business | 管理者は、メンバーの会話を見る・書き出す・消すことができる |
| ChatGPT Enterprise | 専用の仕組み(Compliance API)で、会話の監査記録に管理者がアクセスできる |
| Google Workspace の Gemini | サイドパネルの会話は、共同編集者には見えない。管理者は保存期間を決められる |
| Microsoft 365 Copilot | 管理者は、コンテンツ検索や Microsoft Purview で保存された会話を見られる |

**会社のアカウントで、私的な相談を書かない**のが安全です。逆に会社側は、管理者が会話を見られることを社員に先に知らせておくと、あとの行き違いを防げます。

## 導入前に比べる機能

SSO(会社のアカウントでの一括ログイン)がどのプランから使えるかは、費用に直結します。

| サービス | SSO が使えるプラン | 操作の記録(監査ログ) |
| --- | --- | --- |
| ChatGPT | Business から | Enterprise 向けの機能 |
| Claude | Team から | Enterprise |
| Notion | ビジネスから | エンタープライズ |
| DeepL Pro | Team・Business は50名以上から。Enterprise | この記事では未確認 |

保存場所を日本に指定したい場合、OpenAI は、**対象となる Enterprise などの契約で日本を選べる**としています。Business は対象の一覧に入っていません。Claude は、データを米国に保存すると書いています。

## 個人プランで学習を止める手順

1. **ChatGPT**:「設定」→「データコントロール」→「すべての人のためにモデルを改善する」をオフ。音声の会話には別の設定があります。
2. **Claude**:「設定」→「Privacy」→「Help Improve our AI models」をオフ。
3. **Gemini**:「設定」→「Gemini の履歴」で、学習に使うかと、履歴のオン・オフを選ぶ。
4. **DeepL**:無料版に止める設定の案内は見当たりません。仕事の文章は Pro を使います。

**オフにしても、過去の分は取り消せません。** ChatGPT は、オフにしても保存済みの会話は消えないとし、Claude は、始まっている学習や、学習が済んだモデルには含まれたままになるとしています。

## 稟議にそのまま使える確認の文

> 1. 利用するプラン名:(個人プランは使わない)
> 2. 入力した内容を学習に使わないことの根拠:(公式ページのURLと確認日)
> 3. 会話の保存期間と、消したあとに残る期間:
> 4. 管理者が見られる範囲と、社員への知らせ方:
> 5. データの保存場所:
> 6. 評価ボタン(高評価・低評価)の扱い:(押さない/管理者がオフにする)
> 7. 退職した人のアカウントを止める手順:

6番について、Claude の Team と Enterprise では、管理者が評価の送信をオフにできます。

## よくある質問

**Q. 個人で契約した ChatGPT Plus を仕事に使ってもよいですか**
会社の決まりによります。Plus は個人向けで、学習に使う設定が最初からオンです。会社が使用を認めている場合でも、設定をオフにし、顧客の情報や未公開の情報は入れないでください。

**Q. 一時チャットなら、機密情報を入れても残りませんか**
残ります。ChatGPT の一時チャットは学習に使われず履歴にも出ませんが、安全のため最長30日は控えが残る場合があります。

**Q. 個人情報を入れてもよいですか**
会社として扱う個人データには、別の決まりがあります。個人情報保護委員会の注意喚起とマイナンバーの扱いは[個人情報・マイナンバーが入った書類をAIに読ませてよいか](/reviews/ai-personal-information-my-number-tax-documents/)にまとめています。

## 関連する記事

- [生成AIの社内ルールのひな形](/reviews/generative-ai-company-rules-template/)
- [会社の Google Workspace で Gemini を使う前の確認](/reviews/gemini-google-workspace-data-admin-settings/)
- [Microsoft 365 Copilot を入れる前の権限の見直し](/reviews/microsoft-365-copilot-permission-check/)
- [AIサービスを解約したあと、データはいつ消えるか](/reviews/ai-account-delete-data-retention/)

## この記事の確認

- 確認者: 運営者
- 確認日: 2026年12月30日
- 見た公式ページ: OpenAI の[法人データの扱い](https://openai.com/business-data/)・[Enterprise のプライバシー](https://openai.com/enterprise-privacy/)・[データコントロール](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt)、Claude の[法人向けの学習](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training)・[法人向けの保存期間](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data)・[料金](https://claude.com/ja/pricing)、[Google Workspace の生成AIのプライバシー ハブ](https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub?hl=ja)、[Gemini アプリのプライバシー ハブ](https://support.google.com/gemini/answer/13594961?hl=ja)、[Microsoft Copilot のデータとプライバシー](https://learn.microsoft.com/ja-jp/copilot/plan/microsoft-365-copilot-privacy)、[Notion AI のセキュリティ](https://www.notion.com/ja/help/notion-ai-security-practices)、[DeepL の個人情報保護方針](https://www.deepl.com/ja/privacy)
- この記事の下書きには Claude を使っています。各社の扱いに差をつけず、公式の記載だけを並べました
- 確認の手順は[運営者情報と編集方針](/about/)に書いています
