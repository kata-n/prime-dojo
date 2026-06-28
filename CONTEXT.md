# Prime Dojo

Prime Dojo は、東証プライム市場の上場企業と業種分類を学習するアプリです。

## Language

**Listed Company (上場企業)**:
東証プライム市場に上場している企業。
_Avoid_: 銘柄、株式

**Sector / 業種**:
東証33業種分類（水産・農林業、鉱業、建設業 … など）。クイズや絞り込みの主軸となる分類。
_Avoid_: 分野、カテゴリ

**Industry Group / セクター（17業種）**:
東証17業種分類。33業種をさらに大きくまとめたグループ。
_Avoid_: 大業種、親カテゴリ

**Ticker Code / 証券コード**:
4桁の数字で表される銘柄識別コード。
_Avoid_: 株コード、番号

**Scale Category / 規模区分**:
TOPIX Large70・TOPIX Mid400・TOPIX Small などの時価総額規模区分。
_Avoid_: 規模、サイズ

**Business Hint / 事業ヒント**:
「この会社が何をしているか」を一言で説明するAI生成テキスト。クイズのヒント機能で表示される。
_Avoid_: 説明文、コメント

**Company Quiz / 業種当てクイズ**:
会社名を見てどの業種（33業種）に属するかを答えるクイズモード。
_Avoid_: 銘柄クイズ

**Sector Checker / 業種チェッカー**:
業種を選ぶとその業種に属するプライム市場企業の一覧を表示するチェッカーモード。
_Avoid_: 業種検索、業種フィルター

**Company Reference / 会社図鑑**:
会社名・業種・規模区分で絞り込んで企業情報を調べるリファレンスモード。
_Avoid_: 銘柄一覧、株一覧

**Prime Market Dataset**:
J-Quants API から取得したプライム市場全銘柄のレコード群。静的 TypeScript として同梱する。
_Avoid_: API キャッシュ、動的データ
