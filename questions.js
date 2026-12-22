// 問題データ。1単元 = {id, s:教科, t:単元名, w:なぜ大事か, q:[...]}
// ['c', 問題, [選択肢], 正解の番号(0から), 解説, 図]
// ['f', 問題, [正解として認める書き方], 解説, 図]
// ['e', 問題, ヒント, 模範解答, [採点ポイント], 図, 目標の語数(英作文だけ)]
// {a/b} は分数で表示される。問題はすべて自作（実際の入試問題の転載はなし）。
const PASSAGE = `<p class="en">Haruto's grandfather fixes old clocks. One day, a woman brought a small clock to his shop. It was broken, and a new one was much cheaper than fixing it. Haruto asked her, "Why don't you buy a new one?" She smiled and said, "My mother gave it to me when I was ten. I can hear her voice when I hear its sound."</p><p class="en">His grandfather worked on the clock for three days. When it started to move again, the woman cried. That night, Haruto thought about her words. Before that day, he believed that old things were useless. Now, before he throws something away, he asks, "Does this have a story?"</p>`;
const PASSAGE2 = `<p class="en">Many people see boredom as a waste of time. When they have nothing to do, they quickly reach for their phones. Some researchers, however, think that boredom has a useful role. When our minds are not busy, they begin to wander. We connect old memories with new problems, and sometimes we find ideas that we could not find while working hard. This does not mean that boredom always leads to great ideas. If we fill every empty moment, though, we lose the chance to hear our own thoughts. A few quiet minutes a day may be more valuable than they look.</p>`;
const DIALOG1 = `<p class="en"><b>Emma:</b> Hey, Ken. Are you free this Saturday?</p><p class="en"><b>Ken:</b> In the morning, I have soccer practice. But I'm free after lunch. Why?</p><p class="en"><b>Emma:</b> My cousin is visiting from Canada, and I want to show her around Mito. Do you want to come with us?</p><p class="en"><b>Ken:</b> Sure, sounds fun! Where are you going to take her?</p><p class="en"><b>Emma:</b> I'm thinking about Kairakuen. But the plum flowers won't be out yet, so I'm not sure.</p><p class="en"><b>Ken:</b> Hmm, that's true. How about the art tower? There's a great view from the top.</p><p class="en"><b>Emma:</b> Oh, I didn't think of that. She loves taking pictures, so she'll like it.</p><p class="en"><b>Ken:</b> Then let's meet at Mito Station at one thirty. Is that OK?</p><p class="en"><b>Emma:</b> Perfect. I'll tell her tonight. Thanks, Ken!</p><p class="en"><b>Ken:</b> No problem. See you on Saturday.</p>`;
const PASSAGE3 = `<p class="en">Walk around Rome today and you can still see buildings that are almost two thousand years old. The Pantheon, finished in about 128 CE, still has the largest dome in the world made of concrete without any steel inside it. Modern concrete, on the other hand, often begins to crack after only a few decades. Why did the Romans do better?</p><p class="en">For a long time, scientists noticed small white lumps of lime in Roman concrete. Many of them thought the lumps were simply a sign of careless mixing. In 2023, however, a team of researchers from MIT and other universities suggested a different idea. They believe the Romans mixed their concrete with quicklime while it was very hot. This "hot mixing" left the white lumps behind.</p><p class="en">The lumps may work like a hidden repair kit. When a tiny crack reaches one of them and water gets in, the lime reacts and forms a new mineral that can fill the crack. In other words, the concrete can heal itself.</p><p class="en">This matters today because making concrete produces a large amount of carbon dioxide. If buildings lasted longer, we would not need to build them again so often.</p>`;
const PASSAGE4 = `<p class="en">Mercury is the closest planet to the Sun, but it is one of the hardest places to reach. A spacecraft that travels toward the Sun keeps speeding up, so it must slow down again and again before it can stay near Mercury.</p><p class="en">In 2018, Europe and Japan launched a mission called BepiColombo. It carried two spacecraft stacked on top of each other: one built by the European Space Agency, and one named Mio, built by JAXA. On the way, the spacecraft flew past Earth, Venus and Mercury itself several times, using each planet's gravity to change its speed and direction.</p><p class="en">There was also trouble. In 2024, a problem with electric power made the engine weaker, and the team had to change its plan. The arrival was delayed by almost a year. Finally, on 21 November 2026, after a journey of eight years, Mercury's gravity captured the spacecraft. In December, Mio separated and moved into its own orbit.</p><p class="en">Only one mission has orbited Mercury before. This time, two spacecraft will study the planet at the same time, and scientists expect to begin their work in 2027.</p>`;
const PASSAGE5 = `<p class="en">In 1845, a young American writer named Henry David Thoreau built a small wooden cabin near Walden Pond in Massachusetts. He lived there for about two years. He grew beans, read books, walked in the forest and wrote about what he saw.</p><p class="en">Thoreau did not go to the woods because he hated people. Friends often visited him, and the town was not far away. He wanted to find out what a person really needs. He believed that many of the things people own make their lives busier, not happier. He kept careful notes on how much money he spent, and the total was surprisingly small.</p><p class="en">His book about this experience, Walden, was published in 1854. At first, it did not sell well. Today, however, it is one of the most famous American books, and people who want to live a simpler life still quote it.</p><p class="en">Of course, living alone in a cabin is not possible for everyone. But Thoreau's question is still useful: which of the things around us do we truly need, and which ones do we keep only because everyone else has them?</p>`;
const UNITS = [
{id:'m1',s:'数学',t:'計算と絶対値',w:'茨城の令和8年度は、大問1(2)の絶対値の正答率が36.9%。ここを落とさないのが満点の入口。',q:[
['c','絶対値が3より小さい整数は、全部で何個ある？',['2個','3個','5個','7個'],2,'「3より小さい」なので3は入らない。−2、−1、0、1、2 の5個。0と負の数を忘れやすい。'],
['c','(−3)² × 2 − 8 ÷ (−4) を計算すると？',['16','20','−16','−20'],1,'(−3)²＝9。9×2＝18、8÷(−4)＝−2。18−(−2)＝20。'],
['f','√48 − {6/√3} を計算しよう。（√は「るーと」で変換）',['2√3'],'√48＝4√3。{6/√3}＝{6√3/3}＝2√3。引いて 2√3。'],
['f','x² − 6x ＋ 4 ＝ 0 の解のうち、大きいほうは？',['3+√5','√5+3'],'解の公式で x＝3±√5。大きいほうは 3＋√5。'],
['e','「2つの奇数の積は、いつも奇数になる」ことを、文字を使って説明しよう。','奇数は、整数mを使うと 2m＋1 と書ける。もう1つは別の文字nで。','m、nを整数とすると、2つの奇数は 2m＋1、2n＋1 と表せる。積は (2m＋1)(2n＋1)＝4mn＋2m＋2n＋1＝2(2mn＋m＋n)＋1。2mn＋m＋n は整数だから、積は奇数である。',['2つの奇数を、ちがう文字で表した','2×(整数)＋1 の形まで変形した','「( )の中は整数だから」と書いた']],
['e','「連続する2つの奇数の、2乗の差は8の倍数になる」ことを説明しよう。','連続する2つの奇数は 2n−1 と 2n＋1。大きいほうの2乗から引く。','nを整数とすると、連続する2つの奇数は 2n−1、2n＋1 と表せる。(2n＋1)²−(2n−1)²＝(4n²＋4n＋1)−(4n²−4n＋1)＝8n。nは整数だから、8nは8の倍数である。',['連続する奇数を、1つの文字で表した','計算して 8n を出した','「nは整数だから8の倍数」と結んだ']]]},
{id:'m2',s:'数学',t:'方程式と文章題',w:'数量の関係を文字式に表す問題は、令和8年度の茨城で課題とされた所。',q:[
['c','1個a円のパン3個と、1本b円の牛乳2本を買ったら、1000円でおつりがあった。正しい式は？',['3a＋2b＝1000','3a＋2b＞1000','3a＋2b＜1000','a＋b＜1000'],2,'おつりがある＝代金は1000円より少ない。'],
['c','x%の食塩水200gに入っている食塩は何g？',['2x g','200x g','{x/200} g','20x g'],0,'200×{x/100}＝2x。'],
['f','連立方程式 3x＋2y＝12、x−y＝−1 を解こう。「x=○,y=○」の形で。',['x=2,y=3','2,3','(2,3)','y=3,x=2'],'x＝y−1 を代入すると 3(y−1)＋2y＝12、5y＝15、y＝3。x＝2。'],
['f','横が縦より4cm長い長方形の面積が45cm²。縦は何cm？（数字だけ）',['5','5cm'],'縦をxとすると x(x＋4)＝45、x²＋4x−45＝0、(x＋9)(x−5)＝0。x＞0 だから5cm。'],
['e','上の長方形の問題で、x＝−9 も方程式の解なのに、答えにしないのはなぜ？','xが何を表しているか思い出そう。','xは縦の長さを表すので、x＞0 でなければならない。x＝−9 はこの条件に合わないから、答えにしない。',['xが「長さ」だと書いた','「x＞0」など条件に合わないことを書いた']],
['e','家から1800m先の駅まで、はじめは分速60mで歩き、途中から分速180mで走ったら18分で着いた。走った道のりを、式をつくって求めよう。','歩いた道のりをxm、走った道のりをymとして、「道のり」と「時間」の2つの式。','歩いた道のりをxm、走った道のりをymとする。x＋y＝1800、{x/60}＋{y/180}＝18。2つ目を180倍して 3x＋y＝3240。引くと 2x＝1440、x＝720、y＝1080。歩いた時間12分、走った時間6分で合計18分となり、問題に合う。走った道のりは1080m。',['何をx、yにしたか書いた','道のりの式と時間の式をつくった','答え1080mが出た','問題に合うか確かめた']]]},
{id:'m3',s:'数学',t:'一次関数と面積',w:'令和8年度の茨城の大問3は、格子点と「等積変形×一次関数」が難しかった。満点をねらう人の差がつく所。',q:[
['c','2点(1, 5)、(3, 1)を通る直線の式は？',['y＝2x＋3','y＝−2x＋7','y＝−{1/2}x＋5','y＝−2x＋5'],1,'傾きは {1−5/3−1}＝−2。x＝1のときy＝5だから、切片は7。'],
['c','y＝2x＋1 に平行で、点(3, 2)を通る直線の式は？',['y＝2x−4','y＝2x＋2','y＝−2x＋8','y＝{1/2}x＋{1/2}'],0,'平行なら傾きは同じ2。2＝2×3＋b で b＝−4。'],
['f','直線 y＝x＋4 と y＝−2x＋10 の交点の座標は？ 「(x,y)」の形で。',['(2,6)','2,6'],'x＋4＝−2x＋10 で x＝2、y＝6。'],
['f','O(0, 0)、A(2, 6)、B(6, 0)。直線 x＝−2 の上に点Pをとる。△PAB＝△OAB となるとき、Pのy座標は？（Pは直線ABについてOと同じ側）',['3','y=3'],'Oを通りABに平行な直線を引く。ABの傾きは −{3/2} なので y＝−{3/2}x。x＝−2 を入れると y＝3。','tri'],
['f','同じ△OABの辺の上と内部に、x座標もy座標も整数の点は全部で何個ある？',['24','24個'],'xごとに数える。x＝0は1個、x＝1は0〜3の4個、x＝2は0〜6の7個、x＝3は0〜4の5個（上の辺は4.5）、x＝4は0〜3の4個、x＝5は0〜1の2個、x＝6は1個。合計24個。','tri'],
['e','P(−2, 3)のとき、△PAB と △OAB の面積が等しくなる理由を説明しよう。','共通の底辺はどこ？ 高さはどうなる？','直線OPの傾きは −{3/2} で、直線ABの傾きも −{3/2} だから、OP∥AB。2つの三角形は底辺ABが共通で、OP∥ABより高さも等しい。よって面積は等しい。',['OP∥AB を、傾きから示した','底辺ABが共通と書いた','平行だから高さが等しいと書いた'],'tri'],
['e','点A(2, 6)を通り、△OABの面積を2等分する直線の式を、考え方も書いて求めよう。','頂点を通って面積を半分にする線は、向かいの辺のどこを通る？','辺OBの中点をMとすると、△OAMと△BAMは底辺OM＝BMで高さが等しいから、直線AMが面積を2等分する。M(3, 0)。A(2, 6)とM(3, 0)を通る直線は、傾きが−6、切片が18だから、y＝−6x＋18。',['OBの中点(3, 0)を通ると書いた','底辺と高さで理由を書いた','y＝−6x＋18 が出た'],'tri']]},
{id:'m4',s:'数学',t:'関数 y＝ax²',w:'茨城で毎年のように出る単元。変域と面積は全国の定番。',q:[
['c','y＝2x² で、xの変域が −1≦x≦3 のとき、yの変域は？',['2≦y≦18','0≦y≦18','−2≦y≦18','0≦y≦2'],1,'xの変域に0が入るので、最小は0。最大は x＝3 のとき18。'],
['c','y＝x² で、xが1から4まで増えるときの変化の割合は？',['3','4','5','15'],2,'{16−1/4−1}＝{15/3}＝5。'],
['f','y＝{1/2}x² の上に A(−2, 2)、B(4, 8) がある。直線ABの式は？',['y=x+4','x+4'],'傾きは {8−2/4−(−2)}＝1。B(4, 8)を通るので y＝x＋4。','para'],
['f','同じ図で、△OABの面積は？（数字だけ）',['12'],'直線ABとy軸の交点は(0, 4)。4を底辺として左右に分ける。{1/2}×4×2＋{1/2}×4×4＝12。','para'],
['e','y＝ax²（a＞0）で、xの変域が −1≦x≦3 のとき、yの最小値がいつも0になる理由を説明しよう。','グラフの形と、x＝0 が変域に入っているかを見よう。','a＞0のとき、グラフは原点を頂点とする上に開いた放物線で、yの値は0以上になる。xの変域に0がふくまれていて、x＝0 のとき y＝0 だから、最小値は0である。',['yはいつも0以上と書いた','x＝0が変域に入ると書いた']],
['e','図の放物線で、OとBの間に点Pをとる。△PAB＝△OAB となるPの座標を、考え方も書いて求めよう。','等積変形。Oを通ってABに平行な直線を引く。','Oを通り直線ABに平行な直線は y＝x。この直線上の点をPとすると、底辺ABが共通で高さが等しいから、△PAB＝△OAB。放物線との交点は {1/2}x²＝x より x＝0、2。Oとちがう点だから x＝2。P(2, 2)。',['Oを通りABに平行な直線 y＝x を書いた','面積が等しくなる理由を書いた','P(2, 2)が出た'],'para']]},
{id:'m5',s:'数学',t:'図形の証明',w:'高知県の令和8年度の証明は正答率7.4%。「見た目で等しい」と書くのが典型的なまちがい。',q:[
['c','三角形の合同条件に「ならない」ものは？',['3組の辺がそれぞれ等しい','2組の辺とその間の角がそれぞれ等しい','1組の辺とその両端の角がそれぞれ等しい','3組の角がそれぞれ等しい'],3,'3組の角が等しいだけだと、大きさのちがう相似な三角形もある。'],
['c','いつも平行四辺形になるといえる条件は？',['対角線の長さが等しい','1組の対辺が平行で、その長さが等しい','1組の対辺が平行','となり合う辺が等しい'],1,'1組の対辺が「平行」で「長さも等しい」。片方だけだと台形などもある。'],
['f','正六角形の1つの内角は何度？（数字だけ）',['120','120度','120°'],'内角の和は 180×(6−2)＝720。720÷6＝120。'],
['f','ABを直径とする円の周上に点Cがある。∠CAB＝35°のとき、∠ABCは何度？（数字だけ）',['55','55度','55°'],'直径に対する円周角は90°。180−90−35＝55。'],
['e','平行四辺形ABCDの対角線の交点Oを通る直線が、AD、BCとそれぞれE、Fで交わる。OE＝OF を証明しよう。','△OAE と △OCF に注目。平行四辺形の対角線はどう交わる？','△OAEと△OCFにおいて、平行四辺形の対角線はそれぞれの中点で交わるから OA＝OC…① 対頂角は等しいから ∠AOE＝∠COF…② AD∥BCより錯角は等しいから ∠OAE＝∠OCF…③ ①②③より、1組の辺とその両端の角がそれぞれ等しいから △OAE≡△OCF。合同な図形の対応する辺は等しいから OE＝OF。',['どの三角形を比べるか、対応順に書いた','3つの条件に、それぞれ理由をつけた','合同条件を正しく書いた','「対応する辺は等しい」で結んだ'],'pgram'],
['e','∠A＝90°の直角三角形ABCで、AからBCに垂線ADを引く。△ABC∽△DBA を証明しよう。','共通な角が1つある。もう1つは90°。','△ABCと△DBAにおいて、仮定より ∠BAC＝∠BDA＝90°…① 共通な角だから ∠ABC＝∠DBA…② ①②より、2組の角がそれぞれ等しいから △ABC∽△DBA。',['対応する頂点の順をそろえた','90°の角を「仮定より」で示した','共通な角を書いた','相似条件を正しく書いた'],'rtri']]},
{id:'m6',s:'数学',t:'三平方と空間図形',w:'令和8年度の茨城の大問6は、体積と相似比の正答率が特に低い。ここが500点への最後の壁。',q:[
['c','相似比が2：3の立体がある。体積の比は？',['2：3','4：9','6：9','8：27'],3,'長さ2：3、面積4：9、体積8：27。'],
['c','1辺6cmの正三角形の面積は？',['9√3 cm²','18√3 cm²','18 cm²','36√3 cm²'],0,'高さは 3√3。{1/2}×6×3√3＝9√3。'],
['f','縦3cm、横4cm、高さ12cmの直方体の対角線は何cm？（数字だけ）',['13','13cm'],'√(9＋16＋144)＝√169＝13。'],
['f','底面の半径6cm、母線10cmの円すいの体積は？（○π の形で）',['96π','96πcm3','96πcm³'],'高さは √(100−36)＝8。{1/3}×36π×8＝96π。'],
['e','円すいを、高さのちょうど半分の所で底面に平行に切った。下側の立体の体積は、もとの円すいの何倍？ 理由も書こう。','切り取った上の小さい円すいは、もとの円すいと相似。','上の小さい円すいはもとの円すいと相似で、相似比は1：2。体積比は1³：2³＝1：8だから、上の円すいはもとの {1/8} 倍。下側は 1−{1/8}＝{7/8} 倍。',['相似比1：2 を書いた','体積比を3乗で1：8とした','全体から引いて {7/8} を出した']],
['e','AB＝5cm、BC＝3cm、高さ4cmの直方体がある。頂点Aから側面を通り、辺BFを横切って頂点Gまで糸をかける。いちばん短い糸の長さを、考え方も書いて求めよう。','となり合う2つの側面を、1枚の長方形に広げる。','糸が通る2つの側面を広げると、縦4cm、横5＋3＝8cmの長方形になる。最短の糸はその対角線だから、長さは √(8²＋4²)＝√80＝4√5（cm）。',['2つの側面を展開図に広げた','「直線（対角線）が最短」と書いた','4√5 cm が出た'],'cub']]},
{id:'m7',s:'数学',t:'確率とデータ',w:'四分位範囲と箱ひげ図は、令和8年度の茨城で理解不足と指摘された。',q:[
['c','大小2つのさいころを投げるとき、目の和が9以上になる確率は？',['{1/4}','{5/18}','{1/3}','{5/36}'],1,'9は4通り、10は3通り、11は2通り、12は1通り。合計10通り。{10/36}＝{5/18}。'],
['c','四分位範囲の求め方は？',['最大値−最小値','第3四分位数−第1四分位数','中央値−第1四分位数','平均値−中央値'],1,'箱の長さが四分位範囲。最大値−最小値は「範囲」。'],
['f','赤玉2個、白玉3個から同時に2個取り出す。少なくとも1個が赤である確率は？（a/b の形で）',['7/10'],'2個の選び方は10通り。2個とも白は3通り。1−{3/10}＝{7/10}。'],
['f','データ 3、5、6、8、9、11、14、20 の四分位範囲は？',['7'],'前半の中央値は5.5、後半の中央値は12.5。12.5−5.5＝7。'],
['e','図は、A組とB組が1か月に読んだ本の数の箱ひげ図。「B組のほうがよく読んでいる」といえる理由を、中央値を使って説明しよう。','中央値は「ちょうど真ん中」。半分以上の人がどうなっている？','中央値はA組が5冊、B組が7冊で、B組のほうが大きい。B組では半分以上の人が7冊以上読んでいるが、A組で半分以上といえるのは5冊以上だから、B組のほうがよく読んでいる傾向がある。',['中央値の5冊と7冊を比べた','「半分以上の人が」と意味まで書いた'],'box'],
['e','同じ図から「B組の平均値はA組より大きい」といい切れる？ 理由も書こう。','箱ひげ図から読める5つの数に、平均値は入っている？','いい切れない。箱ひげ図から分かるのは、最小値、第1四分位数、中央値、第3四分位数、最大値で、一人ひとりの冊数や合計は分からないから。',['「いい切れない」と答えた','合計や1人ずつの値が分からないと書いた'],'box']]},
{id:'m8',s:'数学',t:'規則性と動く点',w:'点の回転は令和8年度の茨城で解答状況がよくなかった所。会話文や表と組み合わせて出やすい。',q:[
['c','1辺にn個ずつ、正方形の形に碁石を並べる（中は空）。碁石は全部で何個？',['4n個','4n−4個','n²個','4n＋4個'],1,'4辺でn個ずつ数えると、4つの角を2回数える。4n−4。'],
['c','点(3, 1)を、原点を中心に180°回転させた点は？',['(1, 3)','(−3, 1)','(−3, −1)','(−1, 3)'],2,'180°回転では、x座標もy座標も符号が変わる。'],
['f','点(3, 1)を、原点を中心に反時計回りに90°回転させた点は？「(x,y)」の形で。',['(-1,3)','-1,3'],'右に3、上に1 → 上に3、左に1。(−1, 3)。方眼にかいて確かめよう。'],
['f','1、4、7、10、… と並ぶ数の、n番目をnの式で表すと？',['3n-2','-2+3n'],'3ずつ増えるので3nが土台。1番目が1になるように2を引く。'],
['e','碁石の数が 4n−4 になる理由を、「2回数える」という言葉を使わずに、別の数え方で説明しよう。','1辺を (n−1)個ずつのかたまりに分けてみよう。','1つの辺について、片方の角をのぞいた (n−1)個を1組とすると、正方形のまわりは同じ組が4つに、重なりなく分けられる。だから 4(n−1)＝4n−4（個）。',['(n−1)個の組に分けた','4組あることを書いた','4(n−1)＝4n−4 と結んだ']],
['e','1辺6cmの正方形ABCDの辺の上を、点PがA→B→Cと毎秒1cmで動く。x秒後の△APDの面積をy cm²とする。PがBC上にあるとき、yがいつも18になる理由を説明しよう。','底辺をADにすると、高さはどこ？','底辺をADとすると6cmで変わらない。PがBC上にあるとき、AD∥BCだから、Pから直線ADまでの高さはいつも6cm。よって y＝{1/2}×6×6＝18 で一定である。',['底辺をAD（6cm）とした','AD∥BCだから高さが一定と書いた','{1/2}×6×6＝18 を書いた']]]},

{id:'e1',s:'英語',t:'時制と不規則動詞',w:'said、bought などのつづりミスは、書ければ確実に取れる点。',q:[
['c','He ( ) "Thank you" to me yesterday.',['sayed','said','says','saying'],1,'say の過去形は said。読み方は「セッド」。sayed とは書かない。'],
['c','My sister ( ) soccer every Sunday.',['play','playing','plays','is play'],2,'主語が3人称単数で、習慣を表す現在の文。plays。'],
['f','buy の過去形をつづりで書こう。',['bought'],'bought。bring は brought、think は thought。-ought の仲間でまとめよう。'],
['f','「彼は昨日、宿題をしませんでした。」 He ( )( ) his homework yesterday. ( )に入る2語は？',["didn't do",'did not do'],"過去の否定は didn't＋動詞の原形。「する」の do も必要。"],
['e','"Did he went to the park?" はどこがまちがい？ 正しい文と理由を書こう。','過去を表しているのは、どの語？','正しくは Did he go to the park?。Did が過去を表しているので、そのあとの動詞は原形の go にする。',['正しい文 Did he go to the park? を書いた','Didのあとは原形、と理由を書いた']],
['e','昨日したことを、過去形を使って英語2文で書こう。','いつ・どこで・だれと、を足すと長くなる。','I went to the library with my friend yesterday. We studied math for two hours.',['2文とも過去形になっている','主語と動詞がそろっている','大文字で始めてピリオドで終えた']]]},
{id:'e2',s:'英語',t:'現在完了と受け身',w:'整序と書きかえの定番。日本語で訳すだけでなく「なぜその形か」まで。',q:[
['c','I have lived here ( ) 2020.',['for','since','in','from'],1,'since は始まった時、for は期間の長さ。'],
['c','This book ( ) by many people.',['reads','is reading','is read','has read'],2,'「読まれる」ので be動詞＋過去分詞。read の過去分詞は read（レッド）。'],
['f','「私は京都に行ったことが一度もない。」 I have never ( ) to Kyoto.',['been'],'経験は have been to〜。'],
['f','People speak English in many countries. を、English で始まる受け身の文にしよう。',['english is spoken in many countries','english is spoken in many countries by people'],'English is spoken in many countries.。speak–spoke–spoken。'],
['e','She has been to Canada. と She has gone to Canada. の意味のちがいを説明しよう。','今、彼女はどこにいる？','has been to は「行ったことがある」という経験で、今はもどってきている。has gone to は「行ってしまった」で、今はカナダにいる（ここにいない）。',['been は経験だと書いた','gone は今ここにいないと書いた']],
['e','I have finished my homework yesterday. がまちがいである理由を説明し、正しい文に直そう。','現在完了は「過去と今のつながり」を表す。','現在完了は今とつながる形なので、yesterday のように過去の一点をはっきり示す語とはいっしょに使えない。正しくは I finished my homework yesterday.',['yesterday といっしょに使えないと書いた','過去形の正しい文を書いた']]]},
{id:'e3',s:'英語',t:'不定詞と動名詞',w:'整序・英作文のどちらでも使う形。理由や目的が書けるようになる。',q:[
['c','We enjoyed ( ) with our friends.',['to talk','talk','talking','talked'],2,'enjoy、finish、stop（〜するのをやめる）のあとは -ing。'],
['c',"I'm thirsty. I want something ( ).",['drink','to drink','drinking','drank'],1,'「飲むための何か」。something to drink。'],
['f','「毎日英語を勉強することは大切だ。」 It is important ( )( ) English every day. 2語で。',['to study','to learn'],'It is … to〜。It は形だけの主語で、本当の主語は to 以下。'],
['f','並べかえよう：help / I / to / me / you / want（「あなたに手伝ってほしい」）',['i want you to help me'],'want＋人＋to〜 で「人に〜してほしい」。'],
['e','He stopped to talk. と He stopped talking. のちがいを説明しよう。','to〜 は目的、-ing は「〜すること」。','He stopped to talk. は「話すために立ち止まった」。He stopped talking. は「話すのをやめた」。to talk は目的を表し、talking は stopped の目的語になっている。',['2つの訳を正しく書いた','to talk は目的だと書いた']],
['e','Why do you study English? に、英語2文で答えよう。1文は to＋動詞の原形 を使うこと。','To〜. か I study English to〜. で始める。2文目で具体的に。','I study English to talk with people from other countries. I want to work abroad in the future.',['to＋動詞の原形を使った','2文目で理由がくわしくなっている','つづりと大文字を見直した']]]},
{id:'e4',s:'英語',t:'名詞を後ろから説明する形',w:'長文で「主語が長い文」を読むカギ。関係代名詞と分詞。',q:[
['c','The boy ( ) is running over there is Ken.',['which','who','whose','he'],1,'人を説明し、すぐ後ろに動詞がくるので who。'],
['c','The picture ( ) by Ken is beautiful.',['took','taking','taken','was taken'],2,'「ケンによって撮られた写真」。過去分詞が後ろから名詞を説明する。'],
['f','I have a friend ( ) lives in Canada. 1語で。',['who','that'],'人＋who＋動詞。that でも正しい。'],
['f','並べかえよう：book / is / bought / this / I / yesterday / the（「これは私が昨日買った本です」）',['this is the book i bought yesterday'],'the book のあとに「主語＋動詞」をそのまま置く。that が省略された形。'],
['e','The bag that I bought last week is expensive. の主語と動詞はどれ？ 意味も書こう。','that からどこまでが bag の説明？','that I bought last week が The bag を説明している。文の主語は The bag（that I bought last week までのかたまり）、動詞は is。意味は「私が先週買ったかばんは高い」。',['説明部分が last week までだと分かった','動詞を is とした','意味を正しく書いた']],
['e','I know a girl. She can speak French. を、関係代名詞を使って1文にし、その語を選んだ理由も書こう。','She が指しているのは？ 文の中での役目は？','I know a girl who can speak French.。a girl は人で、2文目の主語 She の代わりをするので who を使う。',['1文に正しくまとめた（She を残していない）','人で主語の役目だから who、と書いた']]]},
{id:'e5',s:'英語',t:'間接疑問・仮定法・比較',w:'語順のまちがいが多い所。仮定法は中3の範囲。',q:[
['c',"I don't know ( ).",['where does he live','where he lives','where he live','he lives where'],1,'文の中に入った疑問文は「疑問詞＋主語＋動詞」。'],
['c','If I ( ) a bird, I could fly to you.',['am','be','were','will be'],2,'今の事実とちがう仮定。be動詞は were がふつう。'],
['f','Mt. Fuji is ( )( ) mountain in Japan.（high を使って2語で）',['the highest'],'最上級は the＋-est。in のあとは場所や集団。'],
['f','並べかえよう：when / you / she / do / come / know / will（「彼女がいつ来るか知っていますか」）',['do you know when she will come'],'when のあとは she will come。will she にしない。'],
['e','If I were you, I would talk to the teacher. で、主語が I なのに were を使う理由を説明しよう。','「もし私があなただったら」は本当に起こる？','「私があなたである」ことは事実ではない仮定だから、仮定法過去を使う。仮定法過去では、今のことでも動詞を過去形にして、be動詞は主語が I でも were を使う。',['事実ではない仮定だと書いた','今のことでも過去の形を使うと書いた']],
['e','夏と冬のどちらが好きかを、比較の形と理由を使って、英語2文で書こう。','I like A better than B.　That is because〜.','I like summer better than winter. I can swim in the sea with my family in summer.',['better than を使った','2文目が理由になっている','つづりと大文字を見直した']]]},
{id:'e6',s:'英語',t:'長文と要約',w:'山梨県の令和8年度は、要約の完成の正答率が21.5%と0.3%。「一文ずつ訳す」から「まとめる」へ。',p:PASSAGE,q:[
['c','Why did the woman want to fix the clock?',['Because it was very expensive.','Because a new clock was not sold.','Because it had memories of her mother.','Because Haruto asked her to fix it.'],2,'母からもらった時計で、音を聞くと母の声が聞こえる、という部分。'],
['c','How did Haruto change after that day?',['He started to buy new things.','He thinks about the stories of old things.','He stopped going to the shop.','He learned how to fix clocks.'],1,'前は「古い物は役に立たない」。今は捨てる前に「物語があるか」と聞く。'],
['f','How long did his grandfather work on the clock? 3語で答えよう。',['for three days','three days'],'For three days.。How long には期間で答える。'],
['f','要約：Haruto learned that old things can have important ( ). 1語で。',['stories','memories','story','memory'],'本文の story を複数形に。memories でも意味が合う。'],
['e','ハルトの考えは、どのように変わった？ 日本語50字くらいで書こう。','「はじめは〜と思っていたが、〜を聞いて、〜と考えるようになった」の型。','古い物は役に立たないと思っていたが、女性の話を聞いて、物には持ち主の思い出があると考えるようになった。',['変わる前の考えを書いた','きっかけを書いた','変わった後の考えを書いた']],
['e','Do you have something important to you? What is it, and why? 英語20語以上で書こう。','物 → いつ・だれから → なぜ大切か、の順。','Yes, I do. My old baseball glove is important to me. My father gave it to me when I was eight. I remember our practice when I use it.',['大切な物を1つに決めて書いた','理由が書いてある','20語以上ある'],null,[20,0]]]},
{id:'e7',s:'英語',t:'条件つき英作文',w:'山梨県の令和8年度の35〜50語の英作文は、満点が10.6%。型を持っている人が強い。',q:[
['c','意見を書く英作文で、最初に書くとよいのは？',['理由','自分の意見','具体例','感想'],1,'意見 → 理由 → 具体例 → まとめ。採点する人に伝わる順番。'],
['c','I think we should read more books. ( ), we can learn new words from them.',['But','However','For example','Because'],2,'あとが具体例なので For example。Because は文と文をつなぐ語なので、ここでは使えない。'],
['f',"「2つ理由があります。」 I ( ) two reasons. 1語で。",['have'],'I have two reasons. は、英作文でそのまま使える。'],
['f','「そう思います。なぜなら〜だからです」 I think so ( ) it is fun. 1語で。',['because'],'because のあとは「主語＋動詞」。'],
['e','会話に合う疑問文を1つ書こう。　A: I saw a great movie yesterday.　B: (　　　)　A: It was about a girl who becomes a scientist.','Aの2つ目の発言が「答え」。何を聞かれた？','What was it about? （What kind of movie was it? でもよい）',['Aの答えにつながる疑問文になっている','過去の形になっている','「?」を付けた']],
['e','「学校に新しくつくるなら、どんな部活がよいか」を、35語以上50語以内の英語で書こう。','I want to make 〜 club. / I have two reasons. / First,〜 / Second,〜','I want to make a cooking club. I have two reasons. First, we can learn how to make healthy food. Second, we can use vegetables from Ibaraki and talk about local farms. I hope many students will enjoy it.',['意見 → 理由の順になっている','理由が具体的','語数が35〜50に入っている','三単現・過去形・複数形を見直した'],null,[35,50]]]},

{id:'k1',s:'国語',t:'古文・敬語と記述',w:'令和8年度の平均は62.6点で5教科でいちばん高い。落とさず、記述で差をつける。',q:[
['c','古文の「いとをかし」の意味は？',['とてもおかしくて笑える','とても趣がある','少し変だ','とても悲しい'],1,'いと＝とても、をかし＝趣がある。'],
['c','「やうやう」を現代仮名遣いに直すと？',['やおやお','ようよう','やうよう','よおよお'],1,'「au」は「ô」と読む。やう→よう。'],
['f','「けふ」を現代仮名遣いで書こう。（ひらがな）',['きょう'],'けふ→きょう（今日）。「eu」は「yô」。'],
['f','「先生が来る」の「来る」を尊敬語にしよう。',['いらっしゃる','おいでになる','お見えになる','来られる','いらっしゃいます'],'相手の動作を高めるのが尊敬語。「参る」は自分の動作に使う謙譲語。'],
['e','「失敗を記録する人は伸びる。記録すれば、同じ失敗を避ける手がかりが残るからだ。」筆者が記録をすすめる理由を、30字以内で書こう。','理由を聞かれたら、文末は「〜から。」','同じ失敗を避ける手がかりが残り、成長につながるから。',['「手がかりが残る」を入れた','文末を「〜から。」にした','30字以内におさめた']],
['e','「中学生にスマートフォンは必要か」について、意見を100字くらいで書こう。','意見1文 → 理由・体験2文 → まとめ1文。','私は必要だと考える。部活動の帰りが遅くなった日、家族にすぐ連絡できて安心した経験があるからだ。ただし、使いすぎると睡眠が減るため、家で時間を決めて使うことが大切だと思う。',['最初に意見を書いた','体験や具体例がある','反対の立場や条件にもふれた','話し言葉を使っていない']]]},
{id:'r1',s:'理科',t:'計算と実験の説明',w:'令和8年度の平均は45.6点で5教科でいちばん低い。伸びしろが大きい教科。',q:[
['c','水80gに食塩20gをとかした。質量パーセント濃度は？',['20%','25%','16%','80%'],0,'20÷(80＋20)×100＝20。水だけで割らない。'],
['c','電熱線に6Vの電圧を加えたら2Aの電流が流れた。抵抗は？',['12Ω','3Ω','{1/3}Ω','8Ω'],1,'抵抗＝電圧÷電流＝6÷2＝3。'],
['f','同じ電熱線で消費する電力は何W？（数字だけ）',['12','12w'],'電力＝電圧×電流＝6×2＝12。'],
['f','水を電気分解したとき、陰極から出る気体は？',['水素','h2'],'陰極は水素、陽極は酸素。体積の比は2：1。'],
['e','光合成の実験で、植物を入れない試験管も用意するのはなぜ？','「ちがう条件は1つだけ」。','結果のちがいが植物のはたらきによるものだと確かめるため。植物以外の条件を同じにして比べる（対照実験）。',['「植物のはたらきによる」と書いた','ほかの条件が同じだと書いた']],
['e','空気中の水蒸気の量が変わらないとき、気温が下がると湿度が上がる理由を説明しよう。','湿度＝水蒸気量÷飽和水蒸気量×100。','気温が下がると飽和水蒸気量が小さくなる。水蒸気の量は変わらないので、飽和水蒸気量に対する割合である湿度は高くなる。',['飽和水蒸気量が小さくなると書いた','水蒸気量が同じなので割合が上がると書いた']]]},
{id:'s1',s:'社会',t:'用語と理由の記述',w:'令和8年度の平均は58.15点。用語だけでなく「なぜ」を書けるかが高得点の分かれ目。',q:[
['c','東南アジアの国々が、経済や政治で協力するためにつくった組織は？',['EU','ASEAN','APEC','OPEC'],1,'東南アジア諸国連合＝ASEAN。EUはヨーロッパ連合、OPECは石油輸出国機構。'],
['c','裁判所が、法律が憲法に違反していないかを審査する権限は？',['国政調査権','違憲審査権','弾劾裁判','国民審査'],1,'違憲審査権（違憲立法審査権）。最高裁判所は「憲法の番人」と呼ばれる。'],
['f','日本国憲法では、国会は「国の唯一の( )機関」。漢字2字で。',['立法'],'立法＝国会、行政＝内閣、司法＝裁判所。'],
['f','1603年に征夷大将軍になり、江戸幕府を開いた人物は？',['徳川家康','家康'],'徳川家康。1600年の関ヶ原の戦いのあと。'],
['e','衆議院の優越が認められている理由を説明しよう。','任期と解散に注目。','衆議院は参議院より任期が短く、解散もあるため、国民の意見をより反映しやすいと考えられているから。',['任期が短い・解散がある、を書いた','国民の意見を反映しやすい、と書いた']],
['e','茨城県で、東京向けの野菜づくりがさかんな理由を説明しよう。','大消費地との距離。新鮮さと輸送費。','大消費地である東京に近く、野菜を新鮮なうちに、輸送にかかる時間と費用をおさえて出荷できるから（近郊農業）。',['東京（大消費地）に近いと書いた','新鮮さ、または輸送費にふれた']]]},
// ---- その先（高校入試のあと。東大・京大の二次試験につながる先どり）。nx:1 は入試前の「きょうの10問」には出ない ----
{id:'n1',nx:1,s:'数学',t:'整数と論証',w:'高校入試の「文字で説明」の続き。京大がよく問う、筋道を立てて証明する力の入口。',q:[
['c','整数nが3の倍数でないとき、n²を3で割った余りは？',['0','1','2','1か2のどちらか'],1,'n＝3k＋1 なら n²＝3(3k²＋2k)＋1。n＝3k＋2 なら n²＝3(3k²＋4k＋1)＋1。どちらも余り1。'],
['c','「x²＝4 ならば x＝2」は正しい？',['正しい','正しくない。反例は x＝−2','正しくない。反例は x＝0','正しくない。反例は x＝4'],1,'正しくないことを示すには、条件に合うのに結論に合わない例（反例）を1つ出せばよい。x＝−2 は x²＝4 だが x＝2 ではない。'],
['f','nがどんな整数でも、n³−n は必ずある整数の倍数になる。あてはまる最大の正の整数は？',['6','6の倍数'],'n³−n＝(n−1)n(n＋1) は連続する3つの整数の積。2の倍数と3の倍数を必ずふくむので6の倍数。n＝2 のとき6だから、これが最大。'],
['f','「nが偶数」ではないことを示したい。nは整数kを使って何と表せる？',['2k+1','2k-1','n=2k+1'],'偶数でない整数は奇数だから 2k＋1。「〜でない」を式で表すのが論証の第一歩。'],
['e','「整数の2乗を3で割った余りは、2にならない」ことを証明しよう。','整数を3で割った余りで3つに分ける。','すべての整数nは、整数kを使って 3k、3k＋1、3k＋2 のどれかで表せる。(3k)²＝3×3k²、(3k＋1)²＝3(3k²＋2k)＋1、(3k＋2)²＝3(3k²＋4k＋1)＋1。よって余りは0か1で、2にはならない。',['すべての整数を3つに分けた','3つとも計算した','余りが0か1だけだと結んだ']],
['e','√2 が無理数であることを、背理法で証明しよう。「偶数の2乗だけが偶数になる」ことは使ってよい。','√2＝{p/q}（これ以上約分できない分数）と仮定して、矛盾を見つける。','√2 が有理数だと仮定すると、√2＝{p/q}（p、qは1以外の公約数をもたない自然数）と表せる。2乗して p²＝2q²。p²が偶数だからpも偶数で、p＝2r とおける。4r²＝2q² より q²＝2r² となり、qも偶数。p、qがどちらも偶数になり、1以外の公約数をもたないことに矛盾する。よって √2 は無理数である。',['「有理数と仮定」から始めた','約分できない分数とおいた','p、qがどちらも偶数になることを示した','矛盾、と書いて結んだ']]]},
{id:'n2',nx:1,s:'数学',t:'二次関数と場合分け',w:'y＝ax² の続き。文字が入ったときに、もれなく場合分けする力は大学入試の土台。',q:[
['c','y＝x²−4x＋7 のグラフの頂点は？',['(2, 3)','(−2, 3)','(4, 7)','(2, 7)'],0,'y＝(x−2)²＋3 と変形（平方完成）。頂点は(2, 3)。'],
['c','y＝x²−4x＋7 で、0≦x≦3 のときの最大値は？',['3','4','7','16'],2,'頂点は x＝2 で最小。軸から遠いほう、x＝0 のとき最大で7。x＝3 のときは4。'],
['f','x²−6x＋11＝(x−3)²＋k のとき、kは？',['2','k=2'],'(x−3)²＝x²−6x＋9 だから、残りは2。'],
['f','x＋{1/x}＝3 のとき、x²＋{1/x²} の値は？',['7'],'両辺を2乗すると x²＋2＋{1/x²}＝9。よって7。'],
['e','aを定数とする。y＝x²−2ax＋3（0≦x≦2）の最小値を、aの値で場合分けして求めよう。','頂点のx座標はa。範囲の左・中・右のどこにある？','y＝(x−a)²＋3−a² で、軸は x＝a。a＜0 のとき、x＝0 で最小値3。0≦a≦2 のとき、x＝a で最小値 3−a²。a＞2 のとき、x＝2 で最小値 7−4a。',['平方完成して軸 x＝a を出した','3つに、もれなく分けた','それぞれの最小値が合っている']],
['e','a＞0、b＞0 のとき、a＋b≧2√(ab) を証明しよう。等号が成り立つ場合も書こう。','左辺−右辺を、何かの2乗にする。','a＋b−2√(ab)＝(√a)²−2√a√b＋(√b)²＝(√a−√b)²≧0。よって a＋b≧2√(ab)。等号が成り立つのは √a＝√b、つまり a＝b のとき。',['左辺−右辺を計算した','2乗の形にして0以上と示した','等号は a＝b のとき、と書いた']]]},
{id:'n3',nx:1,s:'英語',t:'英文を正確に訳す',w:'京大の英語は、令和8年度も大問Iに和訳が2題。関係代名詞の単元がそのまま土台になる。',q:[
['c','What matters is not how much you read but how deeply you think. の主語は？',['What','What matters','how much you read','you'],1,'What matters（大切なこと）がひとかたまりで主語。not A but B で「AではなくB」。'],
['c','It is not until we lose something that we realize its value. の意味は？',['失う前に、その価値に気づく','失って初めて、その価値に気づく','失っても、その価値に気づかない','失わなければ、価値がある'],1,'It is not until A that B は「Aして初めてBする」。'],
['f','「学べば学ぶほど、どれほど知らないかに気づく。」 The more you learn, the ( ) you realize how little you know. 1語で。',['more'],'The＋比較級〜, the＋比較級… で「〜するほど…」。'],
['f','I know the reason ( ) she left early. 1語で。',['why'],'理由を説明する関係副詞 why。場所は where、時は when。'],
['e','和訳しよう：The ability to ask good questions, which many people believe is a natural talent, can be improved by anyone who is willing to admit what they do not understand.','主語は The ability、動詞は can be improved。間の which〜 は説明。','よい質問をする力は、生まれつきの才能だと多くの人が信じているが、自分が理解していないことを進んで認める人ならだれでも伸ばすことができる。',['主語「よい質問をする力は」と動詞「伸ばすことができる」がつながっている','which many people believe is〜 を訳した','what they do not understand を「理解していないこと」と訳した']],
['e','英語にしよう：「失敗から学べる人は、失敗をおそれる人よりも遠くまで行ける。」','People who〜 を主語にする。比較は further。','People who can learn from their mistakes can go further than those who are afraid of making mistakes.',['People who〜 で主語をつくった','比較の形になっている','be afraid of のあとを名詞か -ing にした']]]},
{id:'n4',nx:1,s:'英語',t:'要約と意見',w:'東大の英語で長く出ている日本語要約の練習。高校入試の「要約の完成」の続き。',p:PASSAGE2,q:[
['c','この文章の中心になる考えは？',['退屈なときはスマホを使うとよい','何もしない時間には、考えが生まれる役割がある','退屈は必ずすばらしい発想を生む','研究者はよく退屈している'],1,'however のあとに筆者のいいたいことが来やすい。3つ目は本文で「いつもではない」と打ち消されている。'],
['c','This does not mean that〜 の文は、どんな働きをしている？',['新しい話題に変える','前の内容をいいすぎないように、条件をつける','具体例を出す','結論をくり返す'],1,'「だからといって〜というわけではない」。要約では、こうした補足は短くするか省く。'],
['f','本文中で「（心が）さまよう」を表す1語は？',['wander'],'their minds begin to wander。wonder（不思議に思う）とつづりを区別しよう。'],
['f','a waste of time の意味を日本語で。',['時間のむだ','時間の無駄','時間のムダ','時間の浪費'],'waste＝むだ。a waste of money なら「お金のむだ」。'],
['e','本文の要旨を、70〜80字の日本語でまとめよう。','一般の考え → 筆者の主張 → 理由 → 結論。例や補足は削る。','退屈は時間の無駄と思われがちだが、心が自由に動き、記憶と課題が結びついて発想が生まれることもあるため、空いた時間を埋めず静かに過ごす価値がある。',['「ふつうの考え」との対比がある','発想が生まれる理由を書いた','空いた時間を埋めないという結論がある','70〜80字におさまった']],
['e','Should students have time to do nothing every day? 自分の意見を、60語以上80語以内の英語で書こう。','賛成か反対か → 理由 → 自分の体験 → まとめ。','I think students should have some time to do nothing every day. We are always busy with classes, club activities, and homework, so we have little time to think about ourselves. Last month, I walked home without looking at my phone and suddenly found the answer to a difficult math problem. Quiet time may look useless, but it helps us understand our own ideas and start again with a fresh mind.',['賛成か反対かを最初に書いた','理由と体験がつながっている','語数が60〜80に入っている','時制と三単現を見直した'],null,[60,80]]]},
{id:'n5',nx:1,s:'英語',t:'ハイレベル長文 ローマのコンクリート',w:'科学のニュースで話題になったテーマを、入試より少し上の英語で書いた長文。わからない語があっても、前後から意味を考えながら読もう。',p:PASSAGE3,q:[
['c','この文章で、いちばん伝えたいことは？',['ローマのコンクリートは、熱いうちに混ぜたことで自分でひびを直すしくみがあったかもしれない','ローマ人は、コンクリートの中に鉄を入れて丈夫にした','今のコンクリートのほうが、ローマのものよりずっと長もちする','白い粒は、混ぜ方が下手だった証拠だとわかった'],0,'1段落目の問い「Why did the Romans do better?」に、2・3段落目が答えている。however のあとが筆者の言いたいこと。'],
['c','2023年より前、多くの科学者は白い粒をどう考えていた？',['ていねいに混ぜた証拠','混ぜ方がいいかげんだったしるし','あとから人が入れた飾り','ひびを直すための薬'],1,'Many of them thought the lumps were simply a sign of careless mixing. の部分。careless＝不注意な。'],
['f','本文中で「修理（の）」の意味で使われている1語は？',['repair'],'a hidden repair kit＝かくれた修理セット。heal（治る）も近い意味の語。'],
['f','パンテオンができたのは、だいたい何年？（数字だけ）',['128','about 128','128ce','about 128 ce'],'finished in about 128 CE。CE は西暦のこと。'],
['e','白い粒が、どのようにしてコンクリートのひびを直すのかを、日本語50〜70字で説明しよう。','3段落目。ひび → 水 → 石灰 → 新しい鉱物、の順。','小さなひびが白い粒まで届いて水が入ると、粒の石灰が反応して新しい鉱物ができ、それがひびをうめるので、コンクリートが自分で直る。',['ひびが粒に届き水が入ると書いた','石灰が反応して新しい鉱物ができると書いた','その鉱物がひびをうめると書いた','50〜70字におさめた']],
['e','Should we build things that last a long time, even if they cost more? 自分の意見を、英語40〜60語で書こう。','賛成か反対か → 理由 → 例 → まとめ。','I think we should build things that last a long time. If a bridge or a school lasts for many years, we do not have to build it again, so we can save money and energy in the end. It also produces less carbon dioxide, which is good for the earth.',['賛成か反対かを最初に書いた','理由が具体的','40〜60語におさめた','時制と三単現を見直した'],null,[40,60]]]},
{id:'n6',nx:1,s:'英語',t:'ハイレベル長文 水星へ向かう2機',w:'宇宙のニュースで話題になったテーマを、入試より少し上の英語で書いた長文。数字や年に注意して読もう。',p:PASSAGE4,q:[
['c','水星に行くのが難しい理由として、本文に合うものは？',['太陽に向かうと速くなりすぎるので、何度もスピードを落とす必要があるから','水星には重力がまったくないから','水星は地球からいちばん遠い惑星だから','ヨーロッパと日本の宇宙船は小さすぎるから'],0,'A spacecraft that travels toward the Sun keeps speeding up, so it must slow down again and again. の部分。so の前が理由。'],
['c','本文の内容と合うものは？',['Mio は日本のJAXAがつくった','宇宙船は水星だけの重力を使って進んだ','2024年の問題で、計画は2年おくれた','水星をまわった探査は、これが初めてだ'],0,'one named Mio, built by JAXA。ほかは「地球・金星・水星の重力」「ほぼ1年」「以前に1つある」で合わない。'],
['f','宇宙船が水星に着くまでに、何年かかった？（数字だけ）',['8','8 years','eight','eight years'],'after a journey of eight years。2018年に出発して2026年に到着。'],
['f','本文中で「（重力が宇宙船を）とらえた」を表す1語は？',['captured'],'Mercury\'s gravity captured the spacecraft。capture＝とらえる。'],
['e','BepiColombo の旅を、日本語60〜80字でまとめよう。','いつ・だれが・どうやって・何があって・どうなった。','2018年にヨーロッパと日本が打ち上げた2機の宇宙船は、惑星の重力を使いながら進み、電力の問題で到着が遅れたが、2026年11月に水星の軌道に入った。',['打ち上げた年と国を書いた','重力を使って進んだことを書いた','おくれた理由を書いた','2026年に軌道に入ったと書いた']],
['e','Is it worth spending a lot of money to explore other planets? 自分の意見を、英語40〜60語で書こう。','Yes / No → 理由を2つ → まとめ。','Yes, I think it is worth it. First, we can learn how planets like the earth were made. Second, new technology for space is often used in our daily lives later. Space missions also show that countries can work together, like Europe and Japan did.',['Yes か No かをはっきり書いた','理由を2つ書いた','40〜60語におさめた','つづりと大文字を見直した'],null,[40,60]]]},
{id:'n7',nx:1,s:'英語',t:'ハイレベル長文 森の小屋で考えたこと',w:'歴史や文化のテーマを、入試より少し上の英語で書いた長文。筆者が最後に問いかけていることをつかもう。',p:PASSAGE5,q:[
['c','ソローが池のそばで暮らした理由として、本文に合うものは？',['人が本当に必要なものは何かを知りたかったから','人と会うのがきらいだったから','町に住むお金がなかったから','本を売って有名になりたかったから'],0,'He wanted to find out what a person really needs. の部分。「人がきらいだったからではない」と前の文で打ち消している。'],
['c','本文の内容と合うものは？',['小屋にいる間も、友だちがよく訪ねてきた','ソローは森で10年くらい暮らした','『ウォールデン』は出てすぐによく売れた','ソローはお金の記録をつけなかった'],0,'Friends often visited him。ほかは「約2年」「最初は売れなかった」「記録をつけた」で合わない。'],
['f','『ウォールデン』が出版されたのは何年？（数字だけ）',['1854'],'was published in 1854。1845年は小屋を建てた年なので注意。'],
['f','本文中で「（言葉を）引用する」の意味で使われている1語は？',['quote'],'people ... still quote it。今でも本の言葉が引用されている、という意味。'],
['e','筆者が最後の段落で読者に投げかけている問いを、日本語40〜60字で書こう。','最後の文の which 〜 and which 〜。','身のまわりの物のうち、本当に必要な物はどれで、みんなが持っているからというだけで持っている物はどれか、という問い。',['「本当に必要な物」を書いた','「みんなが持っているから持っている物」を書いた','問いの形で終えた']],
['e','What is one thing you have that you do not really need? Why do you keep it? 英語40〜60語で書こう。','物 → なぜ必要ないか → それでも持っている理由。','I have a lot of pens that I do not really need. I usually use only two of them, but I keep buying new ones because my friends have cute pens. After reading this story, I want to think more carefully before I buy something.',['物を1つに決めて書いた','必要ない理由と持っている理由を書いた','40〜60語におさめた','時制と三単現を見直した'],null,[40,60]]]},

// ---- 中1・中2の範囲 ----
{id:'a1',s:'数学',t:'正負の数と文字式',w:'全部の計算の土台。符号のミスをゼロにすると、どの大問の点も上がる。',q:[
['c','(−2)³ を計算すると？',['−8','8','−6','6'],0,'−2を3回かける。(−2)×(−2)×(−2)＝−8。'],
['c','−5、3、−1、0 を小さい順に並べると？',['−1、−5、0、3','−5、−1、0、3','0、−1、3、−5','3、0、−1、−5'],1,'負の数は、絶対値が大きいほど小さい。'],
['f','−4² ＋ (−3)² を計算しよう。',['-7'],'−4² は −(4×4)＝−16。(−3)²＝9。合わせて −7。かっこの有無に注意。'],
['f','a＝−2 のとき、3a²−a の値は？',['14'],'3×(−2)²−(−2)＝12＋2＝14。負の数はかっこをつけて代入。'],
['e','「−4²」と「(−4)²」の答えがちがう理由を説明しよう。','2乗しているのは、どの部分？','−4² は4だけを2乗してから負の符号をつけるので −16。(−4)² は −4 全体を2乗するので (−4)×(−4)＝16。2乗がかかる部分がちがうから、答えがちがう。',['2つの答え −16 と 16 を書いた','2乗する部分のちがいを書いた']],
['e','「ある数を2倍して6をたし、それを2でわってから、はじめの数をひくと、いつも3になる」理由を、文字を使って説明しよう。','はじめの数をnとおいて、順番どおりに式をつくる。','はじめの数をnとすると、2倍して6をたすと 2n＋6、2でわると n＋3、はじめの数をひくと n＋3−n＝3。nがどんな数でも3になる。',['はじめの数を文字でおいた','n＋3 まで計算した','nに関係なく3になると書いた']]]},
{id:'a2',s:'数学',t:'一次方程式と比例・反比例',w:'山梨県の令和8年度は、反比例の増え方の問題が正答率53.5%。中1の範囲でも差がつく。',q:[
['c','5x−3＝2x＋9 の解は？',['x＝2','x＝3','x＝4','x＝12'],2,'移項して 3x＝12、x＝4。'],
['c','yはxに反比例し、x＝2のときy＝−6。式は？',['y＝−3x','y＝−{12/x}','y＝{12/x}','y＝−{3/x}'],1,'反比例は xy が一定。2×(−6)＝−12。'],
['f','yはxに比例し、x＝4のときy＝−8。x＝−3のときのyは？',['6','y=6'],'y＝−2x。x＝−3 を入れて y＝6。'],
['f','あめを1人に4個ずつ配ると6個あまり、5個ずつ配ると3個たりない。人数は？（数字だけ）',['9','9人'],'人数をxとすると 4x＋6＝5x−3。x＝9。'],
['e','上のあめの問題で、4x＋6＝5x−3 という式がつくれる理由を説明しよう。','左と右は、それぞれ何の数を表している？','人数をx人とすると、4x＋6 も 5x−3 も、どちらもあめ全部の個数を表している。同じ個数だから等号で結べる。',['xを人数とおいた','両辺が「あめ全部の個数」だと書いた']],
['e','「反比例なら、xが増えるとyは必ず減る」は正しい？ 理由も書こう。','比例定数が負のときを考えよう。','正しくない。たとえば y＝−{6/x} では、x＝1のときy＝−6、x＝2のときy＝−3で、xが増えるとyも増えている。比例定数が負のときは、x＞0の範囲でxが増えるとyも増える。',['正しくないと答えた','比例定数が負の例を出した','実際の値でたしかめた']]]},
{id:'a3',s:'数学',t:'図形の基本と計量',w:'円とおうぎ形、立体の体積は、中3の空間図形の土台になる。',q:[
['c','半径6cm、中心角60°のおうぎ形の面積は？',['6π cm²','12π cm²','2π cm²','36π cm²'],0,'36π×{60/360}＝6π。'],
['c','空間の2直線で、平行でなく、交わりもしない位置関係を何という？',['垂直','ねじれの位置','同位角','対称'],1,'同じ平面上にない2直線。直方体の辺でさがしてみよう。'],
['f','底面の半径3cm、高さ7cmの円柱の体積は？（○π の形で）',['63π','63πcm3','63πcm³'],'9π×7＝63π。'],
['f','半径3cmの球の体積は？（○π の形で）',['36π','36πcm3','36πcm³'],'{4/3}π×3³＝36π。'],
['e','円すいの体積は、底面と高さが同じ円柱の何倍？ 半径3cm・高さ7cmの場合で、体積を求める式もつけて説明しよう。','「すい」の体積には、どんな数をかけた？','円すいの体積は、底面と高さが同じ円柱の {1/3} 倍。円柱は 9π×7＝63π なので、円すいは {1/3}×63π＝21π（cm³）。',['{1/3} 倍と書いた','円柱の63πを使った','21π が出た']],
['e','線分ABの垂直二等分線の上の点は、AとBからの距離が等しい。この性質を使って、3点A、B、Cから等しい距離にある点の見つけ方を説明しよう。','AとBから等しい点の集まりは1本の直線。BとCなら？','線分ABの垂直二等分線と、線分BCの垂直二等分線をかき、その交点をPとする。PはABの線の上にあるから PA＝PB、BCの線の上にあるから PB＝PC。よって PA＝PB＝PC。',['2本の垂直二等分線をかくと書いた','交点をとった','PA＝PB、PB＝PC からまとめた']]]},
{id:'b1',s:'数学',t:'式の計算と説明',w:'中2の「文字で説明」は、高校入試の記述の第一歩。京大の証明問題までつながる。',q:[
['c','8a²b ÷ 2ab を計算すると？',['4a','4ab','4a²','6a'],0,'{8a²b/2ab}＝4a。'],
['c','4x＋2y＝10 を y について解くと？',['y＝−2x＋5','y＝2x＋5','y＝−4x＋10','y＝−2x＋10'],0,'2y＝−4x＋10。両辺を2でわって y＝−2x＋5。'],
['f','3(2x−y)−2(x−4y) を計算しよう。',['4x+5y','5y+4x'],'6x−3y−2x＋8y＝4x＋5y。後ろのかっこの符号に注意。'],
['f','十の位がa、一の位がbの2けたの自然数を、a、bの式で表すと？',['10a+b','b+10a'],'35＝10×3＋5 と同じ。ab と書くとかけ算になってしまう。'],
['e','「連続する3つの整数の和は、3の倍数になる」ことを説明しよう。','まん中の整数をnとすると計算が楽。','nを整数とし、連続する3つの整数を n−1、n、n＋1 とする。和は (n−1)＋n＋(n＋1)＝3n。nは整数だから、3nは3の倍数である。',['3つの整数を1つの文字で表した','和を 3n にした','「nは整数だから」と結んだ']],
['e','「2けたの自然数と、その十の位と一の位を入れかえた数の差は、9の倍数になる」ことを説明しよう。','もとの数は 10a＋b。入れかえた数は？','もとの数の十の位をa、一の位をbとすると、もとの数は 10a＋b、入れかえた数は 10b＋a。差は (10a＋b)−(10b＋a)＝9a−9b＝9(a−b)。a−bは整数だから、9(a−b)は9の倍数である。',['2つの数を文字で表した','9(a−b) の形にした','「a−bは整数だから」と結んだ']]]},
{id:'e10',s:'英語',t:'会話の受け答え',w:'入試のリスニングと会話文によく出る「自然な返事」。まず短く答えて、ひとこと足すのが会話のコツ。',q:[
['c','A: Thank you for helping me with my homework.　B: (　)',["You're welcome.","Yes, I am.","That's too bad.","Me neither."],0,'お礼には You\'re welcome. か No problem.。That\'s too bad. は「それは残念」。'],
['c','A: I lost my wallet yesterday.　B: (　)',["Oh no, that's too bad.","Sounds good!","Here you are.","Nice to meet you."],0,'悪い知らせには That\'s too bad. や I\'m sorry to hear that.。'],
['c','A: Can I use your pen?　B: (　)',["Sure, go ahead.","Yes, I can.","No, I'm not.","You're welcome."],0,'Can I 〜? は「〜してもいい？」。Yes, I can. は自分ができるかを答える形なので合わない。'],
['c','A: How was your weekend?　B: (　)',["It was great. I went to the beach with my family.","Yes, it was.","I'm fine, thank you.","Next weekend."],0,'How was 〜? には感想＋ひとこと。Yes／No では答えない。'],
['f','A: Let\'s go to the movies tomorrow.　B: That sounds (　)! 1語で。',['good','great','fun','nice'],'Sounds good. は「いいね」の決まり文句。'],
['f','A: I like this song.　B: Me (　). I listen to it every day. 1語で。',['too'],'相手と同じ「〜も」は Me too.。否定文に同意するときは Me neither.。']]},
{id:'e11',s:'英語',t:'会話文を読む',w:'友だちどうしの自然な会話。だれが、いつ、どこで、何をするかを整理しながら読もう。',p:DIALOG1,q:[
['c','Why does Emma ask Ken about Saturday?',['She wants him to come with her and her cousin.','She wants to play soccer with him.','She wants him to take pictures for her.','She wants to visit Canada with him.'],0,'Do you want to come with us? の部分。いとこに水戸を案内するのに、さそっている。'],
['c','Why does Ken say "that\'s true"?',['He agrees that the plum flowers won\'t be out yet.','He thinks Kairakuen is far from the station.','He is free in the morning.','He knows Emma\'s cousin.'],0,'直前のエマの言葉「梅の花はまだ咲いていない」に同意している。'],
['f','What time are they going to meet? 数字で（例 2:00）。',['1:30','1:30 pm','13:30','one thirty'],'at one thirty。午前は部活なので、午後1時30分。'],
['f','Ken is free on Saturday (　) lunch. 本文の1語で。',['after'],"I'm free after lunch。午前は soccer practice がある。"],
['c','エマのいとこがアートタワーを気に入りそうな理由は？',['写真をとるのが好きだから','梅の花が好きだから','サッカーが好きだから','水戸駅に近いから'],0,'She loves taking pictures, so she\'ll like it.。so の前が理由。'],
['e','あなたが Ken なら、Emma のさそいに断るとしたら何と言う？ 理由をつけて、英語2文で書こう。','断るときは I\'m sorry, but 〜. ＋理由。','I\'m sorry, but I can\'t go on Saturday. I have to visit my grandmother with my family.',["I'm sorry, but などで、やわらかく断った",'理由を書いた','つづりと大文字を見直した']]]},
{id:'e8',s:'英語',t:'be動詞・一般動詞・疑問詞',w:'英作文の減点は、ここのミスがいちばん多くなりやすい。書けて当たり前にする。',q:[
['c','( ) your brother like music?',['Is','Do','Does','Are'],2,'like は一般動詞、your brother は3人称単数。Does〜？'],
['c','( ) is this bag? — It\'s mine.',['Whose','Who','Where','Which'],0,'「だれのもの？」は Whose。'],
['f',"「彼らは今、サッカーをしているところだ。」 They ( )( ) soccer now. 2語で。",['are playing'],'今している最中は be動詞＋-ing。'],
['f','並べかえよう：often / do / how / tennis / play / you（「どのくらいの回数テニスをしますか」）',['how often do you play tennis'],'回数・頻度は How often。あとは疑問文の語順。'],
['e','He is play tennis every day. のまちがいを直し、理由も書こう。','be動詞と一般動詞は、いっしょに使える？','正しくは He plays tennis every day.。習慣を表す文なので一般動詞だけを使い、主語が3人称単数だから plays にする。',['He plays tennis every day. を書いた','be動詞と一般動詞を並べられないと書いた']],
['e','自分の好きなことを、英語3文で紹介しよう。','何が好きか → いつ・どこで → どう感じるか。','I like cooking. I often cook dinner with my mother on Sundays. It is a lot of fun.',['3文ある','主語と動詞がそろっている','つづりと大文字を見直した']]]},
{id:'e9',s:'英語',t:'助動詞・接続詞・There is',w:'長い文を読むときの目印。会話文や掲示の問題でもよく出る。',q:[
['c','You ( ) to do your homework before dinner.',['must','should','have','can'],2,'後ろに to があるので have to。must や should のあとは to なしの原形。'],
['c','( ) it rains tomorrow, we will stay home.',['If','Because','But','That'],0,'「もし〜なら」。if のあとは、未来のことでも現在形を使う。'],
['f','「机の上に2冊の本がある。」 There ( ) two books on the desk. 1語で。',['are'],'あとの名詞が複数だから are。'],
['f','並べかえよう：was / when / I / home / she / came / cooking（「私が帰ってきたとき、彼女は料理をしていた」She で始める）',['she was cooking when i came home'],'when のあとに「主語＋動詞」。'],
['e',"You must not go there. と You don't have to go there. のちがいを説明しよう。",'禁止と、必要がないこと。',"You must not go there. は「行ってはいけない」という禁止。You don't have to go there. は「行かなくてもよい」で、行く必要がないという意味。行ってもかまわない。",['must not は禁止と書いた',"don't have to は必要がないと書いた"]],
['e','自分の町にあるものを、There is / are を使って英語2文で紹介しよう。','1文目で何があるか、2文目でどんな所か。','There is a big park near my house. Many people enjoy the beautiful cherry blossoms there in spring.',['There is / are の単数・複数が合っている','2文目でくわしく説明した','つづりを見直した']]]},
{id:'k2',s:'国語',t:'言葉のきまりと説明文',w:'文法は覚えれば取れる点。説明文は「接続語」と「指示語」で正解に近づく。',q:[
['c','「花がきれいに咲く」の「きれいに」の品詞は？',['形容詞','形容動詞','副詞','名詞'],1,'いい切りが「きれいだ」になるので形容動詞。「美しい」は形容詞。'],
['c','「雨が降った。( )、試合は行われた。」に入る接続語は？',['だから','しかし','つまり','たとえば'],1,'予想と反対の内容が続くので逆接。'],
['f','「走る」の、「ない」に続く形をひらがなで書こう。（走□ない の形を全部）',['はしらない'],'走ら＋ない。五段活用の未然形。'],
['f','「私は昨日、図書館で本を借りた。」の述語を、そのまま書きぬこう。',['借りた','かりた'],'述語は「どうする」。文の終わりから探す。'],
['e','「便利な道具は時間を生む。しかし、生まれた時間をまた別の作業でうめれば、忙しさは変わらない。」筆者がいいたいことを、40字以内でまとめよう。','「しかし」のあとに、いいたいことが来る。','道具で生まれた時間も、別の作業でうめてしまえば、忙しさは減らないということ。',['「しかし」の後ろの内容を中心にした','生まれた時間の使い方にふれた','40字以内におさめた']],
['e','「知りたい」と「学びたい」のちがいについて、自分の考えを60字くらいで書こう。','自分の体験を1つ思い出してみよう。','「知りたい」は答えが分かれば終わるが、「学びたい」は理由や仕組みまで考え、自分で使えるようになるまで続ける気持ちだと思う。',['2つをくらべている','自分の考えがはっきりしている','文末がそろっている']]]},
{id:'r2',s:'理科',t:'中1・中2の基本と説明',w:'理科は県平均が45.6点。計算と「なぜ」を早く固めた人が強い。',q:[
['c','光が空気中から水中に進むとき、屈折角は入射角とくらべて？',['大きい','小さい','等しい','0になる'],1,'空気→水では、境界の面に垂直な線（法線）に近づくように曲がるので、屈折角のほうが小さい。空気の側の角のほうが、いつも大きい。'],
['c','化学変化の前と後で、全体の質量が変わらないことを何という？',['質量保存の法則','オームの法則','フックの法則','慣性の法則'],0,'原子の組み合わせが変わるだけで、種類と数は変わらない。'],
['f','1200gの物体が、0.04m²の面で床を押している。圧力は何Pa？（100gにはたらく重力を1Nとする。数字だけ）',['300','300pa'],'重力は12N。12÷0.04＝300。'],
['f','マグネシウムを燃やすと、何という物質ができる？',['酸化マグネシウム','mgo'],'マグネシウム＋酸素→酸化マグネシウム。'],
['e','だ液のはたらきを調べる実験で、試験管を約40℃の湯に入れるのはなぜ？','だ液の中の消化酵素がよくはたらく温度は？','だ液にふくまれる消化酵素は、ヒトの体温に近い温度でよくはたらくから。',['消化酵素のはたらきにふれた','体温に近い温度だからと書いた']],
['e','スチールウールを燃やすと質量が増えるのに、木を燃やすと残った物の質量が減るのはなぜ？','酸素がくっつく。では、できた物はどこへ行く？','スチールウールは鉄に酸素が結びついて、固体の酸化鉄になるから、その分質量が増える。木は燃えると二酸化炭素や水蒸気になって空気中に出ていくから、残った物の質量は減る。',['鉄に酸素が結びつくと書いた','気体になって出ていくと書いた']]]},
{id:'s2',s:'社会',t:'中1・中2の地理と歴史',w:'地理と歴史は中2までにほぼ出そろう。今から理由で覚えると、中3が楽になる。',q:[
['c','日本の標準時子午線は東経何度？',['東経120度','東経135度','東経140度','東経150度'],1,'兵庫県明石市などを通る東経135度。'],
['c','鎌倉幕府で、将軍を補佐する「執権」の地位を独占した一族は？',['足利氏','平氏','北条氏','藤原氏'],2,'源氏の将軍が3代でとだえたあと、北条氏が執権政治を行った。'],
['f','東経135度の日本と、経度0度のロンドンの時差は何時間？（サマータイムは考えない。数字だけ）',['9','9時間'],'経度15度で1時間。135÷15＝9。'],
['f','聖武天皇が大仏をつくらせた、奈良にある寺は？',['東大寺'],'仏教の力で国を守ろうとした。'],
['e','瀬戸内の気候で、1年を通して雨が少ない理由を説明しよう。','北と南に、それぞれ何がある？','北の中国山地と南の四国山地にはさまれ、夏も冬も季節風が山地でさえぎられて、しめった空気が届きにくいから。',['中国山地と四国山地を書いた','季節風がさえぎられると書いた']],
['e','江戸幕府が参勤交代を定めたことで、大名にはどんな影響があった？ 説明しよう。','江戸までの行列と、江戸での生活にかかるものは？','大名は1年おきに江戸と領地を行き来し、妻子を江戸に住まわせたため、移動や江戸での生活に多くの費用がかかり、財政の負担が重くなった。',['江戸と領地の往復にふれた','費用の負担が重くなったと書いた']]]},

// ---- 過去問（px:1）。実際の入試の数値と条件を使い、文は書き直したもの。答えと解説は自作 ----
{id:'p1',px:1,s:'数学',t:'入試レベル 中2までで解ける',w:'入試の大問1によく出るレベルを、中2までの内容で作った問題。本番でも、中2の今もう解ける問題がある。',q:[
['c','(−2)³ ＋ 12 ÷ (−3) を計算すると？',['−12','−4','4','12'],0,'累乗が先：(−2)³＝−8。わり算：12÷(−3)＝−4。−8＋(−4)＝−12。'],
['c','4(x−2y)−3(2x−y) を計算すると？',['−2x−5y','−2x−11y','10x−5y','−2x＋5y'],0,'4x−8y−6x＋3y＝−2x−5y。−3 をかけると、−y は ＋3y になる。'],
['c','1つの外角が 40° の正多角形は、正何角形？',['正6角形','正8角形','正9角形','正12角形'],2,'外角の和はいつも360°。360÷40＝9 なので正9角形。'],
['f','りんご3個とみかん5個で620円、りんご1個とみかん2個で220円。りんご1個は何円？（数字だけ）',['140','140円'],'りんごをx円、みかんをy円とすると 3x＋5y＝620、x＋2y＝220。下の式を3倍して 3x＋6y＝660。上の式を引くと y＝40、x＝220−80＝140。'],
['f','大小2つのさいころを投げるとき、出た目の積が奇数になる確率は？（a/b の形で）',['1/4'],'積が奇数になるのは、2つとも奇数のとき。3×3＝9通り。全部で36通りなので {9/36}＝{1/4}。'],
['f','5人の小テストの点は 6、8、x、9、7。平均値が7.6点のとき、xは？（数字だけ）',['8','8点'],'合計は 7.6×5＝38。6＋8＋9＋7＝30 なので x＝8。'],
['e','1冊a円のノートをb冊買い、1000円出したときのおつりをc円とする。cをaとbの式で表し、考え方も書こう。','代金はいくら？ おつり＝出したお金−代金。','代金は a×b＝ab 円。おつりは 出したお金−代金 だから c＝1000−ab。',['代金を ab と表した','おつり＝1000−代金 と考えた','c＝1000−ab と書いた']]]},
{id:'p2',px:1,s:'数学',t:'入試レベル チャレンジ',w:'難しい入試によく出る考え方で作った問題。時間がかかって当然。1問を何日もかけて考えてOK。',q:[
['f','2つの数の和が10、積が21。2つの数のうち、大きいほうは？（数字だけ）',['7'],'1つをxとすると、もう1つは 10−x。x(10−x)＝21 より x²−10x＋21＝0、(x−3)(x−7)＝0。x＝3、7。大きいほうは7。'],
['f','ある池で魚を60匹つかまえて印をつけて放した。数日後に50匹つかまえると、印のついた魚は6匹だった。池の魚はおよそ何匹？（数字だけ）',['500','500匹'],'つかまえた中の印の割合は {6/50}。池全体でも同じ割合と考えて、60÷{6/50}＝500。'],
['f','3枚の硬貨を同時に投げる。少なくとも2枚が表になる確率は？（a/b の形で）',['1/2'],'表裏の出方は全部で8通り。表が2枚は3通り、3枚は1通りで、合わせて4通り。{4/8}＝{1/2}。'],
['f','△ABCで、辺AB上に点D、辺AC上に点Eがあり、DE∥BC。AD＝4cm、DB＝6cm、BC＝15cm のとき、DEは何cm？（数字だけ）',['6','6cm'],'DE∥BC だから △ADE∽△ABC。相似比は AD：AB＝4：10。DE＝15×{4/10}＝6。'],
['e','2けたの自然数Nと、Nの十の位と一の位を入れかえた数Mがある。N＋M が 11 の倍数になることを説明し、N＋M＝121 となるNをすべて求めよう。','十の位をa、一の位をbとすると N＋M は？','N＝10a＋b、M＝10b＋a だから N＋M＝11a＋11b＝11(a＋b)。a＋bは整数なので11の倍数。11(a＋b)＝121 より a＋b＝11。aもbも1〜9なので N＝29、38、47、56、65、74、83、92。',['11(a＋b) を出した','a＋b＝11 を出した','あてはまるNを全部書いた']]]},
{id:'p3',px:1,s:'英語',t:'入試レベル 並べかえと英作文',w:'入試によく出る並べかえと英作文を、中2までの文法で作った問題。',q:[
['c','Thank you ( ) helping me with my homework.',['for','to','of','with'],0,'Thank you for 〜ing で「〜してくれてありがとう」。for のあとは ing の形。'],
['f','並べかえよう：is / to / easy / me / for / it / English / speak　（「私にとって英語を話すのは簡単だ」）',['it is easy for me to speak english'],'It is easy for me to speak English.。It is 〜 for 人 to …。'],
['f','並べかえよう：how / me / tell / to / get / please / the station / to　（「駅への行き方を教えてください」）',['please tell me how to get to the station'],'Please tell me how to get to the station.。how to 〜 で「〜のしかた」。'],
['f','I know に続けて並べかえよう：singing / girl / the / there / over　I know から書こう。',['i know the girl singing over there'],'the girl を singing over there が後ろから説明する。「あそこで歌っている女の子」。'],
['e','「私は兄より早く起きた」を英語にして、使った文法も書こう。','「より早く」は early の比較級。','I got up earlier than my brother.（比較級。early → earlier）',['earlier than を使った','got up と過去形にした','my brother と書いた']],
['e','「昨日は雨が降っていたので、家で映画を見た」を英語にしよう。','「〜ので」は so か because。','It was raining yesterday, so I watched a movie at home.（Because it was raining yesterday, I watched a movie at home. でもよい）',['過去の文にした','so か because でつないだ','watched a movie at home を入れた']],
['e','「もし1日自由な時間があったら、何をしたいか」を、英語20語以上で書こう。','I want to 〜. → なぜ？ → だれと・どこで。','I want to go fishing with my father. We can talk a lot on the boat, and I can eat the fish for dinner. It will be a great day.',['したいことを1つに決めた','理由や場面を書いた','20語以上ある'],null,[20,0]]]}
];
// 学年の目安（1=中1, 2=中2, 3=中3）。数字1つなら単元全部、配列なら問題ごと
const LV={m1:[1,1,3,3,3,3],m2:[1,1,2,3,3,2],m3:2,m4:3,m5:[2,2,2,3,2,3],m6:3,m7:2,m8:[1,1,1,1,2,2],e1:[1,1,1,1,1,1],e2:[3,2,3,2,3,3],e3:[2,2,2,3,2,2],e4:3,e5:[3,3,2,3,3,2],e6:2,e7:[2,2,2,2,3,2],k1:2,r1:2,s1:[1,3,3,2,3,2],n1:4,n2:4,n3:4,n4:4,n5:4,n6:4,n7:4,
a1:1,a2:1,a3:1,b1:2,e10:[1,1,1,1,1,1],e11:2,e8:1,e9:2,k2:[2,1,2,1,1,2],r2:[1,2,1,2,2,2],s2:[1,1,1,1,1,2],p1:[1,2,2,2,2,1,1],p2:[3,3,2,3,2],p3:[2,2,2,3,2,2,2]};
const KL={h1:1,h2:1,h3:2,h4:2,h5:3,h6:2,h7:3,h8:3,h9:1};
// 目標が380点より低いとき「きょうの10問」に出さない難問
const HARD=['m3-3','m3-4','m3-5','m3-6','m4-5','m6-5','m8-5','p2-1','p2-2','p2-3','p2-4'];
// 型トレ（ハノン式の反復練習）。[合図, 答えの文]
const KATA = [
{id:'h1',t:'否定・疑問・過去に変える',b:'She plays tennis.',q:[['否定文に',"She doesn't play tennis."],['疑問文に','Does she play tennis?'],['過去の文に','She played tennis.'],['過去の否定文に',"She didn't play tennis."],['過去の疑問文に','Did she play tennis?'],['「今している」に','She is playing tennis.'],['「するつもり」に（be going to）','She is going to play tennis.'],['主語を They に','They play tennis.']]},
{id:'h2',t:'不規則動詞を過去に',b:'I go to school.',q:[['I go to school.','I went to school.'],['He says hello.','He said hello.'],['She buys a book.','She bought a book.'],['We take a bus.','We took a bus.'],['He writes a letter.','He wrote a letter.'],['They come here.','They came here.'],['I see a bird.','I saw a bird.'],['She thinks about it.','She thought about it.']]},
{id:'h3',t:'比べる形',b:'Ken is tall.',q:[['Tomより背が高い','Ken is taller than Tom.'],['クラスでいちばん高い','Ken is the tallest in his class.'],['Tomと同じくらい高い','Ken is as tall as Tom.'],['Tomほど高くない','Ken is not as tall as Tom.'],['この本はあの本よりおもしろい','This book is more interesting than that one.'],['5つの中でいちばんおもしろい','This book is the most interesting of the five.'],['犬が猫より好き','I like dogs better than cats.'],['果物の中でりんごがいちばん好き','I like apples the best of all fruits.']]},
{id:'h4',t:'「される」に変える',b:'Many people read this book.',q:[['Many people read this book.','This book is read by many people.'],['Ken took this picture.','This picture was taken by Ken.'],['They speak English here.','English is spoken here.'],['She made this cake.','This cake was made by her.'],['否定に：This room is used.','This room is not used.'],['疑問に：This song is loved.','Is this song loved?'],['My father built this house.','This house was built by my father.'],['いつ建てられたか聞く','When was this house built?']]},
{id:'h5',t:'現在完了',b:'I live in Ibaraki.',q:[['10年間ずっと','I have lived in Ibaraki for ten years.'],['2016年からずっと','I have lived in Ibaraki since 2016.'],['どのくらい住んでいるか聞く','How long have you lived in Ibaraki?'],['京都に2回行ったことがある','I have been to Kyoto twice.'],['京都に行ったことがあるか聞く','Have you ever been to Kyoto?'],['一度も行ったことがない','I have never been to Kyoto.'],['宿題をちょうど終えた','I have just finished my homework.'],['まだ終えていない',"I haven't finished my homework yet."]]},
{id:'h6',t:'to〜 と -ing',b:'I study English.',q:[['英語を勉強したい','I want to study English.'],['あなたに英語を勉強してほしい','I want you to study English.'],['英語の勉強は楽しい（It is）','It is fun to study English.'],['英語の勉強を楽しむ','I enjoy studying English.'],['海外で働くために','I study English to work abroad.'],['勉強する時間がある','I have time to study English.'],['勉強のしかたを知っている','I know how to study English.'],['英語の勉強を終えた','I finished studying English.']]},
{id:'h7',t:'後ろから説明する',b:'I know the boy.',q:[['走っている男の子','I know the boy who is running.'],['英語を話せる男の子','I know the boy who can speak English.'],['昨日会った男の子','I know the boy I met yesterday.'],['ケンと呼ばれる男の子','I know the boy called Ken.'],['これは彼が書いた本だ','This is the book he wrote.'],['これは日本で作られた車だ','This is a car made in Japan.'],['私が買ったかばんは高い','The bag I bought is expensive.'],['駅へ行くバスに乗る','I take the bus that goes to the station.']]},
{id:'h8',t:'文の中の疑問文と、もしも',b:'Where does he live?',q:[["I don't know で始める","I don't know where he lives."],['Do you know で始める','Do you know where he lives?'],['What is this? を I know に','I know what this is.'],['When will she come? を Tell me に','Tell me when she will come.'],['もし私があなただったら、行くのに','If I were you, I would go.'],['もしお金があったら、買うのに','If I had money, I would buy it.'],['飛べたらいいのに','I wish I could fly.'],['もし時間があったら、手伝えるのに','If I had time, I could help you.']]},
{id:'h9',t:'会話で返す',b:'A: How was your weekend?',q:[["A: How was your weekend?（楽しかった＋ひとこと）","It was great. I went shopping with my sister."],["A: Thank you for your help.（どういたしまして）","You're welcome."],["A: I'm sorry I'm late.（いいよ）","That's OK. We just started."],["A: Let's go to the park after school.（いいね）","Sounds good. What time?"],["A: I lost my bike key.（それは残念）","Oh, that's too bad. Let's look for it together."],["A: Can I borrow your eraser?（どうぞ）","Sure. Here you are."],["A: I like this anime.（わたしも＋聞き返す）","Me too. Who is your favorite character?"],["A: Have a nice weekend!（ありがとう、あなたもね）","Thanks. You too!"]]}
];
if (typeof module !== 'undefined') module.exports = {UNITS, KATA, LV, KL, HARD};
