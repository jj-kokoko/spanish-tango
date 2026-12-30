# やることリスト

上から順におすすめ。1つを1つの PR にする。終わったら、ここから消す。

## 1. 文を直しただけで音声19MBを取り直さないようにする

今は `sw.js` の `VERSION` を変えると、画面も音声も全部取り直す。文字を1つ直すだけで、利用者の通信量を約19MB使う。

- 音声だけ別のキャッシュ（名前は `tango-` で始める）に分け、中身が変わったファイルだけ取り直す。
- 今の版から上げたとき、保存済みの音声を引き継ぐ。
- テスト：画面だけの更新で音声の取得が0回／1ファイル変えたら1回／途中で切れても次に続きを取る／更新直後に電波がなくても開ける。

## 2. A1の足りない単語を足す

セルバンテス協会のA1の語彙と比べて、まだ入っていない候補。601番から足す。

> bigote, oscuro, antipático, sociable, firmar, dirección, avenida, paseo, nacionalidad, alemán, marroquí, viudo, separado, divorciado, profesión, merienda, merendar, bocadillo, paella, bar, instituto, director, actividad, unidad, goma, fotocopia, estantería, pizarra, discoteca, circo, esquiar, baloncesto, sello, postal, quiosco, punto, terraza, lavabo, euro, céntimo, bombero, plano, camping, puerto, conductor, aparcamiento, capital, presidente, rey, reina, exposición, monumento, catedral, actriz, religión

- 優先は、自分のことを話す・書類に書く語（dirección, nacionalidad, profesión, divorciado など）。
- スペイン寄りの語（aparcamiento, sello, bocadillo など）は、中南米の言い方も載せる。
- 音声の道具が必要。環境の設定で `--words` を付ける。
- 手順は `docs/data-and-audio.md`。

## 3. 活用の練習

今は1つの動詞につき1つの主語しか出てこない。A1に必要な現在形を、全部の主語で練習できるようにする。

- 最初は規則動詞（-ar / -er / -ir）と、ser・estar・tener・ir・hacer・querer・poder。
- 「yo ＋ tener → tengo」のように、主語と原形を見て打つ。間違えた形だけ、次の日に出す。
- 記録は単語の記録と混ぜない。新しいキー `tango-conj` に入れ、「記録を移す」でも移せるようにする。古い `TANGO1` の文字も読めるままにする。
- 今の単語テスト（答えは原形）は変えない。
- 置き場所と見た目は、作る前に画面の案を2つ見せて選んでもらう。

## 4. 文法

A1に必要な7つを、短い説明と練習で学べるようにする。1つずつ出す。

1. 名詞の性と数（冠詞・形容詞を合わせる）
2. ser / estar / hay
3. 現在形の規則活用
4. よく使う不規則動詞
5. 疑問文と否定文
6. gustar と再帰動詞
7. 動詞＋原形（querer / poder / tener que / ir a）

- 例は、できるだけ単語帳にある600語で作る。
- タブを増やすか別のページにするかは、案を見せて決めてもらう。

## 5. 記録のバックアップと同期

今は端末の中だけ。機種変更や Safari のデータ消去で消える。

- まず、ファイルとして保存・読み込みできるようにする。
- 自動の同期は、ログインと外のサービスが必要になる。費用、鍵の扱い、他人から見えない設定を書いた案を出し、返事をもらってから作る。

## 6. index.html を分ける

`index.html` に見た目と動きが全部入っている。3か4を始める前に、CSS と JavaScript を別のファイルにする。

- 動きは変えない。テストを変えずに全部通す。ビルドは入れない。
- 増えたファイルを `sw.js` の `CORE` に足す。

## 人がやること

- iPhone の実機：ホーム画面に追加、機内モードで開く、音、端のダブルタップで画面が拡大しないか。自動テストは Chromium だけ。
- スペイン語話者に、フレーズと例文の自然さを見てもらう。
- 音声の聞き直し。聞き取りの点が低かったもの：`w0109`（feo）、`w0137`（hoy）、`w0162`（once）、`p0115`（ropa barata）、`p0597`（si llueve）など。作り直すときは `generate.py w0109` のように指定する。
