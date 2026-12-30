// 1行 = 1語。順番がそのまま番号になる。番号は学習記録のキーなので、並べ替えず末尾に追加すること。
// スペイン語|英語|日本語|例文|例文の訳|類義語|対義語|派生語・関連語
const STAGES = [
  { name: "動詞 1", from: 1, to: 50 },
  { name: "名詞の基本", from: 51, to: 100 },
  { name: "形容詞 1", from: 101, to: 130 },
  { name: "副詞・つなぎ 1", from: 131, to: 150 },
  { name: "数字", from: 151, to: 190 },
  { name: "曜日・月・時間", from: 191, to: 225 },
  { name: "家族・人", from: 226, to: 255 },
  { name: "体・健康", from: 256, to: 285 },
  { name: "食べ物・飲み物", from: 286, to: 335 },
  { name: "家・持ち物", from: 336, to: 370 },
  { name: "服・色", from: 371, to: 394 },
  { name: "街・旅行", from: 395, to: 434 },
  { name: "学校・仕事・国籍", from: 435, to: 474 },
  { name: "自然・天気・遊び", from: 475, to: 509 },
  { name: "動詞 2", from: 510, to: 549 },
  { name: "形容詞 2", from: 550, to: 572 },
  { name: "疑問詞・つなぎ 2", from: 573, to: 600 },
  { name: "自己紹介・書類", from: 601, to: 612 },
  { name: "動詞 3", from: 613, to: 615 },
  { name: "学校・職業", from: 616, to: 626 },
  { name: "食事・遊び", from: 627, to: 635 },
  { name: "街歩き・旅", from: 636, to: 647 },
  { name: "国・文化", from: 648, to: 655 }
];
// 単語帳に出す短いフレーズ（WORDSと同じ順）。*で囲んだ部分が見出し語
const PHRASES = `
*ser* estudiante|学生*である*
*estar* en casa|家に*いる*
*tener* tiempo|時間が*ある*
*hacer* ejercicio|運動を*する*
*ir* al mercado|市場へ*行く*
*venir* a mi casa|私の家に*来る*
*querer* un café|コーヒーが*欲しい*
*poder* nadar|泳ぐことが*できる*
*decir* la verdad|本当のことを*言う*
*hablar* español|スペイン語を*話す*
*ver* una película|映画を*見る*
*dar* un regalo|贈り物を*あげる*
*saber* la respuesta|答えを*知っている*
*conocer* a Ana|アナと*知り合いである*
*comer* carne|肉を*食べる*
*beber* agua|水を*飲む*
*vivir* en México|メキシコに*住む*
*trabajar* en un banco|銀行で*働く*
*estudiar* en casa|家で*勉強する*
*aprender* a cocinar|料理を*学ぶ*
*entender* la pregunta|質問を*理解する*
*leer* un libro|本を*読む*
*escribir* una carta|手紙を*書く*
*escuchar* música|音楽を*聴く*
*comprar* pan|パンを*買う*
*vender* fruta|果物を*売る*
*pagar* la cuenta|勘定を*払う*
*necesitar* ayuda|助けを*必要とする*
*buscar* un hotel|ホテルを*探す*
*encontrar* las llaves|鍵を*見つける*
*perder* el pasaporte|パスポートを*なくす*
*abrir* la puerta|ドアを*開ける*
*cerrar* la ventana|窓を*閉める*
*empezar* a estudiar|勉強し*始める*
*terminar* el trabajo|仕事を*終える*
*llegar* a casa|家に*着く*
*salir* de casa|家を*出る*
*entrar* en la tienda|店に*入る*
*volver* a casa|家に*帰る*
*viajar* a España|スペインへ*旅行する*
*dormir* ocho horas|8時間*眠る*
*llamar* a la policía|警察を*呼ぶ*
*preguntar* el precio|値段を*たずねる*
*pedir* la cuenta|会計を*頼む*
*ayudar* a un amigo|友達を*助ける*
*esperar* el autobús|バスを*待つ*
*pensar* en el futuro|将来のことを*考える*
*creer* en ti|君を*信じる*
me *gusta* el café|コーヒーが*好きだ*
*usar* el teléfono|電話を*使う*
una buena *persona*|いい*人*
un *hombre* alto|背の高い*男性*
una *mujer* joven|若い*女性*
un buen *amigo*|いい*友達*
una *familia* grande|大きな*家族*
el *hijo* de Ana|アナの*息子*
mi *hermano* y yo|*兄*と私
el *nombre* y el apellido|*名前*と名字
una *casa* nueva|新しい*家*
un *cuarto* limpio|清潔な*部屋*
la *puerta* abierta|開いた*ドア*
una *calle* larga|長い*通り*
una *ciudad* grande|大きな*都市*
un *país* bonito|美しい*国*
en todo el *mundo*|*世界*中で
un *lugar* tranquilo|静かな*場所*
ir a la *escuela*|*学校*へ行く
un *libro* interesante|面白い*本*
mucho *dinero*|たくさんの*お金*
un *precio* alto|高い*値段*
la *cuenta*, por favor|*お会計*をお願いします
una *tienda* de ropa|服の*店*
el *agua* fría|冷たい*水*
el *pan* caliente|温かい*パン*
la *carne* y el pescado|*肉*と魚
la *fruta* fresca|新鮮な*果物*
un *desayuno* rico|おいしい*朝食*
la *cena* de hoy|今日の*夕食*
una *mesa* para dos|2人用の*テーブル*
una *silla* cómoda|座り心地のいい*椅子*
todo el *día*|一*日*中
por la *noche*|*夜*に
por la *mañana*|*朝*に
por la *tarde*|*午後*に
una vez a la *semana*|*週*に1回
el *mes* que viene|来*月*
el *año* pasado|去*年*
¿qué *hora* es?|何*時*ですか？
el *tiempo* libre|自由な*時間*
una *cosa* importante|大切な*こと*
un *problema* grave|深刻な*問題*
una *palabra* nueva|新しい*単語*
la *mano* derecha|右*手*
la *cabeza* y el cuerpo|*頭*と体
un *coche* nuevo|新しい*車*
el *autobús* rojo|赤い*バス*
un *boleto* de avión|飛行機の*チケット*
ir al *aeropuerto*|*空港*へ行く
¿dónde está el *baño*?|*トイレ*はどこ？
una *playa* bonita|きれいな*ビーチ*
un *buen* restaurante|*いい*レストラン
una *mala* idea|*悪い*考え
una casa *grande*|*大きい*家
un perro *pequeño*|*小さい*犬
un trabajo *nuevo*|*新しい*仕事
un coche *viejo*|*古い*車
un profesor *joven*|*若い*先生
una foto *bonita*|*きれいな*写真
un edificio *feo*|*醜い*建物
una montaña *alta*|*高い*山
una mesa *baja*|*低い*テーブル
un viaje *largo*|*長い*旅
el pelo *corto*|*短い*髪
un hotel *caro*|*高い*ホテル
ropa *barata*|*安い*服
una pregunta *fácil*|*簡単な*質問
un examen *difícil*|*難しい*試験
una familia *feliz*|*幸せな*家族
una canción *triste*|*悲しい*歌
estar *cansado*|*疲れている*
la sopa *caliente*|*熱い*スープ
las manos *frías*|*冷たい*手
un postre *rico*|*おいしい*デザート
un país *pobre*|*貧しい*国
un baño *limpio*|*清潔な*トイレ
las manos *sucias*|*汚れた*手
una reunión *importante*|*重要な*会議
el *mismo* día|*同じ*日
estar *ocupado* hoy|今日は*忙しい*
una mesa *libre*|*空いている*席
*muy* bien|*とても*良い
comer *mucho*|*たくさん*食べる
*siempre* llega tarde|*いつも*遅れて来る
*nunca* bebo vino|ワインは*決して*飲まない
yo *también*|私*も*
*ahora* mismo|*今*すぐ
*hoy* y mañana|*今日*と明日
*ayer* por la tarde|*昨日*の午後
*después* de comer|食べた*後で*
*antes* de dormir|寝る*前に*
ven *aquí*|*ここ*に来て
*allí* está|*あそこ*にある
*cerca* de aquí|ここの*近くに*
*lejos* de casa|家から*遠くに*
*más* despacio|*もっと*ゆっくり
*menos* dinero|*より少ない*お金
caro, *pero* bueno|高い*けれど*良い
*porque* llueve|雨が降っている*から*
un té *con* azúcar|砂糖*入りの*お茶
un café *sin* azúcar|砂糖*なしの*コーヒー
*cero* grados|*0*度
*uno* más|もう*1つ*
*dos* hermanos|*2*人の兄弟
*tres* veces|*3*回
*cuatro* personas|*4*人
*cinco* minutos|*5*分
*seis* meses|*6*か月
*siete* días|*7*日間
a las *ocho*|*8*時に
*nueve* euros|*9*ユーロ
*diez* pesos|*10*ペソ
a las *once*|*11*時に
*doce* meses|*12*か月
*trece* años|*13*歳
*catorce* días|*14*日間
*quince* minutos|*15*分
*dieciséis* páginas|*16*ページ
*diecisiete* libros|*17*冊の本
*dieciocho* años|*18*歳
*diecinueve* alumnos|*19*人の生徒
*veinte* pesos|*20*ペソ
*treinta* días|*30*日間
*cuarenta* horas|*40*時間
*cincuenta* euros|*50*ユーロ
*sesenta* minutos|*60*分
*setenta* años|*70*歳
*ochenta* kilos|*80*キロ
*noventa* páginas|*90*ページ
*cien* pesos|*100*ペソ
*doscientos* euros|*200*ユーロ
*quinientos* gramos|*500*グラム
*mil* pesos|*1000*ペソ
un *millón* de euros|*100万*ユーロ
el *primer* día|*最初の*日
el *segundo* piso|*2*階
la *tercera* calle|*3本目の*通り
el *último* tren|*最後の*電車
*media* hora|*半*時間（30分）
una habitación *doble*|*2人用の*部屋
el *número* de teléfono|電話*番号*
el *lunes* por la mañana|*月曜日*の朝
el *martes* por la tarde|*火曜日*の午後
este *miércoles*|今週の*水曜日*
el *jueves* pasado|先週の*木曜日*
el *viernes* por la noche|*金曜日*の夜
todos los *sábados*|毎週*土曜日*
el *domingo* que viene|次の*日曜日*
el primero de *enero*|*1月*1日
en *febrero*|*2月*に
a finales de *marzo*|*3月*の終わりに
en *abril*|*4月*に
el cinco de *mayo*|*5月*5日
a principios de *junio*|*6月*の初めに
en *julio*|*7月*に
en *agosto*|*8月*に
el diez de *septiembre*|*9月*10日
en *octubre*|*10月*に
el dos de *noviembre*|*11月*2日
en *diciembre*|*12月*に
la *primavera* en Japón|日本の*春*
el *verano* pasado|去年の*夏*
el *otoño* en Kioto|京都の*秋*
un *invierno* frío|寒い*冬*
hasta *mañana*|また*明日*
este *fin de semana*|今*週末*
en un *minuto*|1*分*で
la *fecha* de hoy|今日の*日付*
un *cumpleaños* feliz|幸せな*誕生日*
unas *vacaciones* largas|長い*休暇*
salir *temprano*|*早く*出る
llegar *tarde*|*遅く*着く
al *mediodía*|*正午*に
a *medianoche*|*真夜中*に
un *momento*, por favor|*少々*お待ちください
*anoche* a las diez|*昨夜*10時に
mi *padre* y mi madre|*父*と母
la *madre* de Ana|アナの*母*
vivir con mis *padres*|*両親*と暮らす
mi *hermana* mayor|私の*姉*
una *hija* pequeña|小さい*娘*
mi *abuelo* materno|母方の*祖父*
la casa de mi *abuela*|*祖母*の家
mi primer *nieto*|私の初めての*孫*
mi *tío* de México|メキシコの*おじ*
mi *tía* Rosa|ロサ*おばさん*
un *primo* de mi edad|同い年の*いとこ*
mi *sobrino* pequeño|小さい*おい*
el *esposo* de Ana|アナの*夫*
mi *esposa* y mis hijos|*妻*と子どもたち
el *novio* de Ana|アナの*彼氏*
una cita con mi *novia*|*彼女*とのデート
una *pareja* feliz|幸せな*カップル*
un *compañero* de clase|*同級生*
un *vecino* amable|親切な*隣人*
un *niño* pequeño|小さな*男の子*
una *niña* alegre|陽気な*女の子*
un *chico* simpático|感じのいい*男の子*
una *chica* inteligente|頭のいい*女の子*
el *señor* García|ガルシア*さん*（男性）
la *señora* López|ロペス*さん*（女性）
un *bebé* de tres meses|生後3か月の*赤ちゃん*
mucha *gente*|たくさんの*人*
hablar con el *jefe*|*上司*と話す
un *apellido* japonés|日本の*名字*
la misma *edad*|同じ*年齢*
todo el *cuerpo*|*体*全体
el *pelo* largo|長い*髪*
los *ojos* negros|黒い*目*
una *nariz* pequeña|小さな*鼻*
abrir la *boca*|*口*を開ける
la *oreja* izquierda|左の*耳*
lavarse la *cara*|*顔*を洗う
lavarse los *dientes*|*歯*を磨く
el *brazo* derecho|右*腕*
una *pierna* rota|折れた*脚*
el *pie* izquierdo|左*足*
la *espalda* recta|まっすぐな*背中*
el *estómago* vacío|空っぽの*胃*
un buen *corazón*|優しい*心*
un *dedo* de la mano|手の*指*1本
ir al *médico*|*医者*に行く
un *enfermero* amable|親切な*看護師*
la *farmacia* de la esquina|角の*薬局*
ir al *hospital*|*病院*へ行く
un *dolor* fuerte|強い*痛み*
una *fiebre* alta|高い*熱*
tomar la *medicina*|*薬*を飲む
bueno para la *salud*|*健康*に良い
el agua y el *jabón*|水と*石けん*
unas *gafas* nuevas|新しい*眼鏡*
un niño *enfermo*|*病気の*子ども
tener mucha *sed*|とても*のどが渇いている*
tener mucha *hambre*|とても*お腹が空いている*
tener mucho *sueño*|とても*眠い*
una *barba* larga|長い*あごひげ*
la *comida* mexicana|メキシコの*食べ物*
la *leche* fría|冷たい*牛乳*
un *café* con leche|ミルク入り*コーヒー*
el *té* sin azúcar|砂糖なしの*お茶*
una *cerveza* fría|冷たい*ビール*
el *vino* tinto|赤*ワイン*
el *jugo* de naranja|オレンジ*ジュース*
un *refresco* sin hielo|氷なしの*清涼飲料*
el *hielo* en el vaso|コップの中の*氷*
el *azúcar* blanco|白い*砂糖*
la *sal* y la pimienta|*塩*とこしょう
el *aceite* de oliva|オリーブ*油*
el *arroz* blanco|白い*ご飯*
el *pollo* frito|揚げた*鶏肉*
el *pescado* fresco|新鮮な*魚*
un *huevo* duro|ゆで*卵*
el *queso* fresco|フレッシュ*チーズ*
el *jamón* y el queso|*ハム*とチーズ
la *verdura* fresca|新鮮な*野菜*
una *ensalada* de tomate|トマトの*サラダ*
la *sopa* del día|本日の*スープ*
las *papas* fritas|揚げた*じゃがいも*
un *tomate* maduro|熟した*トマト*
una *cebolla* grande|大きな*玉ねぎ*
el *ajo* y la cebolla|*にんにく*と玉ねぎ
los *frijoles* negros|黒い*豆*
el *maíz* dulce|甘い*とうもろこし*
un *chile* picante|辛い*唐辛子*
un *limón* amarillo|黄色い*レモン*
una *naranja* dulce|甘い*オレンジ*
una *manzana* roja|赤い*りんご*
un *plátano* maduro|熟した*バナナ*
las *uvas* verdes|緑の*ぶどう*
las *fresas* con crema|クリームをかけた*いちご*
un *pastel* de cumpleaños|誕生日*ケーキ*
un *helado* de vainilla|バニラ*アイス*
el *chocolate* caliente|ホット*チョコレート*
una *galleta* dulce|甘い*クッキー*
el *postre* del día|本日の*デザート*
un *sándwich* de jamón|ハムの*サンドイッチ*
una *hamburguesa* grande|大きな*ハンバーガー*
una *tortilla* de maíz|とうもろこしの*トルティーヤ*
la hora del *almuerzo*|*昼食*の時間
un *restaurante* italiano|イタリアの*レストラン*
el *menú* del día|本日の*定食*
un *plato* típico|代表的な*料理*
un *vaso* de agua|*コップ*1杯の水
una *cuchara* pequeña|小さな*スプーン*
el cuchillo y el *tenedor*|ナイフと*フォーク*
un *cuchillo* de cocina|台所用の*ナイフ*
un *apartamento* pequeño|小さな*アパート*
una *cocina* moderna|現代的な*台所*
la *sala* de mi casa|我が家の*居間*
un *dormitorio* tranquilo|静かな*寝室*
un *jardín* con flores|花のある*庭*
abrir la *ventana*|*窓*を開ける
un *piso* de madera|木の*床*
una *pared* blanca|白い*壁*
subir la *escalera*|*階段*を上がる
el *ascensor* del hotel|ホテルの*エレベーター*
una *cama* cómoda|快適な*ベッド*
un *sofá* para tres|3人掛けの*ソファ*
un *armario* grande|大きな*クローゼット*
una *lámpara* de mesa|卓上*ランプ*
una *ducha* caliente|熱い*シャワー*
el *espejo* del baño|浴室の*鏡*
un *refrigerador* nuevo|新しい*冷蔵庫*
la *llave* de la casa|家の*鍵*
contestar el *teléfono*|*電話*に出る
un *celular* barato|安い*携帯電話*
una *computadora* rápida|速い*コンピューター*
ver la *televisión*|*テレビ*を見る
escuchar la *radio*|*ラジオ*を聴く
un *reloj* de pared|壁掛け*時計*
una *cámara* digital|デジタル*カメラ*
tomar una *foto*|*写真*を撮る
una *bolsa* de plástico|ビニール*袋*
una *mochila* pesada|重い*リュックサック*
una *maleta* grande|大きな*スーツケース*
una *cartera* de cuero|革の*財布*
un *paraguas* negro|黒い*傘*
un *regalo* para ti|君への*贈り物*
un *juguete* para niños|子ども用の*おもちゃ*
un *garaje* para dos coches|車2台分の*ガレージ*
una *caja* de cartón|段ボールの*箱*
la *ropa* limpia|清潔な*服*
una *camisa* blanca|白い*シャツ*
una *camiseta* de algodón|綿の*Tシャツ*
unos *pantalones* cortos|短い*ズボン*
una *falda* larga|長い*スカート*
un *vestido* rojo|赤い*ワンピース*
unos *zapatos* cómodos|履きやすい*靴*
un *abrigo* de invierno|冬の*コート*
un *suéter* de lana|ウールの*セーター*
un *sombrero* de paja|麦わら*帽子*
unos *calcetines* blancos|白い*靴下*
una *talla* más grande|1つ大きい*サイズ*
una flor *roja*|*赤い*花
el cielo *azul*|*青い*空
la salsa *verde*|*緑の*ソース
un taxi *amarillo*|*黄色い*タクシー
un gato *negro*|*黒い*猫
una casa *blanca*|*白い*家
un traje *gris*|*灰色の*スーツ
los ojos *marrones*|*茶色の*目
una camisa *rosa*|*ピンクの*シャツ
una luz *anaranjada*|*オレンジ色の*光
una flor *morada*|*紫の*花
un *color* claro|明るい*色*
el *centro* de la ciudad|街の*中心*
la *plaza* del pueblo|町の*広場*
pasear por el *parque*|*公園*を散歩する
un *mercado* de frutas|果物の*市場*
ir al *supermercado*|*スーパー*へ行く
ir al *banco*|*銀行*へ行く
el *correo* de hoy|今日の*郵便物*
un *hotel* de lujo|高級*ホテル*
una *habitación* con baño|浴室付きの*部屋*
un *museo* de historia|歴史*博物館*
una *iglesia* antigua|古い*教会*
ir al *cine*|*映画館*へ行く
ir al *teatro*|*劇場*へ行く
la *biblioteca* pública|公立*図書館*
una *oficina* grande|広い*オフィス*
la *estación* de tren|鉄道の*駅*
la *parada* de autobús|バスの*停留所*
el *tren* de las ocho|8時の*電車*
el *metro* de Madrid|マドリードの*地下鉄*
tomar un *taxi*|*タクシー*に乗る
el *avión* de la mañana|朝の*飛行機*
un *barco* de pesca|漁*船*
una *bicicleta* vieja|古い*自転車*
el *camino* a casa|家への*道*
una *carretera* peligrosa|危険な*道路*
un *mapa* de la ciudad|街の*地図*
un *pasaporte* japonés|日本の*パスポート*
un *vuelo* directo|直行*便*
hacer una *reservación*|*予約*をする
un *turista* japonés|日本人の*観光客*
un *pueblo* pequeño|小さな*町*
un *edificio* alto|高い*建物*
un *puente* de piedra|石の*橋*
la *esquina* de la calle|通りの*角*
a la *izquierda*|*左*に
a la *derecha*|*右*に
la *salida* de emergencia|非常*出口*
la *entrada* principal|正面*入口*
la *información* turística|観光*情報*
la *tarjeta* de crédito|クレジット*カード*
un *estudiante* de medicina|医学部の*学生*
un *profesor* de español|スペイン語の*先生*
una *clase* de inglés|英語の*授業*
ir a la *universidad*|*大学*に通う
la primera *lección*|最初の*課*
aprobar un *examen*|*試験*に合格する
hacer la *tarea*|*宿題*をする
un *ejercicio* de gramática|文法の*練習問題*
hacer una *pregunta*|*質問*をする
la *respuesta* correcta|正しい*答え*
un *idioma* nuevo|新しい*言語*
el *español* de México|メキシコの*スペイン語*
el *inglés* y el español|*英語*とスペイン語
la *página* diez|10*ページ*
el *papel* blanco|白い*紙*
un *lápiz* rojo|赤*鉛筆*
una *pluma* azul|青い*ペン*
un *cuaderno* de notas|メモ用の*ノート*
un *diccionario* de español|スペイン語の*辞書*
una *letra* mayúscula|大*文字*
el *trabajo* de oficina|オフィスの*仕事*
una *empresa* japonesa|日本の*会社*
una *reunión* de trabajo|仕事の*会議*
un *correo electrónico* largo|長い*電子メール*
un *internet* lento|遅い*インターネット*
un *periódico* local|地元の*新聞*
una *revista* de moda|ファッション*雑誌*
una *carta* de amor|愛の*手紙*
hablar con un *abogado*|*弁護士*と話す
un *ingeniero* joven|若い*エンジニア*
llamar al *mesero*|*ウェイター*を呼ぶ
la *policía* local|地元の*警察*
un *contador* público|公認*会計士*
un *cantante* famoso|有名な*歌手*
la comida *japonesa*|*日本の*料理
la música *mexicana*|*メキシコの*音楽
un amigo *estadounidense*|*アメリカ人の*友達
el pan *francés*|*フランスの*パン
el té *chino*|*中国の*お茶
un idioma *extranjero*|*外国の*言語
el *sol* y la luna|*太陽*と月
la *luna* llena|満*月*
una *estrella* en el cielo|空の*星*
el *cielo* sin nubes|雲のない*空*
una *lluvia* fuerte|激しい*雨*
la *nieve* blanca|白い*雪*
un *viento* frío|冷たい*風*
una *nube* negra|黒い*雲*
hace mucho *calor*|とても*暑い*
un *mar* tranquilo|穏やかな*海*
un *río* largo|長い*川*
un *lago* grande|大きな*湖*
subir una *montaña*|*山*に登る
la vida en el *campo*|*田舎*の生活
un *árbol* grande|大きな*木*
una *flor* bonita|きれいな*花*
una *planta* verde|緑の*植物*
un *animal* salvaje|野生の*動物*
pasear al *perro*|*犬*を散歩させる
un *gato* pequeño|小さな*猫*
un *pájaro* azul|青い*鳥*
un *caballo* blanco|白い*馬*
el *norte* de México|メキシコの*北*部
el *sur* de España|スペインの*南*部
el *este* de la ciudad|街の*東*側
el *oeste* de Japón|日本の*西*部
la *música* clásica|クラシック*音楽*
cantar una *canción*|*歌*を歌う
una *película* de terror|ホラー*映画*
un *deporte* popular|人気のある*スポーツ*
el *fútbol* mexicano|メキシコの*サッカー*
un *juego* de mesa|ボード*ゲーム*
una *fiesta* de cumpleaños|誕生日*パーティー*
ir a un *concierto*|*コンサート*に行く
jugar al *tenis*|*テニス*をする
*desayunar* en casa|家で*朝食をとる*
*cenar* con amigos|友達と*夕食をとる*
*cocinar* pollo|鶏肉を*料理する*
*preparar* la cena|夕食を*準備する*
*levantarse* temprano|早く*起きる*
*despertarse* a las seis|6時に*目を覚ます*
*acostarse* tarde|遅く*寝る*
*ducharse* por la noche|夜に*シャワーを浴びる*
*lavarse* las manos|手を*洗う*
*vestirse* rápido|急いで*服を着る*
*llamarse* Ana|アナと*いう名前である*
*sentarse* en la silla|椅子に*座る*
*sentirse* solo|孤独だと*感じる*
*caminar* por la playa|浜辺を*歩く*
*correr* en el parque|公園で*走る*
*nadar* en el mar|海で*泳ぐ*
*bailar* salsa|サルサを*踊る*
*cantar* bien|上手に*歌う*
*jugar* al fútbol|サッカーを*する*
*tocar* la guitarra|ギターを*弾く*
*descansar* un poco|少し*休む*
*limpiar* la casa|家を*掃除する*
*lavar* los platos|皿を*洗う*
*llevar* una mochila|リュックを*持っていく*
*traer* la cuenta|伝票を*持ってくる*
*poner* el libro aquí|ここに本を*置く*
*tomar* el autobús|バスに*乗る*
*dejar* la maleta|スーツケースを*置いていく*
*mirar* el mapa|地図を*見る*
*enseñar* español|スペイン語を*教える*
*repetir* la frase|文を*繰り返す*
*practicar* todos los días|毎日*練習する*
*responder* a la pregunta|質問に*答える*
*olvidar* el nombre|名前を*忘れる*
*recordar* la fecha|日付を*覚えている*
*cambiar* dinero|お金を*両替する*
*alquilar* un coche|車を*借りる*
*costar* diez pesos|10ペソ*かかる*
*llover* mucho|たくさん*雨が降る*
*nevar* en invierno|冬に*雪が降る*
un gato *gordo*|*太った*猫
una mujer *delgada*|*細い*女性
un actor *guapo*|*ハンサムな*俳優
una niña *rubia*|*金髪の*女の子
un chico *moreno*|*黒髪の*男の子
una chica *simpática*|*感じのいい*女の子
un perro *inteligente*|*頭のいい*犬
un hombre *serio*|*まじめな*男性
un niño *tímido*|*内気な*男の子
una persona *alegre*|*陽気な*人
una señora *amable*|*親切な*女性
una calle *tranquila*|*静かな*通り
un libro *aburrido*|*退屈な*本
un museo *interesante*|*興味深い*博物館
un juego *divertido*|*楽しい*ゲーム
un plato *delicioso*|*とてもおいしい*料理
un vino *dulce*|*甘い*ワイン
una salsa *picante*|*辛い*ソース
una tienda *abierta*|*開いている*店
una puerta *cerrada*|*閉まっている*ドア
un hombre *soltero*|*独身の*男性
una pareja *casada*|*結婚している*カップル
un tren *rápido*|*速い*電車
¿*qué* es esto?|これは*何*ですか？
¿*quién* es?|*誰*ですか？
¿*dónde* está?|*どこ*にありますか？
¿*cuándo* llegas?|*いつ*着くの？
¿*cómo* estás?|調子は*どう*？
¿*cuánto* cuesta?|*いくら*ですか？
¿*cuál* prefieres?|*どれ*がいい？
¿*por qué* lloras?|*なぜ*泣いているの？
tú y *yo*|君と*私*
*tú* eres joven|*君*は若い
*usted* y su familia|*あなた*とご家族
*nosotros* dos|*私たち*2人
*ellos* dos|*彼ら*2人
*este* libro|*この*本
*ese* coche|*その*車
*en* Japón|日本*で*
la casa *de* Ana|アナ*の*家
leche *para* el café|コーヒー*用の*牛乳
*por* la ventana|窓*を通って*
*entre* tú y yo|君と私*の間に*
*sobre* la mesa|テーブル*の上に*
*debajo* de la cama|ベッドの*下に*
*al lado* del hotel|ホテルの*隣に*
té *o* café|お茶*か*コーヒー
*si* llueve|*もし*雨が降れば
dormir *bien*|*よく*眠る
cantar *mal*|*下手に*歌う
muchas *gracias*|どうも*ありがとう*
mi *dirección* actual|今の*住所*
de *nacionalidad* japonesa|日本*国籍*の
médico de *profesión*|*職業*は医師
estar *divorciado*|*離婚している*
estar *separado*|*別居している*
un hombre *viudo*|*妻と死別した*男性
un amigo *alemán*|*ドイツ人の*友達
la comida *marroquí*|*モロッコの*料理
un *bigote* negro|黒い*口ひげ*
azul *oscuro*|*濃い*青
una persona *sociable*|*社交的な*人
un vecino *antipático*|*感じの悪い*隣人
*firmar* aquí|ここに*署名する*
*merendar* en casa|家で*おやつを食べる*
*esquiar* en invierno|冬に*スキーをする*
ir al *instituto*|*中等学校*に通う
el *director* de la escuela|学校の*校長*
una *actividad* en grupo|グループでの*活動*
la primera *unidad*|最初の*単元*
una *goma* de borrar|*消しゴム*一つ
hacer una *fotocopia*|*コピー*を取る
una *estantería* de madera|木製の*棚*
mirar la *pizarra*|*黒板*を見る
un *bombero* joven|若い*消防士*
el *conductor* del autobús|バスの*運転手*
una *actriz* de cine|映画*女優*
la hora de la *merienda*|*おやつ*の時間
un *bocadillo* de jamón|ハムの*バゲットサンド*
una *paella* de mariscos|魚介の*パエリア*
el *bar* de la esquina|角の*バル*
comer en la *terraza*|*テラス席*で食べる
bailar en la *discoteca*|*クラブ*で踊る
las entradas para el *circo*|*サーカス*のチケット
un partido de *baloncesto*|*バスケ*の試合
un *camping* junto al mar|海辺の*キャンプ場*
una *avenida* ancha|幅の広い*大通り*
el *paseo* junto al río|川沿いの*遊歩道*
un *sello* de correos|郵便*切手*
escribir una *postal*|*絵はがき*を書く
un *quiosco* de prensa|新聞の*売店*
*punto* com|*ドット*コム
lavarse las manos en el *lavabo*|*洗面台*で手を洗う
un *euro* por persona|一人1*ユーロ*
una moneda de un *céntimo*|1*セント*硬貨
un *plano* de la ciudad|街の*地図*
llegar al *puerto*|*港*に着く
el *aparcamiento* del hotel|ホテルの*駐車場*
la *capital* de España|スペインの*首都*
el *presidente* del país|その国の*大統領*
el *rey* de España|スペインの*国王*
una *reina* joven|若い*女王*
una *exposición* de fotos|写真の*展覧会*
un *monumento* famoso|有名な*記念碑*
visitar la *catedral*|*大聖堂*を訪れる
estudiar *religión*|*宗教*を学ぶ
`.trim().split("\n").map(l => l.split("|"));
// 動詞は活用した文を主役にする。番号|文（*活用形*）|訳|主語。文はそのまま例文にもなる
const VERBS = Object.fromEntries(`
1|*Soy* estudiante.|私は学生*です*。|yo
2|*Estoy* en casa.|私は家に*います*。|yo
3|*Tengo* dos hermanos.|兄弟が2人*います*。|yo
4|¿Qué *haces* hoy?|今日は何を*する*の？|tú
5|*Voy* al mercado.|市場へ*行きます*。|yo
6|Mi amigo *viene* mañana.|友達が明日*来ます*。|él / ella
7|*Quiero* un café.|コーヒーが*欲しいです*。|yo
8|¿*Puedes* ayudarme?|手伝*ってくれる*？|tú
9|¿Qué *dices*?|何て*言ってる*の？|tú
10|*Hablo* un poco de español.|スペイン語を少し*話します*。|yo
11|*Veo* una película.|映画を*見ます*。|yo
12|Te *doy* mi número.|私の番号を*教える*ね。|yo
13|No *sé* la respuesta.|答えを*知りません*。|yo
14|*Conozco* a tu hermana.|君のお姉さんを*知っています*。|yo
15|*Comemos* a las dos.|私たちは2時に*食事をします*。|nosotros
16|*Bebo* mucha agua.|水をたくさん*飲みます*。|yo
17|*Vivo* con mi familia.|家族と*住んでいます*。|yo
18|*Trabajo* en un banco.|銀行で*働いています*。|yo
19|*Estudio* por la mañana.|午前中に*勉強します*。|yo
20|*Aprendo* español.|スペイン語を*学んでいます*。|yo
21|No *entiendo* la pregunta.|質問が*わかりません*。|yo
22|*Leo* un libro.|本を*読みます*。|yo
23|*Escribo* un mensaje.|メッセージを*書きます*。|yo
24|*Escucho* música.|音楽を*聴きます*。|yo
25|*Compro* pan todos los días.|毎日パンを*買います*。|yo
26|*Venden* fruta en la calle.|通りで果物を*売っています*。|ellos
27|*Pago* la cuenta.|勘定を*払います*。|yo
28|*Necesito* ayuda.|助けが*必要です*。|yo
29|*Busco* un hotel.|ホテルを*探しています*。|yo
30|No *encuentro* mis llaves.|鍵が*見つかりません*。|yo
31|Siempre *pierdo* el teléfono.|いつも電話を*なくします*。|yo
32|¿A qué hora *abren*?|何時に*開きますか*？|ellos
33|*Cierro* la puerta.|ドアを*閉めます*。|yo
34|La clase *empieza* a las nueve.|授業は9時に*始まります*。|él / ella
35|*Termino* el trabajo a las seis.|6時に仕事を*終えます*。|yo
36|El autobús *llega* tarde.|バスは遅れて*着きます*。|él / ella
37|*Salgo* con mis amigos.|友達と*出かけます*。|yo
38|*Entramos* en el restaurante.|私たちはレストランに*入ります*。|nosotros
39|*Vuelvo* a casa temprano.|早く家に*帰ります*。|yo
40|*Viajo* a México en marzo.|3月にメキシコへ*旅行します*。|yo
41|*Duermo* ocho horas.|8時間*眠ります*。|yo
42|Te *llamo* mañana.|明日*電話する*ね。|yo
43|*Pregunto* el precio.|値段を*たずねます*。|yo
44|*Pido* una cerveza.|ビールを*注文します*。|yo
45|*Ayudo* a mi madre.|母を*手伝います*。|yo
46|*Espero* el tren.|電車を*待っています*。|yo
47|*Pienso* en ti.|君のことを*考えています*。|yo
48|*Creo* que sí.|そう*思います*。|yo
49|Me *gusta* la música.|私は音楽が*好きです*。|él / ella
50|*Uso* el teléfono todo el día.|一日中電話を*使います*。|yo
510|*Desayuno* a las ocho.|8時に*朝食をとります*。|yo
511|*Cenamos* en casa.|私たちは家で*夕食をとります*。|nosotros
512|Mi padre *cocina* los domingos.|日曜は父が*料理します*。|él / ella
513|*Preparo* la cena.|夕食を*作ります*。|yo
514|*Me levanto* a las seis.|6時に*起きます*。|yo
515|*Me despierto* temprano.|早く*目が覚めます*。|yo
516|*Me acuesto* a las once.|11時に*寝ます*。|yo
517|*Me ducho* por la noche.|夜に*シャワーを浴びます*。|yo
518|*Me lavo* las manos.|手を*洗います*。|yo
519|*Me visto* rápido.|急いで*服を着ます*。|yo
520|*Me llamo* Kenji.|ケンジ*といいます*。|yo
521|*Nos sentamos* aquí.|私たちはここに*座ります*。|nosotros
522|*Me siento* bien.|*気分がいいです*。|yo
523|*Camino* al trabajo.|*歩いて*仕事に行きます。|yo
524|*Corro* cinco kilómetros.|5キロ*走ります*。|yo
525|*Nado* en el mar.|海で*泳ぎます*。|yo
526|Mi novia *baila* salsa.|彼女はサルサを*踊ります*。|él / ella
527|*Cantan* muy bien.|彼らは*歌*がとても上手です。|ellos
528|Los niños *juegan* en la calle.|子どもたちが通りで*遊んでいます*。|ellos
529|*Toco* la guitarra.|ギターを*弾きます*。|yo
530|*Descanso* los domingos.|日曜は*休みます*。|yo
531|*Limpio* la casa los sábados.|毎週土曜に家を*掃除します*。|yo
532|*Lavo* los platos.|皿を*洗います*。|yo
533|*Llevo* una mochila.|リュックを*背負っています*。|yo
534|¿Me *trae* la cuenta, por favor?|お会計を*持ってきてもらえますか*？|usted
535|*Pongo* el libro en la mesa.|本をテーブルに*置きます*。|yo
536|*Tomo* un café por la mañana.|朝にコーヒーを*飲みます*。|yo
537|*Dejo* las llaves en la mesa.|鍵をテーブルに*置いておきます*。|yo
538|*Miro* el mapa.|地図を*見ます*。|yo
539|*Enseño* japonés.|日本語を*教えています*。|yo
540|El profesor *repite* la frase.|先生が文を*繰り返します*。|él / ella
541|*Practico* español todos los días.|毎日スペイン語を*練習します*。|yo
542|No *responde* a mis mensajes.|私のメッセージに*返事をくれません*。|él / ella
543|Siempre *olvido* su nombre.|いつもあの人の名前を*忘れます*。|yo
544|No *recuerdo* la palabra.|その単語が*思い出せません*。|yo
545|*Cambio* dinero en el banco.|銀行で*両替します*。|yo
546|*Alquilamos* un coche.|私たちは車を*借ります*。|nosotros
547|¿Cuánto *cuesta*?|*いくらですか*？|él / ella
548|Hoy *llueve* mucho.|今日はたくさん*雨が降っています*。|él / ella
549|En enero *nieva* aquí.|ここは1月に*雪が降ります*。|él / ella
613|¿Dónde *firmo*?|どこに*署名すればいい*ですか？|yo
614|*Meriendo* fruta por la tarde.|午後に果物を*おやつに食べます*。|yo
615|Mi hermana *esquía* los domingos.|姉は日曜日に*スキーをします*。|él / ella
`.trim().split("\n").map(l => l.split("|")).map(v => [v[0], v]));
const WORDS = `
ser|to be (identity, trait)|〜である（性質・身分）|Soy estudiante.|私は学生です。|||el ser 存在
estar|to be (state, location)|〜にいる、〜の状態だ|Estoy en casa.|私は家にいます。|||el estado 状態
tener|to have|持っている|Tengo dos hermanos.|兄弟が2人います。|||
hacer|to do, to make|する、作る|¿Qué haces hoy?|今日は何をするの？|||el hecho 事実
ir|to go|行く|Voy al mercado.|市場へ行きます。||venir|la ida 行き
venir|to come|来る|Mi amigo viene mañana.|友達が明日来ます。||ir|la venida 来ること
querer|to want|欲しい、〜したい|Quiero un café.|コーヒーが欲しいです。|desear||querido 親愛なる
poder|can, to be able to|〜できる|¿Puedes ayudarme?|手伝ってくれる？|||el poder 力 / posible 可能な
decir|to say, to tell|言う|¿Qué dices?|何て言ってるの？|||el dicho ことわざ
hablar|to speak|話す|Hablo un poco de español.|スペイン語を少し話します。|||el habla 話し方（女性名詞）
ver|to see, to watch|見る|Veo una película.|映画を見ます。|||la vista 眺め、視力
dar|to give|与える|Te doy mi número.|私の番号を教えるね。|||
saber|to know (a fact)|（事実を）知っている|No sé la respuesta.|答えを知りません。|||la sabiduría 知恵 / sabio 賢い
conocer|to know (a person, place)|（人・場所を）知っている|Conozco a tu hermana.|君のお姉さんを知っています。|||el conocimiento 知識 / conocido 有名な
comer|to eat|食べる|Comemos a las dos.|私たちは2時に食事をします。|||la comida 食べ物、食事
beber|to drink|飲む|Bebo mucha agua.|水をたくさん飲みます。|tomar||la bebida 飲み物
vivir|to live|住む、生きる|Vivo con mi familia.|家族と住んでいます。||morir|la vida 人生 / vivo 生きている
trabajar|to work|働く|Trabajo en un banco.|銀行で働いています。||descansar|el trabajo 仕事 / trabajador 働き者の
estudiar|to study|勉強する|Estudio por la mañana.|午前中に勉強します。|||el estudio 勉強 / el estudiante 学生
aprender|to learn|学ぶ|Aprendo español.|スペイン語を学んでいます。||enseñar|el aprendizaje 学習
entender|to understand|理解する|No entiendo la pregunta.|質問がわかりません。|comprender||el entendimiento 理解
leer|to read|読む|Leo un libro.|本を読みます。|||la lectura 読書 / el lector 読者
escribir|to write|書く|Escribo un mensaje.|メッセージを書きます。|||la escritura 文字、書くこと / el escritor 作家
escuchar|to listen to|聴く|Escucho música.|音楽を聴きます。|||
comprar|to buy|買う|Compro pan todos los días.|毎日パンを買います。||vender|la compra 買い物
vender|to sell|売る|Venden fruta en la calle.|通りで果物を売っています。||comprar|la venta 販売 / el vendedor 販売員
pagar|to pay|払う|¿Puedo pagar con tarjeta?|カードで払えますか？||cobrar|el pago 支払い
necesitar|to need|必要とする|Necesito ayuda.|助けが必要です。|||la necesidad 必要性 / necesario 必要な
buscar|to look for|探す|Busco un hotel.|ホテルを探しています。||encontrar|la búsqueda 捜索
encontrar|to find|見つける|No encuentro mis llaves.|鍵が見つかりません。|hallar|perder|el encuentro 出会い
perder|to lose|失う、負ける|Siempre pierdo el teléfono.|いつも電話をなくします。||encontrar|la pérdida 損失
abrir|to open|開ける|¿A qué hora abren?|何時に開きますか？||cerrar|abierto 開いている
cerrar|to close|閉める|Cierra la puerta, por favor.|ドアを閉めてください。||abrir|el cierre 閉鎖 / cerrado 閉まっている
empezar|to start|始める、始まる|La clase empieza a las nueve.|授業は9時に始まります。|comenzar|terminar|
terminar|to finish|終える、終わる|Termino el trabajo a las seis.|6時に仕事を終えます。|acabar|empezar|el término 期限、終わり
llegar|to arrive|着く|El autobús llega tarde.|バスは遅れて着きます。||salir|la llegada 到着
salir|to leave, to go out|出る、出かける|Salgo con mis amigos.|友達と出かけます。||entrar|la salida 出口
entrar|to enter|入る|Entramos en el restaurante.|レストランに入ります。||salir|la entrada 入口、入場券
volver|to return|戻る|Vuelvo a casa temprano.|早く家に帰ります。|regresar||la vuelta 帰り、おつり（西）
viajar|to travel|旅行する|Quiero viajar a México.|メキシコへ旅行したいです。|||el viaje 旅行 / el viajero 旅行者
dormir|to sleep|眠る|Duermo ocho horas.|8時間眠ります。||despertarse|el dormitorio 寝室
llamar|to call|呼ぶ、電話する|Te llamo mañana.|明日電話するね。|||la llamada 通話
preguntar|to ask (a question)|質問する|Pregunta al camarero.|ウェイターに聞いて。||responder|la pregunta 質問
pedir|to ask for, to order|頼む、注文する|Pido una cerveza.|ビールを注文します。|||el pedido 注文
ayudar|to help|助ける|Ayudo a mi madre.|母を手伝います。|||la ayuda 助け / el ayudante 助手
esperar|to wait, to hope|待つ、期待する|Espero el tren.|電車を待っています。|||la espera 待つこと / la esperanza 希望
pensar|to think|考える|Pienso en ti.|君のことを考えています。|||el pensamiento 考え
creer|to believe|信じる、〜と思う|Creo que sí.|そう思います。|||la creencia 信念 / increíble 信じられない
gustar|to be pleasing (to like)|気に入る（〜が好き）|Me gusta la música.|私は音楽が好きです。|||el gusto 好み、味
usar|to use|使う|Uso el teléfono todo el día.|一日中電話を使います。|utilizar||el uso 使用 / útil 役に立つ
la persona|person|人|Es una buena persona.|いい人です。|||personal 個人的な
el hombre|man|男性|El hombre lee el periódico.|男性が新聞を読んでいます。||la mujer|
la mujer|woman|女性|La mujer habla inglés.|その女性は英語を話します。||el hombre|
el amigo|friend (male)|友達（男性）|Mi amigo es mexicano.|私の友達はメキシコ人です。||el enemigo|la amiga 女友達 / la amistad 友情 / amistoso 友好的な
la familia|family|家族|Mi familia es grande.|私の家族は大家族です。|||familiar 家族の、なじみのある
el hijo|son|息子|Su hijo tiene tres años.|あの人の息子は3歳です。||la hija|los hijos 子どもたち
el hermano|brother|兄弟|Mi hermano vive en Japón.|兄は日本に住んでいます。||la hermana|los hermanos 兄弟姉妹
el nombre|name|名前|¿Cuál es tu nombre?|お名前は？|||nombrar 名付ける
la casa|house, home|家|La casa tiene tres cuartos.|その家には部屋が3つあります。|el hogar||casero 自家製の
el cuarto|room|部屋|Mi cuarto es pequeño.|私の部屋は小さいです。|la habitación||cuarto 4番目の、4分の1
la puerta|door|ドア|La puerta está abierta.|ドアが開いています。|||el portero 門番、ゴールキーパー
la calle|street|通り|La calle es muy larga.|その通りはとても長いです。|||callejero 通りの
la ciudad|city|都市|Me gusta esta ciudad.|この街が好きです。||el campo|el ciudadano 市民
el país|country|国|España es un país bonito.|スペインはきれいな国です。|||el paisaje 景色
el mundo|world|世界|Quiero ver el mundo.|世界を見たいです。|||mundial 世界的な
el lugar|place|場所|Es un lugar tranquilo.|静かな場所です。|el sitio||local 地元の
la escuela|school|学校|La escuela está cerca.|学校は近くにあります。|el colegio||escolar 学校の
el libro|book|本|Este libro es interesante.|この本は面白いです。|||la librería 書店
el dinero|money|お金|No tengo dinero.|お金がありません。|||
el precio|price|値段|El precio es muy alto.|値段がとても高いです。|||apreciar 高く評価する
la cuenta|bill, account|勘定、口座|La cuenta, por favor.|お会計をお願いします。|||contar 数える / el contador 会計士（中南米）
la tienda|store|店|La tienda cierra a las ocho.|店は8時に閉まります。|||el tendero 店主
el agua|water|水（女性名詞だが el）|El agua está fría.|水が冷たいです。|||acuático 水の
el pan|bread|パン|El pan está caliente.|パンが温かいです。|||la panadería パン屋
la carne|meat|肉|No como carne.|肉は食べません。|||la carnicería 肉屋
la fruta|fruit|果物|La fruta es barata aquí.|ここは果物が安いです。|||la frutería 果物屋
el desayuno|breakfast|朝食|El desayuno está listo.|朝食ができました。|||desayunar 朝食をとる
la cena|dinner|夕食|La cena es a las nueve.|夕食は9時です。|||cenar 夕食をとる
la mesa|table|テーブル|Una mesa para dos, por favor.|2人用の席をお願いします。|||el mesero ウェイター（メキシコ）
la silla|chair|椅子|La silla es cómoda.|その椅子は快適です。|||el sillón ひじ掛け椅子
el día|day|日、昼|Hoy es un buen día.|今日はいい日です。||la noche|diario 毎日の
la noche|night|夜|Salimos por la noche.|夜に出かけます。||el día|nocturno 夜の
la mañana|morning|朝、午前|Corro por la mañana.|朝に走ります。|||mañana 明日 / la madrugada 未明
la tarde|afternoon|午後、夕方|Trabajo por la tarde.|午後に働きます。|||tarde 遅く / tardar 時間がかかる
la semana|week|週|Voy al gimnasio cada semana.|毎週ジムに行きます。|||semanal 毎週の / el fin de semana 週末
el mes|month|月|El mes que viene viajo a España.|来月スペインへ旅行します。|||mensual 毎月の
el año|year|年|Tengo veinte años.|私は20歳です。|||anual 毎年の / el cumpleaños 誕生日
la hora|hour, time (of day)|時間、時刻|¿Qué hora es?|何時ですか？|||el horario 時間割、営業時間
el tiempo|time, weather|時間、天気|No tengo tiempo.|時間がありません。|||temporal 一時的な
la cosa|thing|物、こと|Tengo muchas cosas que hacer.|やることがたくさんあります。|||
el problema|problem|問題（男性名詞）|No hay problema.|問題ありません。||la solución|problemático 問題のある
la palabra|word|単語、言葉|No conozco esta palabra.|この単語を知りません。|||
la mano|hand|手（女性名詞）|Dame la mano.|手を出して。|||manual 手の、手動の
la cabeza|head|頭|Me duele la cabeza.|頭が痛いです。|||
el coche|car|車|El coche es nuevo.|その車は新しいです。|el carro（中南米）||
el autobús|bus|バス|Tomo el autobús a las siete.|7時にバスに乗ります。|el camión（メキシコ）||
el boleto|ticket (Latin America)|切符、チケット（中南米）|Necesito un boleto para Oaxaca.|オアハカ行きの切符が必要です。|el billete（スペイン）||la boletería 切符売り場
el aeropuerto|airport|空港|El aeropuerto está lejos.|空港は遠いです。|||aéreo 航空の
el baño|bathroom|トイレ、浴室|¿Dónde está el baño?|トイレはどこですか？|||bañarse 入浴する
la playa|beach|ビーチ|Vamos a la playa.|ビーチに行こう。|||
bueno|good|良い|Es un buen restaurante.|いいレストランです。（男性名詞の前で buen）||malo|la bondad 善良さ / bien よく
malo|bad|悪い|Es una mala idea.|それは悪い考えです。||bueno|la maldad 悪意 / mal 悪く
grande|big|大きい|Es una ciudad grande.|大きな街です。||pequeño|la grandeza 偉大さ
pequeño|small|小さい|Vivo en un pueblo pequeño.|小さな町に住んでいます。|chico|grande|
nuevo|new|新しい|Tengo un trabajo nuevo.|新しい仕事があります。||viejo|la novedad 目新しさ
viejo|old|古い、年老いた|Mi coche es viejo.|私の車は古いです。|antiguo|nuevo|la vejez 老い
joven|young|若い|Mi jefe es joven.|上司は若いです。||viejo|la juventud 若さ
bonito|pretty|きれいな、かわいい|¡Qué bonito!|なんてきれい！|lindo|feo|
feo|ugly|醜い|El edificio es feo.|その建物は見た目が悪いです。||bonito|la fealdad 醜さ
alto|tall, high|高い|Mi hermano es alto.|兄は背が高いです。||bajo|la altura 高さ
bajo|short, low|低い|La mesa es baja.|テーブルが低いです。||alto|bajar 下がる、降りる
largo|long|長い（large ではない）|El viaje es largo.|旅は長いです。||corto|
corto|short (length)|短い|La película es corta.|その映画は短いです。||largo|cortar 切る
caro|expensive|（値段が）高い|Es demasiado caro.|高すぎます。|costoso|barato|
barato|cheap|安い|Busco algo más barato.|もっと安いものを探しています。|económico|caro|
fácil|easy|簡単な|El examen es fácil.|試験は簡単です。|sencillo|difícil|la facilidad 容易さ / fácilmente 簡単に
difícil|difficult|難しい|No es difícil.|難しくないです。|complicado|fácil|la dificultad 難しさ
feliz|happy|幸せな|Estoy muy feliz.|とても幸せです。|contento|triste|la felicidad 幸せ
triste|sad|悲しい|¿Por qué estás triste?|どうして悲しいの？||feliz|la tristeza 悲しみ
cansado|tired|疲れた|Estoy cansado.|疲れました。（女性は cansada）|||el cansancio 疲れ / cansar 疲れさせる
caliente|hot (to the touch)|熱い|El café está caliente.|コーヒーが熱いです。||frío|el calor 暑さ / calentar 温める
frío|cold|冷たい、寒い|La cerveza está fría.|ビールが冷えています。||caliente|el frío 寒さ / enfriar 冷やす
rico|rich, delicious|裕福な、おいしい|La comida está muy rica.|料理がとてもおいしいです。|delicioso|pobre|la riqueza 富
pobre|poor|貧しい、かわいそうな|El pobre gato tiene hambre.|かわいそうに、その猫はお腹が空いています。||rico|la pobreza 貧困
limpio|clean|清潔な|El baño está limpio.|トイレは清潔です。||sucio|la limpieza 掃除 / limpiar 掃除する
sucio|dirty|汚れた|Mis zapatos están sucios.|靴が汚れています。||limpio|la suciedad 汚れ / ensuciar 汚す
importante|important|重要な|La familia es importante.|家族は大切です。|||la importancia 重要性 / importar 重要である
mismo|same|同じ|Vivimos en la misma calle.|同じ通りに住んでいます。||diferente|
ocupado|busy|忙しい、使用中の|Hoy estoy ocupado.|今日は忙しいです。||libre|la ocupación 職業 / ocupar 占める
libre|free (available)|空いている、自由な|¿Está libre esta silla?|この椅子は空いていますか？||ocupado|la libertad 自由
muy|very|とても|Hablas muy bien.|とても上手に話すね。|||
mucho|a lot, much|たくさん|Me gusta mucho.|とても好きです。||poco|
siempre|always|いつも|Siempre como aquí.|いつもここで食べます。||nunca|
nunca|never|決して〜ない|Nunca bebo alcohol.|お酒は決して飲みません。|jamás|siempre|
también|also, too|〜も|Yo también voy.|私も行きます。||tampoco|
ahora|now|今|Ahora no puedo.|今は無理です。||después|
hoy|today|今日|Hoy es lunes.|今日は月曜日です。|||
ayer|yesterday|昨日|Ayer fue domingo.|昨日は日曜日でした。|||
después|after, later|後で|Después vamos al cine.|その後、映画館に行きます。|luego|antes|
antes|before|前に|Llámame antes.|その前に電話して。||después|anterior 前の
aquí|here|ここ|Aquí está mi pasaporte.|ここに私のパスポートがあります。|acá||
allí|there|あそこ|El banco está allí.|銀行はあそこです。|allá||
cerca|near|近くに|El hotel está cerca de la playa.|ホテルはビーチの近くです。||lejos|cercano 近い
lejos|far|遠くに|Mi casa está lejos.|私の家は遠いです。||cerca|lejano 遠い
más|more|もっと|Más despacio, por favor.|もっとゆっくりお願いします。||menos|
menos|less|より少なく|Este cuesta menos.|こちらのほうが安いです。||más|
pero|but|しかし|Es caro, pero me gusta.|高いけど、気に入っています。|||
porque|because|なぜなら|No salgo porque llueve.|雨が降っているので出かけません。|||por qué なぜ
con|with|〜と一緒に|Voy con mi novia.|彼女と行きます。||sin|conmigo 私と一緒に
sin|without|〜なしで|Un café sin azúcar.|砂糖なしのコーヒーを。||con|
cero|zero|0|Mi número termina en cero.|私の番号は0で終わります。|||
uno|one|1（男性名詞の前で un、女性名詞の前で una）|Solo quiero uno.|1つだけ欲しいです。|||único 唯一の
dos|two|2|Tengo dos gatos.|猫を2匹飼っています。|||
tres|three|3|Somos tres.|私たちは3人です。|||
cuatro|four|4|La mesa tiene cuatro sillas.|そのテーブルには椅子が4脚あります。|||cuarto 4番目の
cinco|five|5|Son las cinco.|5時です。|||quinto 5番目の
seis|six|6|Trabajo seis días a la semana.|週に6日働きます。|||sexto 6番目の
siete|seven|7|Me levanto a las siete.|7時に起きます。|||séptimo 7番目の
ocho|eight|8|La película empieza a las ocho.|映画は8時に始まります。|||octavo 8番目の
nueve|nine|9|Mi hija tiene nueve años.|娘は9歳です。|||noveno 9番目の
diez|ten|10|Cuesta diez dólares.|10ドルです。|||décimo 10番目の
once|eleven|11|Son las once de la noche.|夜の11時です。|||
doce|twelve|12|El año tiene doce meses.|1年は12か月です。|||la docena ダース
trece|thirteen|13|Hay trece estudiantes en la clase.|クラスに学生が13人います。|||
catorce|fourteen|14|Mi primo tiene catorce años.|いとこは14歳です。|||
quince|fifteen|15|El tren sale en quince minutos.|電車は15分後に出ます。|||la quincena 半月、2週間
dieciséis|sixteen|16|Hoy es dieciséis de septiembre.|今日は9月16日です。|||
diecisiete|seventeen|17|Vivo en el número diecisiete.|17番地に住んでいます。|||
dieciocho|eighteen|18|Mi hermana tiene dieciocho años.|妹は18歳です。|||
diecinueve|nineteen|19|El autobús diecinueve va al centro.|19番のバスは中心街へ行きます。|||
veinte|twenty|20|Son veinte pesos.|20ペソです。|||
treinta|thirty|30|Junio tiene treinta días.|6月は30日あります。|||
cuarenta|forty|40|Mi madre tiene cuarenta años.|母は40歳です。|||
cincuenta|fifty|50|La camisa cuesta cincuenta euros.|そのシャツは50ユーロです。|||
sesenta|sixty|60|Una hora tiene sesenta minutos.|1時間は60分です。|||
setenta|seventy|70|Mi abuelo tiene setenta años.|祖父は70歳です。|||
ochenta|eighty|80|El hotel tiene ochenta habitaciones.|そのホテルには部屋が80あります。|||
noventa|ninety|90|El libro tiene noventa páginas.|その本は90ページあります。|||
cien|one hundred|100（101以上は ciento）|Cuesta cien pesos.|100ペソです。|||el centavo センターボ（100分の1）
doscientos|two hundred|200（女性形 doscientas）|Son doscientos pesos.|200ペソです。|||
quinientos|five hundred|500（女性形 quinientas）|Tengo quinientos pesos.|500ペソ持っています。|||
mil|one thousand|1000|El teléfono cuesta mil dólares.|その電話は1000ドルです。|||el millar 千
el millón|million|100万（名詞の前では millón de）|La ciudad tiene un millón de habitantes.|その街の人口は100万人です。|||el millonario 億万長者
primero|first|1番目の（男性単数名詞の前で primer）|Hoy es mi primer día.|今日が初日です。||último|primeramente まず
segundo|second|2番目の|Es mi segundo día en México.|メキシコに来て2日目です。|||el segundo 秒
tercero|third|3番目の（男性単数名詞の前で tercer）|Es la tercera calle a la derecha.|右側の3本目の通りです。|||
último|last|最後の|Es el último autobús.|それが最終バスです。||primero|
medio|half|半分の|Quiero medio kilo de tomates.|トマトを500グラムください。|||la mitad 半分 / el medio 真ん中
doble|double|2倍の、ダブルの|Quiero una habitación doble.|2人部屋をお願いします。|||doblar 曲がる、2倍にする
el número|number|番号、数|¿Cuál es tu número de teléfono?|電話番号は何番ですか？|||numeroso 多数の
el lunes|Monday|月曜日|El lunes tengo clase.|月曜日に授業があります。|||
el martes|Tuesday|火曜日|El martes trabajo en casa.|火曜日は家で働きます。|||
el miércoles|Wednesday|水曜日|El miércoles voy al dentista.|水曜日に歯医者へ行きます。|||
el jueves|Thursday|木曜日|El jueves es mi cumpleaños.|木曜日は私の誕生日です。|||
el viernes|Friday|金曜日|El viernes salgo con mis amigos.|金曜日は友達と出かけます。|||
el sábado|Saturday|土曜日|El sábado hay una fiesta.|土曜日にパーティーがあります。|||
el domingo|Sunday|日曜日|El domingo descanso.|日曜日は休みます。|||
enero|January|1月|En enero hace frío.|1月は寒いです。|||
febrero|February|2月|Febrero es un mes corto.|2月は短い月です。|||
marzo|March|3月|Viajo a España en marzo.|3月にスペインへ旅行します。|||
abril|April|4月|Las clases empiezan en abril.|授業は4月に始まります。|||
mayo|May|5月|Mi cumpleaños es en mayo.|私の誕生日は5月です。|||
junio|June|6月|En junio termina la escuela.|6月に学校が終わります。|||
julio|July|7月|En julio vamos a la playa.|7月に私たちは海へ行きます。|||
agosto|August|8月|En agosto hace mucho calor.|8月はとても暑いです。|||
septiembre|September|9月|Empiezo a trabajar en septiembre.|9月に働き始めます。|||
octubre|October|10月|En octubre llueve mucho aquí.|ここは10月に雨がたくさん降ります。|||
noviembre|November|11月|El Día de Muertos es en noviembre.|死者の日は11月です。|||
diciembre|December|12月|En diciembre visito a mi familia.|12月に家族を訪ねます。|||
la primavera|spring|春|En primavera hay muchas flores.|春には花がたくさん咲きます。|||primaveral 春の
el verano|summer|夏|En verano nado en el mar.|夏は海で泳ぎます。||el invierno|veraniego 夏の
el otoño|autumn, fall|秋|Me gusta el otoño.|秋が好きです。|||otoñal 秋の
el invierno|winter|冬|En invierno nieva en la montaña.|冬は山に雪が降ります。||el verano|invernal 冬の
mañana|tomorrow|明日|Mañana es viernes.|明日は金曜日です。||ayer|la mañana 朝
el fin de semana|weekend|週末|¿Qué haces el fin de semana?|週末は何をするの？|||
el minuto|minute|分|Espera un minuto.|ちょっと待って。|||
la fecha|date|日付|¿Cuál es la fecha de hoy?|今日の日付は？|||
el cumpleaños|birthday|誕生日（単複同形）|¡Feliz cumpleaños!|誕生日おめでとう！|||cumplir （年齢に）達する
las vacaciones|vacation, holidays|休暇（ふつう複数形）|Estoy de vacaciones.|休暇中です。|||
temprano|early|早く|Me levanto temprano.|早く起きます。||tarde|
tarde|late|遅く|Siempre llegas tarde.|君はいつも遅刻するね。||temprano|la tarde 午後 / tardar 時間がかかる
el mediodía|noon|正午|Comemos al mediodía.|正午に昼食をとります。||la medianoche|
la medianoche|midnight|真夜中、午前0時|El bar cierra a medianoche.|そのバーは午前0時に閉まります。||el mediodía|
el momento|moment|瞬間、ちょっとの間|Un momento, por favor.|少々お待ちください。|||
anoche|last night|昨夜|Anoche dormí bien.|昨夜はよく眠れました。|||la noche 夜
el padre|father|父|Mi padre trabaja en una fábrica.|父は工場で働いています。|el papá|la madre|los padres 両親
la madre|mother|母|Mi madre cocina muy bien.|母は料理がとても上手です。|la mamá|el padre|materno 母の、母方の
los padres|parents|両親|Mis padres viven en Osaka.|両親は大阪に住んでいます。|||
la hermana|sister|姉妹|Mi hermana estudia medicina.|姉は医学を勉強しています。||el hermano|
la hija|daughter|娘|Tienen una hija pequeña.|彼らには小さい娘がいます。||el hijo|
el abuelo|grandfather|祖父|Mi abuelo lee el periódico.|祖父は新聞を読みます。||la abuela|los abuelos 祖父母
la abuela|grandmother|祖母|Mi abuela hace tortillas.|祖母はトルティーヤを作ります。||el abuelo|
el nieto|grandson|孫（男）|Su nieto tiene un año.|あの人のお孫さんは1歳です。||la nieta|los nietos 孫たち
el tío|uncle|おじ|Mi tío tiene un restaurante.|おじはレストランをやっています。||la tía|los tíos おじ夫婦
la tía|aunt|おば|Mi tía vive en Madrid.|おばはマドリードに住んでいます。||el tío|
el primo|cousin (male)|いとこ（男性）|Juego al fútbol con mi primo.|いとことサッカーをします。||la prima|
el sobrino|nephew|おい|Mi sobrino va a la escuela.|おいは学校に通っています。||la sobrina|
el esposo|husband|夫|Mi esposo es ingeniero.|夫はエンジニアです。|el marido|la esposa|
la esposa|wife|妻|Mi esposa habla tres idiomas.|妻は3か国語を話します。|la mujer|el esposo|
el novio|boyfriend|彼氏、新郎|Su novio es de Perú.|彼女の彼氏はペルー出身です。||la novia|
la novia|girlfriend|彼女、新婦|Mi novia es mexicana.|私の彼女はメキシコ人です。||el novio|
la pareja|couple, partner|カップル、パートナー|Son una pareja joven.|若いカップルです。|||el par ペア、一組
el compañero|classmate, colleague (male)|同級生、同僚（男性）|Es un compañero de trabajo.|彼は職場の同僚です。||la compañera|la compañía 会社、同伴
el vecino|neighbor (male)|隣人（男性）|Mi vecino tiene un perro grande.|隣の人は大きな犬を飼っています。||la vecina|el vecindario 近所
el niño|boy, child|男の子、子ども|El niño juega en el parque.|男の子が公園で遊んでいます。||la niña|la niñez 子ども時代
la niña|girl (child)|女の子|La niña come una manzana.|女の子がりんごを食べています。||el niño|
el chico|boy, young man|若い男の子|Ese chico es mi amigo.|あの男の子は私の友達です。|el muchacho|la chica|
la chica|girl, young woman|若い女の子|La chica del vestido rojo es Ana.|赤い服の女の子がアナです。|la muchacha|el chico|
el señor|gentleman, Mr.|男の人、〜さん|El señor García no está.|ガルシアさんは不在です。||la señora|la señorita お嬢さん
la señora|lady, Mrs.|女の人、〜さん|Buenos días, señora.|おはようございます、奥さん。||el señor|
el bebé|baby|赤ちゃん|El bebé duerme mucho.|赤ちゃんはよく眠ります。|||
la gente|people|人々（単数扱い）|Hay mucha gente en la calle.|通りに人がたくさんいます。|||
el jefe|boss (male)|上司（男性）|Mi jefe es muy amable.|上司はとても親切です。||la jefa|
el apellido|last name|名字|¿Cómo se escribe tu apellido?|名字はどう書きますか？|||
la edad|age|年齢|Tenemos la misma edad.|私たちは同い年です。|||
el cuerpo|body|体|El cuerpo necesita agua.|体には水が必要です。|||corporal 体の
el pelo|hair|髪|Mi hermana tiene el pelo largo.|姉は髪が長いです。|el cabello||la peluquería 美容院
el ojo|eye|目|Tiene los ojos negros.|目が黒いです。|||
la nariz|nose|鼻|Tengo la nariz fría.|鼻が冷たいです。|||
la boca|mouth|口|Abre la boca, por favor.|口を開けてください。|||
la oreja|ear|耳|El perro tiene las orejas grandes.|その犬は耳が大きいです。|||el oído 聴覚、内耳
la cara|face|顔|Me lavo la cara.|顔を洗います。|||
el diente|tooth|歯|Me lavo los dientes.|歯を磨きます。|||el dentista 歯科医
el brazo|arm|腕|Me duele el brazo.|腕が痛いです。|||el abrazo 抱擁
la pierna|leg|脚|Me duelen las piernas.|両脚が痛いです。|||
el pie|foot|足|Voy a pie.|歩いて行きます。|||
la espalda|back|背中|Me duele la espalda.|背中が痛いです。|||
el estómago|stomach|胃、お腹|Me duele el estómago.|お腹が痛いです。|||
el corazón|heart|心臓、心|Tiene buen corazón.|心の優しい人です。|||
el dedo|finger, toe|指|Tenemos diez dedos en las manos.|手の指は10本あります。|||
el médico|doctor (male)|医者（男性）|Necesito un médico.|医者が必要です。|el doctor|la médica|la medicina 医学、薬
el enfermero|nurse (male)|看護師（男性）|El enfermero trabaja de noche.|その看護師は夜勤です。||la enfermera|enfermo 病気の
la farmacia|pharmacy|薬局|¿Hay una farmacia cerca?|近くに薬局はありますか？|||el farmacéutico 薬剤師
el hospital|hospital|病院|El hospital está en el centro.|病院は中心街にあります。|||
el dolor|pain|痛み|Tengo dolor de cabeza.|頭痛がします。|||doler 痛む / doloroso 痛い
la fiebre|fever|熱|El niño tiene fiebre.|その子は熱があります。|||
la medicina|medicine|薬、医学|Tomo la medicina con agua.|薬を水で飲みます。|el medicamento||el médico 医者
la salud|health|健康|Correr es bueno para la salud.|走ることは健康に良いです。|||saludable 健康的な
el jabón|soap|石けん|Necesito jabón y agua.|石けんと水が必要です。|||
las gafas|glasses|眼鏡（複数形）|No veo bien sin mis gafas.|眼鏡がないとよく見えません。|los lentes（中南米）||
enfermo|sick|病気の|Hoy estoy enfermo.|今日は体調が悪いです。||sano|la enfermedad 病気
la sed|thirst|のどの渇き|Tengo sed.|のどが渇きました。|||sediento のどが渇いた
el hambre|hunger|空腹（女性名詞だが el）|Tengo mucha hambre.|とてもお腹が空いています。|||hambriento 空腹の
el sueño|sleepiness, dream|眠気、夢|Tengo sueño.|眠いです。|||soñar 夢を見る
la barba|beard|あごひげ|Mi padre tiene barba.|父はあごひげを生やしています。|||el barbero 理髪師
la comida|food, meal|食べ物、食事|La comida mexicana es famosa.|メキシコ料理は有名です。|||comer 食べる
la leche|milk|牛乳|Tomo café con leche.|ミルク入りのコーヒーを飲みます。|||lácteo 乳製品の
el café|coffee, café|コーヒー、カフェ|El café de aquí es muy bueno.|ここのコーヒーはとてもおいしいです。|||la cafetería 喫茶店
el té|tea|お茶、紅茶|¿Quieres té o café?|お茶とコーヒー、どちらがいい？|||la tetera ティーポット
la cerveza|beer|ビール|Una cerveza fría, por favor.|冷たいビールを1つください。|||la cervecería ビアホール
el vino|wine|ワイン|El vino tinto es de España.|その赤ワインはスペイン産です。|||la vinatería 酒屋
el jugo|juice (Latin America)|ジュース（中南米）|Tomo jugo de naranja.|オレンジジュースを飲みます。|el zumo（スペイン）||jugoso 汁気の多い
el refresco|soft drink|清涼飲料|Un refresco sin hielo, por favor.|氷なしのソフトドリンクをください。|||refrescante さわやかな
el hielo|ice|氷|El agua no tiene hielo.|その水には氷が入っていません。|||helado 凍った
el azúcar|sugar|砂糖|Tomo el café sin azúcar.|コーヒーは砂糖なしで飲みます。|||
la sal|salt|塩|La sopa necesita sal.|スープに塩が足りません。|||salado 塩辛い
el aceite|oil|油|Cocino con aceite de oliva.|オリーブオイルで料理します。|||
el arroz|rice|米、ご飯|En Japón comemos mucho arroz.|日本では米をたくさん食べます。|||
el pollo|chicken|鶏肉|Quiero tacos de pollo.|鶏肉のタコスをください。|||
el pescado|fish (as food)|魚（料理の）|El pescado está fresco.|その魚は新鮮です。|||el pez （生きた）魚 / la pesca 漁
el huevo|egg|卵|Desayuno huevos con jamón.|朝食にハムエッグを食べます。|||
el queso|cheese|チーズ|Me gusta el queso.|チーズが好きです。|||la quesadilla ケサディーヤ
el jamón|ham|ハム|Un sándwich de jamón y queso.|ハムとチーズのサンドイッチを1つ。|||
la verdura|vegetable|野菜|Como verduras todos los días.|毎日野菜を食べます。|||verde 緑の
la ensalada|salad|サラダ|La ensalada lleva tomate.|そのサラダにはトマトが入っています。|||
la sopa|soup|スープ|La sopa está muy caliente.|スープがとても熱いです。|||
la papa|potato (Latin America)|じゃがいも（中南米）|Quiero carne con papas.|肉とじゃがいもをください。|la patata（スペイン）||las papas fritas フライドポテト
el tomate|tomato|トマト|Los tomates están maduros.|トマトが熟しています。|||
la cebolla|onion|玉ねぎ|Tacos sin cebolla, por favor.|玉ねぎ抜きのタコスをください。|||
el ajo|garlic|にんにく|La salsa tiene mucho ajo.|そのソースにはにんにくがたくさん入っています。|||
el frijol|bean (Mexico)|豆（メキシコ）|Como arroz con frijoles.|ご飯と豆を食べます。|la judía（スペイン）||
el maíz|corn|とうもろこし|La tortilla es de maíz.|そのトルティーヤはとうもろこし製です。|||
el chile|chili pepper|唐辛子|Este chile pica mucho.|この唐辛子はとても辛いです。|||
el limón|lemon, lime|レモン（メキシコではライム）|Pongo limón en los tacos.|タコスにライムをかけます。|||la limonada レモネード
la naranja|orange (fruit)|オレンジ|La naranja está muy dulce.|そのオレンジはとても甘いです。|||anaranjado オレンジ色の
la manzana|apple|りんご|Como una manzana al día.|1日1個りんごを食べます。|||
el plátano|banana|バナナ|Compro plátanos en el mercado.|市場でバナナを買います。|la banana||
la uva|grape|ぶどう|El vino se hace con uvas.|ワインはぶどうで作られます。|||
la fresa|strawberry|いちご|Quiero un helado de fresa.|いちごのアイスをください。|||
el pastel|cake|ケーキ|Mi hermana hace un pastel.|姉がケーキを作っています。|la tarta（スペイン）||la pastelería ケーキ屋
el helado|ice cream|アイスクリーム|En verano como helado.|夏はアイスを食べます。|||la heladería アイス屋
el chocolate|chocolate|チョコレート|El chocolate caliente es delicioso.|ホットチョコレートはとてもおいしいです。|||
la galleta|cookie, cracker|クッキー|Las galletas están en la mesa.|クッキーはテーブルの上にあります。|||
el postre|dessert|デザート|¿Qué hay de postre?|デザートは何がありますか？|||
el sándwich|sandwich|サンドイッチ|Como un sándwich en la oficina.|オフィスでサンドイッチを食べます。|||
la hamburguesa|hamburger|ハンバーガー|Una hamburguesa con queso, por favor.|チーズバーガーを1つください。|||
la tortilla|tortilla (Spain: omelette)|トルティーヤ（スペインでは卵焼き）|Las tortillas están calientes.|トルティーヤが温かいです。|||
el almuerzo|lunch|昼食|El almuerzo es a la una.|昼食は1時です。|||almorzar 昼食をとる
el restaurante|restaurant|レストラン|Conozco un buen restaurante.|いいレストランを知っています。|||
el menú|menu|メニュー、定食|El menú, por favor.|メニューをお願いします。|la carta||
el plato|plate, dish|皿、料理|Es un plato típico de México.|メキシコの代表的な料理です。|||
el vaso|glass|コップ|Quiero un vaso de agua.|水を1杯ください。|||
la cuchara|spoon|スプーン|Necesito una cuchara para la sopa.|スープ用のスプーンが必要です。|||la cucharada 大さじ1杯
el tenedor|fork|フォーク|No hay tenedor en la mesa.|テーブルにフォークがありません。|||
el cuchillo|knife|ナイフ|El cuchillo corta bien.|そのナイフはよく切れます。|||
el apartamento|apartment|アパート、マンション|Busco un apartamento en el centro.|中心街でアパートを探しています。|el departamento（メキシコ）||
la cocina|kitchen|台所、料理|Mi madre está en la cocina.|母は台所にいます。|||cocinar 料理する / el cocinero 料理人
la sala|living room|居間、ホール|La familia está en la sala.|家族は居間にいます。|el salón（スペイン）||
el dormitorio|bedroom|寝室|El dormitorio es tranquilo.|寝室は静かです。|la recámara（メキシコ）||dormir 眠る
el jardín|garden|庭|Hay flores en el jardín.|庭に花があります。|||el jardinero 庭師
la ventana|window|窓|Abre la ventana, por favor.|窓を開けてください。|||la ventanilla （乗り物・窓口の）窓
el piso|floor|床、階（スペインではマンションの意味も）|El piso está limpio.|床はきれいです。|||
la pared|wall|壁|La pared es blanca.|壁は白いです。|||
la escalera|stairs|階段|Subo por la escalera.|階段で上がります。|||
el ascensor|elevator|エレベーター|El ascensor no funciona.|エレベーターが動きません。|el elevador（メキシコ）||ascender 上がる
la cama|bed|ベッド|La cama es muy cómoda.|ベッドはとても快適です。|||
el sofá|sofa|ソファ|El gato duerme en el sofá.|猫がソファで眠っています。|||
el armario|closet, wardrobe|クローゼット、洋服だんす|La ropa está en el armario.|服はクローゼットにあります。|el clóset（中南米）||
la lámpara|lamp|ランプ、照明|La lámpara está en la mesa.|ランプはテーブルの上にあります。|||
la ducha|shower|シャワー|La ducha no tiene agua caliente.|シャワーのお湯が出ません。|la regadera（メキシコ）||ducharse シャワーを浴びる
el espejo|mirror|鏡|Me miro en el espejo.|鏡で自分を見ます。|||
el refrigerador|refrigerator|冷蔵庫|La leche está en el refrigerador.|牛乳は冷蔵庫にあります。|la nevera（スペインなど）||
la llave|key|鍵|¿Dónde está la llave?|鍵はどこですか？|||el llavero キーホルダー
el teléfono|telephone|電話|Hablo por teléfono con mi madre.|母と電話で話します。|||telefónico 電話の
el celular|cell phone (Latin America)|携帯電話（中南米）|Mi celular no tiene batería.|携帯の電池がありません。|el móvil（スペイン）||
la computadora|computer (Latin America)|コンピューター（中南米）|Trabajo con la computadora.|コンピューターで仕事をします。|el ordenador（スペイン）||
la televisión|television|テレビ|Veo la televisión por la noche.|夜にテレビを見ます。|||el televisor テレビ受像機
la radio|radio|ラジオ（女性名詞）|Escucho la radio en el coche.|車でラジオを聴きます。|||
el reloj|watch, clock|時計|Mi reloj es japonés.|私の時計は日本製です。|||la relojería 時計店
la cámara|camera|カメラ|La cámara es nueva.|そのカメラは新しいです。|||
la foto|photo|写真（女性名詞）|¿Puedes tomar una foto?|写真を撮ってくれる？|la fotografía||el fotógrafo 写真家
la bolsa|bag|袋、バッグ|¿Quiere una bolsa?|袋はご利用ですか？|||el bolsillo ポケット / el bolso ハンドバッグ（スペイン）
la mochila|backpack|リュックサック|Mi mochila es negra.|私のリュックは黒いです。|||
la maleta|suitcase|スーツケース|Mi maleta es muy grande.|私のスーツケースはとても大きいです。|||
la cartera|wallet|財布|No encuentro mi cartera.|財布が見つかりません。|la billetera（中南米）||
el paraguas|umbrella|傘（単複同形）|Llueve y no tengo paraguas.|雨なのに傘がありません。|||
el regalo|gift|贈り物|Es un regalo para mi novia.|彼女への贈り物です。|||regalar 贈る
el juguete|toy|おもちゃ|El niño quiere un juguete.|その子はおもちゃを欲しがっています。|||jugar 遊ぶ
el garaje|garage|ガレージ|El coche está en el garaje.|車はガレージにあります。|||
la caja|box|箱、レジ|Hay libros en la caja.|箱の中に本があります。|||el cajero レジ係、ATM
la ropa|clothes|服（単数形）|Compro ropa nueva.|新しい服を買います。|||
la camisa|shirt|シャツ|Llevo una camisa blanca.|白いシャツを着ています。|||
la camiseta|T-shirt|Tシャツ|Esta camiseta es barata.|このTシャツは安いです。|la playera（メキシコ）||
los pantalones|pants, trousers|ズボン（複数形が多い）|Los pantalones son largos.|そのズボンは長いです。|||
la falda|skirt|スカート|La falda roja es bonita.|その赤いスカートはかわいいです。|||
el vestido|dress|ワンピース、ドレス|Ana lleva un vestido azul.|アナは青いワンピースを着ています。|||vestirse 服を着る
el zapato|shoe|靴|Estos zapatos son cómodos.|この靴は履きやすいです。|||la zapatería 靴屋
el abrigo|coat|コート|Llevo un abrigo en invierno.|冬はコートを着ます。|||abrigarse 着込む
el suéter|sweater (Latin America)|セーター（中南米）|El suéter es de lana.|そのセーターはウールです。|el jersey（スペイン）||
el sombrero|hat|帽子（つばのある）|Mi abuelo lleva sombrero.|祖父は帽子をかぶっています。|||
el calcetín|sock|靴下|Necesito calcetines nuevos.|新しい靴下が必要です。|||
la talla|size (clothes)|（服の）サイズ|¿Qué talla usa?|サイズはいくつですか？|||
rojo|red|赤い|El coche rojo es de mi tío.|その赤い車はおじのものです。|||
azul|blue|青い|El cielo está azul.|空が青いです。|||
verde|green|緑の|Me gusta la salsa verde.|緑のサルサが好きです。|||la verdura 野菜
amarillo|yellow|黄色い|El taxi es amarillo.|そのタクシーは黄色です。|||
negro|black|黒い|Tengo un gato negro.|黒猫を飼っています。||blanco|
blanco|white|白い|La casa blanca es bonita.|その白い家はきれいです。||negro|
gris|gray|灰色の|El cielo está gris.|空が灰色です。|||
marrón|brown|茶色の|Tiene los ojos marrones.|目が茶色です。|café（メキシコ）||
rosa|pink|ピンクの|La camisa rosa es bonita.|そのピンクのシャツはかわいいです。|rosado||la rosa バラ
anaranjado|orange (color)|オレンジ色の|El sol está anaranjado.|太陽がオレンジ色です。|naranja||la naranja オレンジ
morado|purple|紫の|La flor es morada.|その花は紫色です。|||
el color|color|色|¿Cuál es tu color favorito?|好きな色は何？|||colorido 色鮮やかな
el centro|center, downtown|中心、中心街|El hotel está en el centro.|ホテルは中心街にあります。|||central 中心の
la plaza|square|広場|La plaza está llena de gente.|広場は人でいっぱいです。|||
el parque|park|公園|Corro en el parque.|公園で走ります。|||
el mercado|market|市場|El mercado abre a las seis.|市場は6時に開きます。|||
el supermercado|supermarket|スーパーマーケット|Voy al supermercado los sábados.|毎週土曜にスーパーへ行きます。|||
el banco|bank|銀行、ベンチ|El banco cierra a las cuatro.|銀行は4時に閉まります。|||bancario 銀行の
el correo|mail, post office|郵便、郵便局|Envío la carta por correo.|手紙を郵便で送ります。|||
el hotel|hotel|ホテル|El hotel es barato y limpio.|そのホテルは安くて清潔です。|||
la habitación|room (hotel)|（ホテルの）部屋|La habitación tiene dos camas.|その部屋にはベッドが2つあります。|el cuarto||
el museo|museum|博物館、美術館|El museo está cerrado los lunes.|その博物館は月曜が休館です。|||
la iglesia|church|教会|La iglesia es muy antigua.|その教会はとても古いです。|||
el cine|movie theater|映画館|Vamos al cine esta noche.|今夜映画館に行こう。|||
el teatro|theater|劇場、演劇|El teatro está en la plaza.|劇場は広場にあります。|||teatral 演劇の
la biblioteca|library|図書館|Estudio en la biblioteca.|図書館で勉強します。|||el bibliotecario 司書
la oficina|office|オフィス|La oficina abre a las nueve.|オフィスは9時に開きます。|||
la estación|station, season|駅、季節|¿Dónde está la estación de tren?|鉄道の駅はどこですか？|||
la parada|stop (bus)|停留所|La parada de autobús está allí.|バス停はあそこです。|||parar 止まる
el tren|train|電車、列車|El tren llega a las diez.|列車は10時に着きます。|||
el metro|subway|地下鉄|Voy al trabajo en metro.|地下鉄で通勤します。|||
el taxi|taxi|タクシー|Tomamos un taxi al aeropuerto.|空港までタクシーに乗ります。|||el taxista タクシー運転手
el avión|airplane|飛行機|El avión sale a las tres.|飛行機は3時に出発します。|||
el barco|boat, ship|船|Vamos a la isla en barco.|船で島へ行きます。|||la barca 小舟
la bicicleta|bicycle|自転車|Voy a la escuela en bicicleta.|自転車で学校へ行きます。|la bici||
el camino|way, path|道|No conozco el camino.|道がわかりません。|||caminar 歩く
la carretera|highway, road|幹線道路|La carretera es peligrosa.|その道路は危険です。|||
el mapa|map|地図（男性名詞）|El mapa está en mi mochila.|地図はリュックに入っています。|||
el pasaporte|passport|パスポート|Su pasaporte, por favor.|パスポートをお願いします。|||
el vuelo|flight|フライト、便|El vuelo es muy largo.|フライトはとても長いです。|||volar 飛ぶ
la reservación|reservation (Latin America)|予約（中南米）|Tengo una reservación para dos personas.|2名で予約しています。|la reserva（スペイン）||reservar 予約する
el turista|tourist|観光客（男女同形）|Hay muchos turistas en la playa.|ビーチに観光客がたくさんいます。|||el turismo 観光
el pueblo|town, village|町、村、国民|Mi pueblo es muy pequeño.|私の町はとても小さいです。|||
el edificio|building|建物|El edificio tiene diez pisos.|その建物は10階建てです。|||edificar 建てる
el puente|bridge|橋|El puente es muy viejo.|その橋はとても古いです。|||
la esquina|corner|（外側の）角|La tienda está en la esquina.|店は角にあります。|||
la izquierda|left|左|El baño está a la izquierda.|トイレは左側です。||la derecha|izquierdo 左の
la derecha|right (side)|右|Gira a la derecha.|右に曲がって。||la izquierda|derecho まっすぐ、右の
la salida|exit|出口、出発|¿Dónde está la salida?|出口はどこですか？||la entrada|salir 出る
la entrada|entrance, admission ticket|入口、入場券|La entrada es gratis.|入場は無料です。||la salida|entrar 入る
la información|information|情報、案内|Necesito más información.|もっと情報が必要です。|||informar 知らせる
la tarjeta|card|カード|Pago con tarjeta.|カードで払います。|||
el estudiante|student|学生（男女同形）|El estudiante lee en la biblioteca.|その学生は図書館で読書をしています。|el alumno||estudiar 勉強する
el profesor|teacher, professor (male)|先生、教授（男性）|El profesor habla despacio.|先生はゆっくり話します。|el maestro|la profesora|
la clase|class|授業、クラス|La clase es muy interesante.|授業はとても面白いです。|||clásico 古典的な
la universidad|university|大学|Estudio en la universidad.|大学で勉強しています。|||universitario 大学の
la lección|lesson|（教科書の）課、レッスン|Hoy estudiamos la lección cinco.|今日は第5課を勉強します。|||
el examen|exam|試験（複数形 exámenes）|Mañana tengo un examen.|明日試験があります。|||examinar 調べる
la tarea|homework, task|宿題、作業|Hago la tarea por la noche.|夜に宿題をします。|los deberes（スペイン）||
el ejercicio|exercise|練習問題、運動|Hago ejercicio cada mañana.|毎朝運動をします。|||
la pregunta|question|質問|Tengo una pregunta.|質問があります。||la respuesta|preguntar 質問する
la respuesta|answer|答え|La respuesta es correcta.|その答えは正しいです。||la pregunta|responder 答える
el idioma|language|言語（男性名詞）|Quiero aprender otro idioma.|別の言語を学びたいです。|la lengua||
el español|Spanish (language)|スペイン語|El español no es difícil.|スペイン語は難しくないです。|el castellano||español スペインの / España スペイン
el inglés|English (language)|英語|¿Habla inglés?|英語を話しますか？|||inglés イギリスの / Inglaterra イングランド
la página|page|ページ|Abran el libro en la página diez.|本の10ページを開いてください。|||
el papel|paper|紙、役割|Necesito papel y lápiz.|紙と鉛筆が必要です。|||la papelería 文房具店
el lápiz|pencil|鉛筆（複数形 lápices）|Escribo con lápiz.|鉛筆で書きます。|||
la pluma|pen (Mexico), feather|ペン（メキシコ）、羽|¿Me prestas una pluma?|ペンを貸してくれる？|el bolígrafo||
el cuaderno|notebook|ノート|Escribo palabras en mi cuaderno.|ノートに単語を書きます。|||
el diccionario|dictionary|辞書|Busco la palabra en el diccionario.|辞書でその単語を調べます。|||
la letra|letter (alphabet)|文字、歌詞|La palabra tiene cinco letras.|その単語は5文字です。|||
el trabajo|work, job|仕事|Me gusta mi trabajo.|自分の仕事が好きです。|el empleo||trabajar 働く
la empresa|company|会社、企業|Trabajo en una empresa grande.|大きな会社で働いています。|la compañía||el empresario 実業家
la reunión|meeting|会議、集まり|La reunión es a las diez.|会議は10時です。|la junta（メキシコ）||reunirse 集まる
el correo electrónico|email|電子メール|Te mando un correo electrónico.|メールを送るね。|el email||
el internet|internet|インターネット（男女両方で使う）|El internet es muy lento aquí.|ここはネットがとても遅いです。|||
el periódico|newspaper|新聞|Leo el periódico en el café.|カフェで新聞を読みます。|el diario||el periodista 記者
la revista|magazine|雑誌|Compro una revista de deportes.|スポーツ雑誌を買います。|||
la carta|letter (mail)|手紙、（飲食店の）メニュー|Escribo una carta a mi abuela.|祖母に手紙を書きます。|||el cartero 郵便配達員
el abogado|lawyer (male)|弁護士（男性）|Mi primo es abogado.|いとこは弁護士です。||la abogada|
el ingeniero|engineer (male)|エンジニア（男性）|El ingeniero trabaja en la fábrica.|そのエンジニアは工場で働いています。||la ingeniera|la ingeniería 工学
el mesero|waiter (Mexico)|ウェイター（メキシコなど）|El mesero trae la cuenta.|ウェイターが伝票を持ってきます。|el camarero（スペイン）|la mesera|
la policía|police|警察|Llama a la policía.|警察を呼んで。|||el policía （男性の）警察官
el contador|accountant (Latin America, male)|会計士（中南米、男性）|Mi amigo es contador.|友達は会計士です。|el contable（スペイン）|la contadora|la contabilidad 会計 / contar 数える
el cantante|singer|歌手（男女同形）|El cantante es muy famoso.|その歌手はとても有名です。|||cantar 歌う
japonés|Japanese|日本の、日本人（女性形 japonesa）|Soy japonés.|私は日本人です。（女性は japonesa）|||Japón 日本
mexicano|Mexican|メキシコの、メキシコ人|Me encanta la música mexicana.|メキシコ音楽が大好きです。|||México メキシコ
estadounidense|American (from the US)|アメリカの、アメリカ人（男女同形）|Mi profesor es estadounidense.|先生はアメリカ人です。|||Estados Unidos アメリカ合衆国
francés|French|フランスの、フランス人（女性形 francesa）|El vino francés es caro.|そのフランスワインは高いです。|||Francia フランス
chino|Chinese|中国の、中国人|Comemos comida china.|私たちは中華料理を食べます。|||China 中国
extranjero|foreign, foreigner|外国の、外国人|Hay muchos estudiantes extranjeros.|留学生がたくさんいます。||nacional|
el sol|sun|太陽|Hoy hace sol.|今日は日が照っています。||la luna|solar 太陽の / soleado 晴れた
la luna|moon|月|La luna está muy bonita.|月がとてもきれいです。||el sol|lunar 月の
la estrella|star|星|Se ven muchas estrellas.|星がたくさん見えます。|||
el cielo|sky|空|Hay nubes en el cielo.|空に雲があります。|||
la lluvia|rain|雨|No me gusta la lluvia.|雨は好きではありません。|||llover 雨が降る / lluvioso 雨の多い
la nieve|snow|雪|La nieve es blanca.|雪は白いです。|||nevar 雪が降る
el viento|wind|風|Hoy hace mucho viento.|今日は風が強いです。|||
la nube|cloud|雲|Hay muchas nubes hoy.|今日は雲が多いです。|||nublado 曇った
el calor|heat|暑さ、熱|Hace mucho calor.|とても暑いです。||el frío|caliente 熱い
el mar|sea|海|El mar está tranquilo.|海は穏やかです。|||marino 海の / el marinero 船乗り
el río|river|川|El río pasa por la ciudad.|川が街を通っています。|||
el lago|lake|湖|Hay un lago cerca del pueblo.|町の近くに湖があります。|||
la montaña|mountain|山|La montaña es muy alta.|その山はとても高いです。|||montañoso 山の多い
el campo|countryside, field|田舎、畑、競技場|Mis abuelos viven en el campo.|祖父母は田舎に住んでいます。||la ciudad|el campesino 農民
el árbol|tree|木|El árbol es muy viejo.|その木はとても古いです。|||
la flor|flower|花|Compro flores para mi madre.|母に花を買います。|||la florería 花屋（中南米） / florecer 花が咲く
la planta|plant|植物、（建物の）階|La planta necesita agua.|その植物には水が必要です。|||plantar 植える
el animal|animal|動物|El caballo es mi animal favorito.|馬は私の一番好きな動物です。|||
el perro|dog|犬|El perro corre en el parque.|犬が公園で走っています。|||
el gato|cat|猫|El gato está debajo de la mesa.|猫はテーブルの下にいます。|||
el pájaro|bird|鳥|El pájaro canta por la mañana.|鳥が朝に鳴きます。|el ave（女性名詞）||
el caballo|horse|馬|El caballo es grande y fuerte.|その馬は大きくて力強いです。||la yegua|
el norte|north|北|Vivo en el norte de México.|メキシコ北部に住んでいます。||el sur|
el sur|south|南|En el sur hace calor.|南は暑いです。||el norte|
el este|east|東|El sol sale por el este.|太陽は東から昇ります。||el oeste|
el oeste|west|西|La playa está al oeste.|ビーチは西にあります。||el este|
la música|music|音楽|Escucho música en el tren.|電車で音楽を聴きます。|||el músico 音楽家 / musical 音楽の
la canción|song|歌|Es mi canción favorita.|私の一番好きな歌です。|||cantar 歌う
la película|movie|映画|La película es muy divertida.|その映画はとても楽しいです。|||
el deporte|sport|スポーツ|¿Qué deporte te gusta?|どのスポーツが好き？|||el deportista スポーツ選手 / deportivo スポーツの
el fútbol|soccer|サッカー|Mis amigos juegan al fútbol.|友達はサッカーをします。|||el futbolista サッカー選手
el juego|game|遊び、ゲーム|Es un juego para niños.|子ども向けのゲームです。|||jugar 遊ぶ / el jugador 選手
la fiesta|party|パーティー、祭り|La fiesta es en mi casa.|パーティーは私の家でやります。|||festivo 祝祭の
el concierto|concert|コンサート|El concierto empieza tarde.|コンサートは遅い時間に始まります。|||
el tenis|tennis|テニス|Juego al tenis los domingos.|毎週日曜にテニスをします。|||el tenista テニス選手
desayunar|to have breakfast|朝食をとる|Desayuno a las ocho.|8時に朝食をとります。|||el desayuno 朝食
cenar|to have dinner|夕食をとる|Cenamos en casa.|私たちは家で夕食をとります。|||la cena 夕食
cocinar|to cook|料理する|Mi padre cocina los domingos.|日曜は父が料理します。|||la cocina 台所、料理 / el cocinero 料理人
preparar|to prepare|準備する、作る|Preparo la cena.|夕食を作ります。|||la preparación 準備
levantarse|to get up|起きる、立ち上がる|Me levanto a las seis.|6時に起きます。||acostarse|levantar 持ち上げる
despertarse|to wake up|目を覚ます|Me despierto temprano.|早く目が覚めます。||dormirse|despertar 起こす / despierto 目が覚めている
acostarse|to go to bed|寝る、横になる|Me acuesto a las once.|11時に寝ます。||levantarse|acostar 寝かせる
ducharse|to take a shower|シャワーを浴びる|Me ducho por la noche.|夜にシャワーを浴びます。|bañarse（メキシコ）||la ducha シャワー
lavarse|to wash oneself|（自分の体を）洗う|Me lavo las manos.|手を洗います。|||lavar 洗う
vestirse|to get dressed|服を着る|Me visto rápido.|急いで服を着ます。||desvestirse|el vestido ドレス
llamarse|to be called|〜という名前である|Me llamo Kenji.|ケンジといいます。|||llamar 呼ぶ
sentarse|to sit down|座る|¿Puedo sentarme aquí?|ここに座ってもいいですか？||levantarse|sentado 座っている
sentirse|to feel|（自分が）〜と感じる|Me siento bien.|気分がいいです。|||el sentimiento 感情
caminar|to walk|歩く|Camino al trabajo.|歩いて仕事に行きます。|andar||el camino 道 / la caminata 散歩、ハイキング
correr|to run|走る|Corro cinco kilómetros.|5キロ走ります。|||el corredor ランナー、廊下
nadar|to swim|泳ぐ|No sé nadar.|泳げません。|||la natación 水泳
bailar|to dance|踊る|Mi novia baila salsa.|彼女はサルサを踊ります。|||el baile ダンス / el bailarín ダンサー
cantar|to sing|歌う|Cantan muy bien.|彼らは歌がとても上手です。|||la canción 歌 / el cantante 歌手
jugar|to play (game, sport)|遊ぶ、（球技を）する|Los niños juegan en la calle.|子どもたちが通りで遊んでいます。|||el juego 遊び / el jugador 選手
tocar|to touch, to play (instrument)|触る、（楽器を）弾く|Toco la guitarra.|ギターを弾きます。|||
descansar|to rest|休む|Quiero descansar un poco.|少し休みたいです。||trabajar|el descanso 休憩
limpiar|to clean|掃除する|Limpio la casa los sábados.|毎週土曜に家を掃除します。||ensuciar|la limpieza 掃除 / limpio 清潔な
lavar|to wash|洗う|Lavo los platos.|皿を洗います。|||la lavadora 洗濯機 / la lavandería クリーニング店
llevar|to carry, to wear|持っていく、身につけている|Llevo una mochila.|リュックを背負っています。||traer|
traer|to bring|持ってくる|¿Me trae la cuenta, por favor?|お会計を持ってきてもらえますか？||llevar|
poner|to put|置く|Pongo el libro en la mesa.|本をテーブルに置きます。||quitar|el puesto 屋台、地位
tomar|to take, to drink|取る、飲む、（乗り物に）乗る|Tomo un café por la mañana.|朝にコーヒーを飲みます。|beber||la toma 取ること
dejar|to leave (something), to let|置いていく、〜させておく|Dejo las llaves en la mesa.|鍵をテーブルに置いておきます。|||
mirar|to look at|見る、眺める|Miro el mapa.|地図を見ます。|||la mirada 視線
enseñar|to teach, to show|教える、見せる|Enseño japonés.|日本語を教えています。||aprender|la enseñanza 教育
repetir|to repeat|繰り返す|¿Puede repetir, por favor?|もう一度言ってもらえますか？|||la repetición 繰り返し
practicar|to practice|練習する|Practico español todos los días.|毎日スペイン語を練習します。|||la práctica 練習 / práctico 実用的な
responder|to answer|答える|No responde a mis mensajes.|私のメッセージに返事をくれません。|contestar|preguntar|la respuesta 答え / responsable 責任のある
olvidar|to forget|忘れる|Siempre olvido su nombre.|いつもあの人の名前を忘れます。||recordar|el olvido 忘却
recordar|to remember|覚えている、思い出す|No recuerdo la palabra.|その単語が思い出せません。|acordarse|olvidar|el recuerdo 思い出、お土産
cambiar|to change|変える、両替する|Quiero cambiar dinero.|両替したいです。|||el cambio 変化、おつり
alquilar|to rent|（家・車を）借りる、貸す|Alquilamos un coche.|私たちは車を借ります。|rentar（メキシコ）||el alquiler 賃貸、家賃
costar|to cost|（値段が）かかる|¿Cuánto cuesta?|いくらですか？|||el costo 費用 / costoso 高価な
llover|to rain|雨が降る|Hoy llueve mucho.|今日は雨がたくさん降っています。|||la lluvia 雨
nevar|to snow|雪が降る|En enero nieva aquí.|ここは1月に雪が降ります。|||la nieve 雪
gordo|fat|太った|Mi gato está gordo.|うちの猫は太っています。||delgado|la gordura 肥満 / engordar 太る
delgado|thin, slim|細い、やせた|Mi hermano es alto y delgado.|兄は背が高くてやせています。|flaco|gordo|adelgazar やせる
guapo|handsome, good-looking|（人が）ハンサムな、美しい|Tu novio es muy guapo.|君の彼氏はとてもかっこいいね。||feo|
rubio|blond|金髪の|La niña es rubia.|その女の子は金髪です。|güero（メキシコ）|moreno|
moreno|dark-haired, dark-skinned|黒髪の、（肌が）褐色の|Mi primo es moreno.|いとこは黒髪です。||rubio|
simpático|nice, friendly|感じのいい|Tus amigos son simpáticos.|君の友達は感じがいいね。|agradable|antipático|la simpatía 好感
inteligente|intelligent|頭のいい|Es una chica muy inteligente.|とても頭のいい女の子です。|listo|tonto|la inteligencia 知性
serio|serious|まじめな、深刻な|El profesor es muy serio.|その先生はとてもまじめです。|||la seriedad まじめさ
tímido|shy|内気な|Soy un poco tímido.|私は少し人見知りです。||extrovertido|la timidez 内気
alegre|cheerful|陽気な|Mi abuela es una persona alegre.|祖母は陽気な人です。||triste|la alegría 喜び
amable|kind|親切な|Usted es muy amable.|ご親切にありがとうございます。||grosero|la amabilidad 親切
tranquilo|calm, quiet|静かな、落ち着いた|Es una calle tranquila.|静かな通りです。||nervioso|la tranquilidad 静けさ
aburrido|boring, bored|退屈な、退屈している|La película es aburrida.|その映画は退屈です。||divertido|el aburrimiento 退屈 / aburrirse 退屈する
interesante|interesting|興味深い、面白い|Es una ciudad interesante.|興味深い街です。||aburrido|el interés 興味
divertido|fun, amusing|楽しい、愉快な|El juego es muy divertido.|そのゲームはとても楽しいです。||aburrido|la diversión 楽しみ / divertirse 楽しむ
delicioso|delicious|とてもおいしい|El pan está delicioso.|パンがとてもおいしいです。|rico||la delicia 美味
dulce|sweet|甘い|El café está muy dulce.|コーヒーがとても甘いです。||amargo|el dulce お菓子
picante|spicy|（香辛料で）辛い|¿Es muy picante?|とても辛いですか？|||picar ひりひりする、刺す
abierto|open|開いている|La tienda está abierta.|店は開いています。||cerrado|abrir 開ける
cerrado|closed|閉まっている|El banco está cerrado hoy.|銀行は今日は閉まっています。||abierto|cerrar 閉める
soltero|single (unmarried)|独身の|Mi hermano está soltero.|兄は独身です。||casado|
casado|married|結婚している|Estoy casado.|結婚しています。（女性は casada）||soltero|casarse 結婚する
rápido|fast|速い、速く|El metro es muy rápido.|地下鉄はとても速いです。||lento|la rapidez 速さ
qué|what|何、どんな|¿Qué es esto?|これは何ですか？|||
quién|who|誰（複数形 quiénes）|¿Quién es ella?|彼女は誰ですか？|||
dónde|where|どこ|¿Dónde vives?|どこに住んでいるの？|||
cuándo|when|いつ|¿Cuándo es la fiesta?|パーティーはいつですか？|||
cómo|how|どのように|¿Cómo estás?|元気？|||
cuánto|how much|いくら、どれだけ|¿Cuánto es?|おいくらですか？|||la cantidad 量
cuál|which|どれ、どの（複数形 cuáles）|¿Cuál prefieres?|どっちがいい？|||
por qué|why|なぜ|¿Por qué estudias español?|なぜスペイン語を勉強しているの？|||porque なぜなら
yo|I|私|Yo soy de Japón.|私は日本出身です。|||mi 私の
tú|you (informal, singular)|君|¿Y tú?|君は？|||tu 君の / usted あなた（丁寧）
usted|you (formal, singular)|あなた（動詞は3人称単数形）|¿Usted es el señor López?|ロペスさんでいらっしゃいますか？|||ustedes あなた方 / tú 君（親しい相手）
nosotros|we|私たち（女性だけなら nosotras）|Nosotros vivimos aquí.|私たちはここに住んでいます。|||nuestro 私たちの
ellos|they (masculine or mixed)|彼ら（女性だけなら ellas）|Ellos son mis padres.|彼らは私の両親です。|||
este|this (masculine)|この（女性形 esta）|Este libro es mío.|この本は私のです。||ese|esto これ
ese|that (masculine)|その、あの（女性形 esa）|Ese hotel es caro.|そのホテルは高いです。||este|eso それ
en|in, on, at|〜に、〜で|Vivo en Tokio.|東京に住んでいます。|||
de|of, from|〜の、〜から|Soy de Osaka.|大阪出身です。|||
para|for, in order to|〜のために、〜用の|Es para ti.|君へのものだよ。|||
por|because of, through, by|〜によって、〜を通って|Gracias por todo.|いろいろありがとう。|||
entre|between, among|〜の間に|El café está entre el banco y el hotel.|カフェは銀行とホテルの間にあります。|||
sobre|on, about|〜の上に、〜について|El libro está sobre la mesa.|本はテーブルの上にあります。||debajo de|
debajo|underneath|下に|La caja está debajo de la cama.|箱はベッドの下にあります。||encima|
al lado|beside, next to|隣に|La farmacia está al lado del hotel.|薬局はホテルの隣にあります。|||el lado 側
o|or|または|¿Té o café?|お茶ですか、コーヒーですか？|||
si|if|もし〜なら|Si llueve, no salgo.|雨が降ったら出かけません。|||
bien|well|よく、元気に|Estoy bien, gracias.|元気です、ありがとう。||mal|bueno 良い
mal|badly|悪く、下手に|Canto muy mal.|歌がとても下手です。||bien|malo 悪い
gracias|thank you|ありがとう|Muchas gracias.|どうもありがとうございます。|||agradecer 感謝する
la dirección|home address|住所|¿Cuál es tu dirección?|住所はどこですか？|el domicilio||la dirección postal 郵便物の宛先
la nacionalidad|nationality|国籍|Tengo doble nacionalidad.|私は二重国籍です。|||nacional 国の
la profesión|profession|職業|¿Cuál es su profesión?|ご職業は何ですか？|||profesional 専門職の
divorciado|divorced (male)|離婚している（男性）|Estoy divorciado y tengo una hija.|私は離婚していて、娘が一人います。|||divorciada 女性形 / el divorcio 離婚
separado|separated from one's spouse (male)|配偶者と別居している（男性）|Mi hermano está separado.|兄は配偶者と別居しています。|||separada 女性形 / separarse 別れる
viudo|widowed (male)|妻と死別した（男性）|Mi abuelo es viudo.|祖父は妻と死別しています。|||viuda 女性形
alemán|German (male)|ドイツの、ドイツ人（男性）|Mi vecino es alemán.|隣の人はドイツ人です。|||alemana 女性形 / Alemania ドイツ
marroquí|Moroccan|モロッコの、モロッコ人（男女同形）|Mi amiga es marroquí.|私の友達はモロッコ人です。|||Marruecos モロッコ
el bigote|mustache|口ひげ|Mi padre tiene bigote.|父は口ひげを生やしています。|||la barba あごひげ
oscuro|dark (color)|色が濃い、暗い|Mi coche es de color azul oscuro.|私の車は濃い青色です。||claro|
sociable|sociable|社交的な|Mi hermana es muy sociable.|姉はとても社交的です。|||
antipático|unfriendly|感じの悪い|El nuevo jefe es un poco antipático.|新しい上司は少し感じが悪いです。||simpático|
firmar|to sign a document|署名する|¿Dónde firmo?|どこに署名すればいいですか？|||la firma 署名
merendar|to have an afternoon snack|午後におやつを食べる|Meriendo fruta por la tarde.|午後に果物をおやつに食べます。|||la merienda おやつ
esquiar|to ski|スキーをする|Mi hermana esquía los domingos.|姉は日曜日にスキーをします。|||el esquí スキー
el instituto|secondary school (Spain)|中等学校（スペイン）|Mi hijo va al instituto en Madrid.|息子はマドリードの中等学校に通っています。|||la secundaria 中学校（メキシコ） / la preparatoria 高校（メキシコ）
el director|school principal (male)|校長（男性）|El director habla con los padres.|校長先生が保護者と話しています。|||la directora 女性の校長
la actividad|activity|活動|¿Qué actividades hay hoy?|今日はどんな活動がありますか？|||activo 活動的な
la unidad|unit of a textbook|教科書の単元|Hoy empezamos la unidad tres.|今日は第3単元を始めます。|||
la goma|eraser|消しゴム|¿Tienes una goma de borrar?|消しゴムを持っていますか？|el borrador（中南米の一部）, la goma de borrar||borrar 消す
la fotocopia|photocopy|コピーしたもの、複写|Necesito una fotocopia de mi pasaporte.|パスポートのコピーが必要です。|||fotocopiar コピーする
la estantería|shelving unit|棚、本棚|Los libros están en la estantería.|本は本棚にあります。|||el estante 棚板 / el librero 本棚（メキシコ）
la pizarra|blackboard|教室の黒板|La profesora escribe en la pizarra.|先生は黒板に書いています。|el pizarrón（メキシコなど）||
el bombero|firefighter (male)|消防士（男性）|Mi tío es bombero.|おじは消防士です。|||la bombera 女性の消防士
el conductor|driver (male)|運転手（男性）|El conductor abre la puerta.|運転手がドアを開けます。|el chofer（メキシコなど）||la conductora 女性の運転手 / conducir 運転する
la actriz|actress|女優|Mi prima quiere ser actriz.|いとこは女優になりたいと思っています。|||el actor 俳優
la merienda|afternoon snack|午後のおやつ|Hoy tenemos pan y fruta para la merienda.|今日のおやつはパンと果物です。|||merendar おやつを食べる
el bocadillo|sandwich in a bread roll (Spain)|バゲットなどで具を挟んだサンドイッチ（スペイン）|Quiero un bocadillo de queso.|チーズのバゲットサンドをください。|la torta（メキシコの似た料理）||
la paella|paella|パエリア|Los domingos comemos paella en casa.|日曜日は家でパエリアを食べます。|||el arroz 米
el bar|bar, café-bar|バル、バー|Tomamos un café en el bar.|私たちはバルでコーヒーを飲みます。|||
la terraza|outdoor seating area|店のテラス席|¿Hay una mesa libre en la terraza?|テラス席に空いているテーブルはありますか？|||
la discoteca|dance club|ダンスクラブ、ディスコ|Esta noche vamos a la discoteca.|今夜はクラブに行きます。|el antro（メキシコの口語）||
el circo|circus|サーカス|Los niños quieren ir al circo.|子どもたちはサーカスに行きたがっています。|||
el baloncesto|basketball|バスケットボール|Juego al baloncesto con mis amigos.|友達とバスケットボールをします。|el básquetbol（メキシコなど）||
el camping|campsite|キャンプ場|El camping está cerca del lago.|キャンプ場は湖の近くです。|el campin（別の綴り）, la zona de acampada||acampar キャンプをする
la avenida|avenue|大通り|El banco está en la avenida principal.|銀行はメインストリートにあります。|||
el paseo|promenade|遊歩道、並木道|Hay muchos árboles en este paseo.|この遊歩道には木がたくさんあります。|||dar un paseo 散歩する
el sello|postage stamp (Spain)|切手（スペイン）|Necesito un sello para esta carta.|この手紙に貼る切手が必要です。|el sello de correos, la estampilla（後者はメキシコなど）||
la postal|postcard|絵はがき|Te mando una postal desde Madrid.|マドリードから絵はがきを送るね。|la tarjeta postal||
el quiosco|newsstand, kiosk|新聞などの売店|Compro el periódico en el quiosco.|売店で新聞を買います。|el kiosco（別の綴り）||el puesto de periódicos 新聞売り場（メキシコなど）
el punto|dot in an email address|ドット、点（メールアドレスなど）|Hay un punto entre mi nombre y mi apellido.|名前と名字の間にドットがあります。|||la arroba アットマーク
el lavabo|bathroom sink|洗面台|El jabón está en el lavabo.|石けんは洗面台にあります。|el lavamanos（中南米など）||
el euro|euro|ユーロ|El café cuesta un euro.|コーヒーは1ユーロです。|||el céntimo ユーロの100分の1
el céntimo|euro cent|セント（100分の1ユーロ）|Un euro son cien céntimos.|1ユーロは100セントです。|||el centavo センタボ（メキシコペソの100分の1）
el plano|street map|市街図、見取り図|¿Tiene un plano del centro?|中心街の地図はありますか？|||el mapa 地図
el puerto|seaport|港|Hay tres barcos en el puerto.|港に船が3隻あります。|||
el aparcamiento|parking lot (Spain)|駐車場（スペイン）|¿Hay un aparcamiento cerca de aquí?|この近くに駐車場はありますか？|el estacionamiento（メキシコなど）||estacionar 駐車する（中南米） / aparcar 駐車する（スペイン）
la capital|capital city|首都|Tokio es la capital de Japón.|東京は日本の首都です。|||el capital 資本（男性名詞）
el presidente|president of a country (male)|大統領（男性）|El presidente habla en la televisión.|大統領がテレビで話しています。|||la presidenta 女性の大統領
el rey|king|国王|El rey vive en un palacio.|国王は宮殿に住んでいます。|||la reina 女王
la reina|queen|女王、王妃|La reina visita una escuela.|女王が学校を訪れます。|||el rey 国王
la exposición|exhibition|展覧会|La exposición termina mañana.|展覧会は明日終わります。|||exponer 展示する
el monumento|monument|記念碑、記念建造物|El monumento está en la plaza.|記念碑は広場にあります。|||
la catedral|cathedral|大聖堂|¿A qué hora abre la catedral?|大聖堂は何時に開きますか？|||la iglesia 教会
la religión|religion|宗教|En mi país hay varias religiones.|私の国にはいくつかの宗教があります。|||religioso 宗教の
`.trim().split("\n").map((l, i) => {
  const [es, en, ja, ex, exja, syn, ant, fam] = l.split("|");
  const no = i + 1, v = VERBS[no], [ph, pj] = v ? [v[1], v[2]] : PHRASES[i], who = v ? v[3] : "";
  return { id: "w" + String(no).padStart(4, "0"), no, es, en, ja, ex: v ? ph.replace(/\*/g, "") : ex, exja: v ? pj.replace(/\*/g, "") : exja, who, syn, ant, fam, ph, pj, pos: STAGES.find(s => no >= s.from && no <= s.to).name };
});
