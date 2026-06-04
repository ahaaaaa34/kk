// data.js — STEP 02·03: 態 (Voice) / 助動詞 (Auxiliary Verbs) quiz data

const QUIZ_DATA = {

  /* ───── FRAME 010–025 （態 010–016 / 助動詞 017–025） ───── */
  frames: [
    {
      id: 'f010', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 010', tagClass: 'tag-f',
      question: 'The tallest building in my town ( ) 50 years ago.',
      options: ['has built', 'was building', 'built', 'was built'],
      answer: 3, source: '福岡大',
      translation: '私の町でいちばん高い建物は，50年前に建てられた。',
      explanation: 'build「〜を建てる」は他動詞。The tallest building in my townという動作を受ける側が主語になっているので，受動態④was builtを選ぶ。'
    },
    {
      id: 'f011', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 011', tagClass: 'tag-f',
      question: 'Let\'s go ahead and do it. Nothing ( ) by just waiting.',
      options: ['will be gained', 'will gain', 'has gained', 'gains'],
      answer: 0, source: 'センター試験',
      translation: 'さっさとそれをやってしまおう。待っているだけでは何も得られないよ。',
      explanation: 'gain「〜を得る」は他動詞。Nothingという動作を受ける側が主語なので，助動詞を含む受動態（助動詞＋be done）になっている①will be gained を選ぶ。'
    },
    {
      id: 'f012', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 012', tagClass: 'tag-f',
      question: 'There are fifty computers in this room, and most of them ( ) now.',
      options: ['have used', 'are used to', 'are being used', 'are using'],
      answer: 2, source: '東京経済大',
      translation: 'この部屋には50台のコンピュータがあり，それらのほとんどが現在使用中だ。',
      explanation: 'use「〜を使う」を用いた受動態。ここでは「（今）〜されているところだ」という進行形の受動態の形になっている③are being used を選ぶ。'
    },
    {
      id: 'f013', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 013', tagClass: 'tag-f',
      question: 'My homework ( ) yet.',
      options: ['has not been typed', 'has not typed', 'has not had typed', 'has been not typed'],
      answer: 0, source: '松山大',
      translation: '私の宿題はまだ入力されていない。',
      explanation: 'type「〜を入力する」は他動詞でMy homeworkという動作を受ける側が主語となる受動態。ここでは完了形の受動態（have[has] been done）となる①has not been typed を選ぶ。④has been not typed はnotの位置が誤り。'
    },
    {
      id: 'f014', type: 'choice', important: true, section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 014', tagClass: 'tag-f',
      question: 'His jokes were ( ) everybody at the party.',
      options: ['laughed by', 'laughed at', 'laughed at by', 'laughed'],
      answer: 2, source: '明海大',
      translation: '彼のジョークは，パーティーでだれからも笑いをとっていた。',
      explanation: '群動詞はともなう前置詞や副詞もまとめて１つの動詞として扱われる。群動詞laugh atの受動態はbe laughed atとなるので，このあとにby を続けた③laughed at by を選ぶ。'
    },
    {
      id: 'f015', type: 'choice', important: true, section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 015', tagClass: 'tag-f',
      question: 'Mary seemed to ( ) the results.',
      options: ['be satisfied for', 'be satisfied with', 'satisfy by', 'satisfy with'],
      answer: 1, source: '京都産業大',
      translation: 'メアリーはその結果に満足しているようだった。',
      explanation: 'satisfyは「〜を満足させる」という意味の他動詞。「（主語が）〜に満足する」というときにはbe satisfied with 〜とwith を用いて表すので，②be satisfied with を選ぶ。'
    },
    {
      id: 'f016', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 016', tagClass: 'tag-f',
      question: 'I was made ( ) and see the doctor against my will.',
      options: ['go', 'going', 'gone', 'to go'],
      answer: 3, source: '日本大',
      translation: '私は意に反して医者に診てもらいに行かされた。',
      explanation: '使役動詞makeはmake（＋O＋do）「Oに〜させる」の形をとるが，これが受動態になった場合はbe made to doと不定詞になるので，④to go を選ぶ。'
    },
    {
      id: 'f017', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 017', tagClass: 'tag-f',
      question: '( ) you believe that he bought a sports car?',
      options: ['Can', 'Had', 'Has', 'Are'],
      answer: 0, source: '広島経済大',
      translation: '彼がスポーツカーを買ったなんて信じられますか。',
      explanation: 'believeがあることから，助動詞①Canを選ぶ。'
    },
    {
      id: 'f018', type: 'choice', important: true, section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 018', tagClass: 'tag-f',
      question: 'We ( ) go to the museum by car because the traffic is heavy around there.',
      options: ['better had not', 'better not had', 'had better not', 'had not better'],
      answer: 2, source: '金城学院大',
      translation: 'そのあたりでは交通が渋滞しているので，車で博物館に行かないほうがよい。',
      explanation: 'had better は「…したほうがよい」。否定形はhad better notとなるので，③had better not を選ぶ。'
    },
    {
      id: 'f019', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 019', tagClass: 'tag-f',
      question: 'You ( ) be serious. You must be joking.',
      options: ['aren\'t', 'can\'t', 'weren\'t', 'didn\'t'],
      answer: 1, source: '西南学院大',
      translation: 'あなたは本気で言っているはずがない。冗談で言っているにちがいない。',
      explanation: '第2文で「冗談に違いない」とあることから，空所には（本気で言っている）「はずがない」という確信を表す②can\'tを選ぶ。must は「…に違いない」。'
    },
    {
      id: 'f020', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 020', tagClass: 'tag-f',
      question: 'We all tried to push the truck, but it ( ) move.',
      options: ['won\'t', 'wouldn\'t', 'mightn\'t', 'mustn\'t'],
      answer: 1, source: '奥羽大',
      translation: 'われわれみんなでトラックを押そうとしたが，どうしても動かなかった。',
      explanation: '空所より前の部分に「みんなでトラックを押そうとした」とあり，続けてbutとあることから考え，「（物が）どうしても〜しなかった」という意味の②wouldn\'tを選ぶ。would notは「（人が）〜しようとしなかった，したがらなかった」という意味でも用いられる。'
    },
    {
      id: 'f021', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 021', tagClass: 'tag-f',
      question: 'When I was a child, my father ( ) me fairy tales.',
      options: ['was used to tell', 'used to be told', 'am used to be telling', 'used to tell'],
      answer: 3, source: '東洋大',
      translation: '私が子どものころ，父はよく私におとぎ話をしてくれた。',
      explanation: '「以前はよく〜したものだった」という過去の習慣的動作を表すused to を用いた④used to tell を選ぶ。be used to doing「〜することに慣れている」と混同しないように注意したい。'
    },
    {
      id: 'f022', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 022', tagClass: 'tag-f',
      question: 'He has not come yet. He ( ) forgotten all about our appointment.',
      options: ['may not', 'maybe', 'must be', 'must have'],
      answer: 3, source: '九州産業大',
      translation: '彼はまだ来ていない。彼は私たちの約束をすべて忘れてしまったに違いない。',
      explanation: 'must have done の形を用いて「〜したに違いない」という過去の事柄に対する推量を表せばよいので，④must have を選ぶ。'
    },
    {
      id: 'f023', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 023', tagClass: 'tag-f',
      question: 'I ( ) called you this morning, but I was too busy to do so.',
      options: ['must have', 'must not have', 'should have', 'should not have'],
      answer: 2, source: '明治大',
      translation: '今朝，あなたに電話をするべきだったが，私は忙しすぎてそうすることができなかった。',
      explanation: 'should have done の形を用いて「…すべきだったのに（しなかった）」という過去の行為に対する後悔を表せばよいので，③should have を選ぶ。'
    },
    {
      id: 'f024', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 024', tagClass: 'tag-f',
      question: 'Those dark clouds look threatening. I\'d rather not ( ) a walk this afternoon.',
      options: ['have', 'having', 'had', 'to have'],
      answer: 0, source: '東京理科大',
      translation: '暗い雲が雨になりそうな兆しを見せている。今日の午後は散歩をしたくない。',
      explanation: 'would rather not doで「〜したくない」という意味。would rather not のあとには動詞の原形がくるので，①have を選ぶ。would rather do は「むしろ〜したい」。threateningは，（雲，空などが）天気のくずれそうな，雨になりそうな。'
    },
    {
      id: 'f025', type: 'choice', section: 'frames', sectionName: 'FRAME',
      label: 'FRAME 025', tagClass: 'tag-f',
      question: 'I suggested that we ( ) our original plan immediately.',
      options: ['changed', 'can change', 'should change', 'might have changed'],
      answer: 2, source: '岩手医科大',
      translation: '私は最初の計画をすぐに変更すべきであると提案した。',
      explanation: '〈提案〉を表す動詞suggestに続くthat 節では，〈（should＋）do〉が使われるので，③should changeを選ぶ。'
    }
  ],

  /* ───── EXERCISE A 01–33 （態 01–13 / 助動詞 14–33） ───── */
  exA: [
    {
      id: 'a01', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 01', tagClass: 'tag-a',
      question: 'The FIFA World Cup ( ) once every four years.',
      options: ['is holding', 'is held', 'held', 'holds'],
      answer: 1, source: '東海大',
      translation: 'FIFAワールドカップは4年に１度開催される。',
      explanation: 'hold「〜を開く」は他動詞で，The FIFA World Cupという動作を受ける側が主語になっているので，受動態の形に。②is held を選ぶ。'
    },
    {
      id: 'a02', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 02', tagClass: 'tag-a',
      question: 'Many doctors believe that cures for many forms of cancer ( ) soon.',
      options: ['will discover', 'will be discovered', 'which will be discovered', 'have been discovered'],
      answer: 1, source: '清泉女子大',
      translation: '多くの種類のがんの治療法がもうすぐ見つかるだろうと多くの医師が信じている。',
      explanation: 'discover「〜を発見する」は他動詞で，cures … cancerという動作を受ける側が主語となっている。文意より「もうすぐ見つかるだろう」という意味になるように，②will be discovered を選ぶ。④have been discovered はsoon と合わない。'
    },
    {
      id: 'a03', type: 'choice', important: true, section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 03', tagClass: 'tag-a',
      question: 'He ( ) while he was playing rugby.',
      options: ['injured', 'has injured', 'may be injured', 'was injured'],
      answer: 3, source: '関西学院大',
      translation: '彼はラグビーをしている間にけがをした。',
      explanation: 'injureは「〜にけがをさせる」という意味の他動詞。while 以下が過去の内容を表すので，過去の受動態④was injured を選ぶ。'
    },
    {
      id: 'a04', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 04', tagClass: 'tag-a',
      question: 'These DVDs ( ) out.',
      options: ['mustn\'t taken', 'mustn\'t take', 'mustn\'t be taken', 'must be not taken'],
      answer: 2, source: '九州国際大',
      translation: 'これらのDVDは貸し出し禁止です。',
      explanation: 'take out 〜「〜を借り出す」という群動詞の受動態。助動詞mustn\'tを用いて，〈助動詞＋be done〉の形になっている③mustn\'t be taken を選ぶ。④must be not taken はnotの位置が不可。'
    },
    {
      id: 'a05', type: 'choice', important: true, section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 05', tagClass: 'tag-a',
      question: 'The phone ( ) disconnected since last week.',
      options: ['has', 'has been', 'was being', 'was'],
      answer: 1, source: '甲南大',
      translation: '電話が先週からつながらない。',
      explanation: 'disconnect「（電話）を切る」は他動詞。The phone という動作を受ける側が主語。since last week に着目し，（継続）を表す完了形の受動態（have[has] been done）の形になるように，②has been を選ぶ。'
    },
    {
      id: 'a06', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 06', tagClass: 'tag-a',
      question: 'Yesterday I was ( ) in Japanese by a foreigner.',
      options: ['spoken', 'being spoken', 'speaking to', 'spoken to'],
      answer: 3, source: '京都産業大',
      translation: '昨日私は外国人に日本語で話しかけられた。',
      explanation: 'speak to 〜「〜に話しかける」という群動詞の受動態。群動詞は1つの動詞とみなして受動態にするので，④spoken to を選ぶ。'
    },
    {
      id: 'a07', type: 'choice', important: true, section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 07', tagClass: 'tag-a',
      question: 'Music ( ) more and more in treating children with emotional problems.',
      options: ['is being used', 'is to use', 'is using', 'uses'],
      answer: 0, source: '新潟医療福祉大',
      translation: '情緒面の問題を持つ子どもを治療するのに，音楽がますます用いられている。',
      explanation: 'use「〜を使う」は他動詞。Music という動作を受ける側が主語なので，進行形の受動態（be being done）の形の①is being used を選ぶ。'
    },
    {
      id: 'a08', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 08', tagClass: 'tag-a',
      question: 'She was ( ) a rain shower on her way to the train station.',
      options: ['caught with', 'caught in', 'caught for', 'caught of'],
      answer: 1, source: '獨協大',
      translation: '彼女は鉄道の駅に向かう途中でにわか雨にあった。',
      explanation: '「（雨など）にあう」はbe caught in を用いて表すので，②caught in を選ぶ。'
    },
    {
      id: 'a09', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 09', tagClass: 'tag-a',
      question: 'The mountain must be covered ( ) snow at this time of the year.',
      options: ['at', 'from', 'with', 'on'],
      answer: 2, source: '駿河台大',
      translation: 'その山は1年の今ごろは雪でおおわれているに違いない。',
      explanation: 'The mountain という動作を受ける側が主語となる受動態。「おおう」側を表すにはby ではなくwith を用いるので，③with を選ぶ。'
    },
    {
      id: 'a10', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 10', tagClass: 'tag-a',
      question: 'I was made ( ) my brother\'s room.',
      options: ['clean', 'to clean', 'cleaning', 'cleaned'],
      answer: 1, source: '武蔵野美術大',
      translation: '私は兄〔弟〕の部屋を掃除させられた。',
      explanation: '使役動詞makeは（make＋O＋do）「Oに〜させる」の形をとるが，これが受動態になった場合はbe made to doと不定詞になるので，②to clean を選ぶ。'
    },
    {
      id: 'a11', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 11', tagClass: 'tag-a',
      question: 'These rooms are always ( ) clean and orderly.',
      options: ['keep', 'keeping', 'kept', 'to keep'],
      answer: 2, source: '立命館大',
      translation: 'これらの部屋はいつも清潔で整然と保たれている。',
      explanation: 'keepは「〜を…に保つ」という意味の他動詞で，These rooms という動作を受ける側が主語となる受動態にするので，〈be kept＋C〉の形になる③kept を選ぶ。'
    },
    {
      id: 'a12', type: 'choice', important: true, section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 12', tagClass: 'tag-a',
      question: 'The weather was so bad yesterday that the game ( ) till next week.',
      options: ['had been put off', 'had put off', 'had to put off', 'had to be put off'],
      answer: 3, source: '國學院大',
      translation: '昨日天気がとても悪かったので，試合は来週まで延期しなければならなかった。',
      explanation: 'put off 〜「〜を延期する」という群動詞で，the game という動作を受ける側が主語。群動詞は1つの動詞とみなして受動態にする。また，had to do「〜しなければならなかった」を1つの助動詞と考え，〈助動詞＋be done〉の形になっている④had to be put off を選ぶ。'
    },
    {
      id: 'a13', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 13', tagClass: 'tag-a',
      question: 'The girl was heard ( ) by him.',
      options: ['sang', 'sung', 'to be sung', 'to sing'],
      answer: 3, source: '日本大',
      translation: 'その女の子は彼から歌うのを聞かれた。',
      explanation: 'hear は（hear＋O＋do）「Oが〜するのを聞く」の形をとるが，これが受動態になるとbe heard to doと不定詞になるので，④to sing を選ぶ。'
    },
    {
      id: 'a14', type: 'choice', important: true, section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 14', tagClass: 'tag-a',
      question: 'You ( ) go jogging after dark in this neighborhood.',
      options: ['had not better', 'had better not', 'not had better', 'had not better to'],
      answer: 1, source: '法政大',
      translation: 'この地区では暗くなったあとジョギングはしないほうがよい。',
      explanation: 'had better の否定形は（had better＋not＋do）となるので，②had better not を選ぶ。'
    },
    {
      id: 'a15', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 15', tagClass: 'tag-a',
      question: 'You ( ) drive without a license. It\'s against the law.',
      options: ['don\'t have to', 'must not', 'need not', 'would rather not'],
      answer: 1, source: '湘南工科大',
      translation: '免許なしで運転してはいけない。法律に違反している。',
      explanation: '文意より，強い禁止を表す②must not を選ぶ。①don\'t have to は「〜する必要がない」という訳なので，文意に合わない。'
    },
    {
      id: 'a16', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 16', tagClass: 'tag-a',
      question: 'Lucy ( ) be unhappy; she has just married a wonderful man.',
      options: ['can\'t', 'doesn\'t', 'hasn\'t', 'isn\'t'],
      answer: 0, source: '金城学院大',
      translation: 'ルーシーは幸せでないはずがない。すばらしい男性と結婚したばかりだ。',
      explanation: '文意より「〜のはずがない」という否定の確信を表す①can\'tを選ぶ。'
    },
    {
      id: 'a17', type: 'choice', important: true, section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 17', tagClass: 'tag-a',
      question: 'Something was wrong with the window; it ( ) not open.',
      options: ['shall', 'should', 'will', 'would'],
      answer: 3, source: '十文字女子学園大',
      translation: '窓がどこか不具合だった。どうしても開かなかった。',
      explanation: '「（物が）どうしても〜しなかった」という意味のwould not を用いて「窓が開かなかった」という意味を表すよう④would を選ぶ。'
    },
    {
      id: 'a18', type: 'choice', important: true, section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 18', tagClass: 'tag-a',
      question: 'There ( ) a big pond in front of the church when I was a boy.',
      options: ['is used to be', 'is used to being', 'used to being', 'used to be'],
      answer: 3, source: '中央大',
      translation: '私が少年だったころ，教会の前に大きな池があった。',
      explanation: 'There used to be 〜で「（今はそうではないが）以前は〜があった」という意味になるので，④used to be を選ぶ。'
    },
    {
      id: 'a19', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 19', tagClass: 'tag-a',
      question: 'The English in this letter is too good. He can\'t ( ) it himself.',
      options: ['be written', 'have to write', 'have written', 'write'],
      answer: 2, source: '学習院大',
      translation: 'この手紙の英語はうますぎる。彼が自分で書いたということはありえない。',
      explanation: '「〜したはずがない」という意味を表すcan\'t have done の形になるように，③have written を選ぶ。'
    },
    {
      id: 'a20', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 20', tagClass: 'tag-a',
      question: 'The movie was terrific. You ( ) have come with me.',
      options: ['should', 'shouldn\'t', 'would', 'wouldn\'t'],
      answer: 0, source: '中部大',
      translation: 'その映画はすばらしかった。あなたは私と一緒に来るべきでした。',
      explanation: 'should have done の形を用いて「〜すべきだったのに（実際にはしなかった）」という過去の行為に対する後悔を表せばよいので，①should を選ぶ。'
    },
    {
      id: 'a21', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 21', tagClass: 'tag-a',
      question: 'You ( ) such a thing to her. She looks so sad.',
      options: ['aren\'t saying', 'didn\'t say', 'haven\'t had said', 'shouldn\'t have said'],
      answer: 3, source: '新潟医療福祉大',
      translation: 'あなたはそのようなことを彼女に言うべきではなかった。彼女はとても悲しそうだ。',
      explanation: 'should not have done の形を用いて「〜すべきではなかったのに（実際にはしてしまった）」という過去の行為に対する後悔を表せばよいので，④shouldn\'t have said を選ぶ。'
    },
    {
      id: 'a22', type: 'choice', important: true, section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 22', tagClass: 'tag-a',
      question: 'Peter would rather stay home than ( ) to the movies.',
      options: ['having gone', 'go', 'went', 'to go'],
      answer: 1, source: '北里大',
      translation: 'ピーターは映画に行くよりはむしろ家にいたい。',
      explanation: 'would rather A than B で「BよりはAを好む」。A，B の位置にくる動詞は原形になるので，②go を選ぶ。'
    },
    {
      id: 'a23', type: 'choice', important: true, section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 23', tagClass: 'tag-a',
      question: 'His teacher demanded that he ( ) the homework by tomorrow afternoon.',
      options: ['finish', 'finished', 'has finished', 'will finish'],
      answer: 0, source: '東海大',
      translation: '彼の先生は彼に明日の午後までに宿題を終わらせるよう要求した。',
      explanation: '〈要求〉を表す動詞demandに続くthat 節では，〈（should＋）do〉が使われるので，①finish を選ぶ。'
    },
    {
      id: 'a24', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 24', tagClass: 'tag-a',
      question: 'It is essential that the documents ( ) kept in the safe.',
      options: ['is', 'being', 'be', 'were'],
      answer: 2, source: '亜細亜大',
      translation: '書類が金庫に保管されていることはきわめて重要である。',
      explanation: 'essential「きわめて重要な/不可欠な」に続くthat 節では，〈（should＋）do〉が使われるので，③be を選ぶ。'
    },
    {
      id: 'a25', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 25', tagClass: 'tag-a',
      question: '"Come on. The show starts at 7:30, and it\'s already ten minutes past." "We ( ) hurry. I don\'t want to miss anything."',
      options: ['haven\'t any', 'might', 'mustn\'t', 'have to'],
      answer: 3, source: '法政大',
      translation: '「早く。ショーは7時半の始まりなのに，もう10分過ぎだ」「急がなければ。少しも見逃したくないもの」',
      explanation: '文意より，「〜しなければならない」という意味の④have to を選ぶ。'
    },
    {
      id: 'a26', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 26', tagClass: 'tag-a',
      question: 'Contrary to the weather forecast, it did not rain yesterday. We ( ) all our raincoats and umbrellas.',
      options: ['must have brought', 'should have brought', 'needn\'t have brought', 'couldn\'t have brought'],
      answer: 2, source: '北陸大',
      translation: '天気予報に反して，昨日は雨が降らなかった。私たちはレインコートや傘を持ってくる必要はなかった。',
      explanation: 'needは「〜する必要がある」という意味の助動詞として用いられる。ここでは，「持ってくる必要はなかった（けれど持ってきてしまった）」という意味になるように③needn\'t have brought を選ぶ。'
    },
    {
      id: 'a27', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 27', tagClass: 'tag-a',
      question: 'You ( ) introduce me to the professor because we have already met.',
      options: ['never', 'are supposed to', 'should', 'do not have to'],
      answer: 3, source: '立正大',
      translation: 'もうすでに会ったことがあるので，あなたは私をその教授に紹介する必要はない。',
      explanation: '文意より，「〜する必要はない」という意味になるように④do not have to を選ぶ。②are supposed to は「〜することになっている」という意味だが，ここでは文意に合わない。'
    },
    {
      id: 'a28', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 28', tagClass: 'tag-a',
      question: 'When we were children, we ( ) go skating every winter.',
      options: ['liked', 'would', 'might', 'wanted'],
      answer: 1, source: '杏林大',
      translation: '私たちが子どもだったころ，毎年冬にはスケートに行ったものだ。',
      explanation: '「〜したものだった」という意味の過去の習慣を表す②would を選ぶ。'
    },
    {
      id: 'a29', type: 'choice', important: true, section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 29', tagClass: 'tag-a',
      question: 'He must have missed the train, or he ( ) have arrived by now.',
      options: ['ought to', 'can', 'will', 'need'],
      answer: 0, source: '愛知工業大',
      translation: '彼は電車に乗りそこなったに違いない。さもなければ今ごろには到着しているはずだ。',
      explanation: '文意より，過去の事柄に対する推量「〜したはずである」を表せばいいので，ought to have done の形になるように，①ought to を選ぶ。'
    },
    {
      id: 'a30', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 30', tagClass: 'tag-a',
      question: 'It takes so long by train. You ( ) as well fly.',
      options: ['should', 'might', 'can', 'would'],
      answer: 1, source: '青山学院大',
      translation: '電車ではとても時間がかかる。飛行機で行ったほうがよい。',
      explanation: 'might as well で，「〜したほうがよい／〜してはどうですか」という意味になるので②might を選ぶ。'
    },
    {
      id: 'a31', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 31', tagClass: 'tag-a',
      question: '"Why is this letter still here?" "Oh, no! ( ) posted it yesterday afternoon but I completely forgot."',
      options: ['I must\'ve', 'I should\'ve', 'I\'ve', 'I\'d'],
      answer: 1, source: 'センター試験',
      translation: '「なぜこの手紙がまだここにあるの？」「ああ！ 昨日の午後に投函すべきだったけれどすっかり忘れてしまった」',
      explanation: 'should have done の形を用いて「〜すべきだったのに（実際にはしなかった）」という過去の行為に対する後悔を表せばよいので，②I should\'ve を選ぶ。must have done は「〜したはずだ」となるので，①I must\'ve は不可。'
    },
    {
      id: 'a32', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 32', tagClass: 'tag-a',
      question: 'Ken ( ) driven her to the airport because his car had been stolen.',
      options: ['could be', 'couldn\'t have', 'should have', 'shouldn\'t be'],
      answer: 1, source: '近畿大',
      translation: 'ケンは車を盗まれてしまったので，彼女を車で空港に送ったはずがない。',
      explanation: 'couldn\'t have done の形で「〜したはずがない」という過去の事柄に対する推量を表せばよいので，②couldn\'t have を選ぶ。'
    },
    {
      id: 'a33', type: 'choice', section: 'exA', sectionName: 'Exercise A',
      label: 'Ex. A 33', tagClass: 'tag-a',
      question: '"Do you go to the movies much?" "Not now, but ( )."',
      options: ['I used to', 'I got used to', 'I didn\'t use to', 'I had used to'],
      answer: 0, source: '甲南女子大',
      translation: '「よく映画に行きますか」「今は行きません，でも以前はよく行っていました」',
      explanation: '過去の習慣を表す used to を用いた①I used to を選ぶ。I used to のあとにgo to the movies much が省略されている。'
    }
  ],

  /* ───── EXERCISE B 01–07 （態 01–04 / 助動詞 05–07） ───── */
  exB: [
    {
      id: 'b01', type: 'exB', important: true, section: 'exB', sectionName: 'Exercise B',
      label: 'Ex. B 01', tagClass: 'tag-b',
      question: 'The lecture ①on evolutionary biology was ②hold in a ③rather cold room ④last night.',
      options: ['①', '②', '③', '④'],
      answer: 1, source: '学習院大',
      correction: '② hold → held',
      corrected: 'The lecture on evolutionary biology was held in a rather cold room last night.',
      translation: '進化生物学の講義が，昨夜かなり寒い部屋で行われた。',
      explanation: 'holdは「〜を開く」という意味の他動詞。The lecture on evolutionary biology という動作を受ける側が主語になっているので，受動態になるように，②hold は過去分詞held にする。'
    },
    {
      id: 'b02', type: 'exB', important: true, section: 'exB', sectionName: 'Exercise B',
      label: 'Ex. B 02', tagClass: 'tag-b',
      question: '①If my husband ②calls, just tell him I\'m ③in an important meeting and cannot ④disturb.',
      options: ['①', '②', '③', '④'],
      answer: 3, source: '東海大',
      correction: '④ disturb → be disturbed',
      corrected: 'If my husband calls, just tell him I\'m in an important meeting and cannot be disturbed.',
      translation: 'もし夫が電話をかけてきたら，私は重要な会議に出席していて中座できないと彼に伝えてください。',
      explanation: 'disturbは「〜を邪魔する」という意味の他動詞。ここでは主語のIが動作を受ける側と考えられる。助動詞cannotがあるので，助動詞を含む受動態〈助動詞＋be done〉の形になるように，④disturb をbe disturbed とする。'
    },
    {
      id: 'b03', type: 'exB', section: 'exB', sectionName: 'Exercise B',
      label: 'Ex. B 03', tagClass: 'tag-b',
      question: '①Such topics as politics, religion, and ②bad things about others ③should avoid ④in everyday conversations.',
      options: ['①', '②', '③', '④'],
      answer: 2, source: '神戸薬科大',
      correction: '③ should avoid → should be avoided',
      corrected: 'Such topics as politics, religion, and bad things about others should be avoided in everyday conversations.',
      translation: '政治や宗教や他人の悪口のような話題は，日常会話では避けるべきだ。',
      explanation: 'avoid は「〜を避ける」という意味の他動詞。主語のSuch topics as … others は動作を受ける側と考えられる。助動詞shouldがあるので，助動詞を含む受動態〈助動詞＋be done〉の形になるように，③should avoid をshould be avoided とする。'
    },
    {
      id: 'b04', type: 'exB', section: 'exB', sectionName: 'Exercise B',
      label: 'Ex. B 04', tagClass: 'tag-b',
      question: 'It seems ①inevitable that a great number of ②employees will have ③to lay off because the company ④has been hit by the recession.',
      options: ['①', '②', '③', '④'],
      answer: 2, source: '早稲田大',
      correction: '③ to lay off → to be laid off',
      corrected: 'It seems inevitable that a great number of employees will have to be laid off because the company has been hit by the recession.',
      translation: '会社が不況に見舞われたため，多数の従業員が解雇されなければならないであろうことは，避けられないようだ。',
      explanation: 'lay off 〜「〜を解雇する」という意味の群動詞で，主語の a great number of employees は動作を受ける側。will have to do「〜しなければならないだろう」のあとに受動態の形が続くように，③to lay off をto be laid off とする。'
    },
    {
      id: 'b05', type: 'exB', section: 'exB', sectionName: 'Exercise B',
      label: 'Ex. B 05', tagClass: 'tag-b',
      question: 'I would rather ①go out to eat ②than ③cooking at home.',
      options: ['①', '②', '③'],
      answer: 2, source: '県立広島大',
      correction: '③ cooking → cook',
      corrected: 'I would rather go out to eat than cook at home.',
      translation: '私は家で料理をするよりはむしろ外食したい。',
      explanation: 'would rather A than B で「BよりはAを好む」という意味。A とB にくる動詞は，ともに原形になるので，③cooking はcookにしなければならない。'
    },
    {
      id: 'b06', type: 'exB', important: true, section: 'exB', sectionName: 'Exercise B',
      label: 'Ex. B 06', tagClass: 'tag-b',
      question: 'It is essential that everybody ①to attend tomorrow\'s meeting, ②because important problems ③are going to ④be discussed.',
      options: ['①', '②', '③', '④'],
      answer: 0, source: '愛知淑徳大',
      correction: '① to attend → attend',
      corrected: 'It is essential that everybody attend tomorrow\'s meeting, because important problems are going to be discussed.',
      translation: 'すべての人が明日の会議に出席することが不可欠です。なぜなら重要な問題が話し合われる予定だからです。',
      explanation: 'essential「不可欠な」に続くthat 節では，〈（should＋）do〉が使われるので，①to attend はattendにしなければならない。'
    },
    {
      id: 'b07', type: 'exB', section: 'exB', sectionName: 'Exercise B',
      label: 'Ex. B 07', tagClass: 'tag-b',
      question: 'Studying in foreign universities ①used to ②being ③limited to wealthy people.',
      options: ['①', '②', '③'],
      answer: 1, source: '西南学院大',
      correction: '② being → be',
      corrected: 'Studying in foreign universities used to be limited to wealthy people.',
      translation: '外国の大学で勉強することは以前は裕福な人々に限られていた。',
      explanation: 'used to「以前は…であった」は，あとに動詞の原形が続くので，②being はbeにしなければならない。'
    }
  ],

  /* ───── EXERCISE C 01–11 （態 01–04 / 助動詞 05–11） ───── */
  exC: [
    {
      id: 'c01', type: 'exC', section: 'exC', sectionName: 'Exercise C',
      label: 'Ex. C 01', tagClass: 'tag-c',
      japanese: '失敗の原因は決断力のなさであったことを彼は認めた。',
      prefix: 'He admitted that his', suffix: 'of determination.',
      words: ['by', 'caused', 'failure', 'his', 'lack', 'was'],
      note: null, source: '日本大',
      answer: 'He admitted that his failure was caused by his lack of determination.',
      explanation: '語順より，that 節が「彼の失敗は彼の決断力のなさによって引き起こされた」と表すと考える。「〜によって引き起こされた」はwas caused by 〜で表す。'
    },
    {
      id: 'c02', type: 'exC', important: true, section: 'exC', sectionName: 'Exercise C',
      label: 'Ex. C 02', tagClass: 'tag-c',
      japanese: '西サハラの自然の資源は，領土の将来が決まるまでは利用すべきではない。',
      prefix: 'The western Sahara\'s', suffix: 'the territory\'s future is decided.',
      words: ['be', 'natural', 'not', 'should', 'until', 'utilized', 'wealth'],
      note: null, source: '立命館大',
      answer: 'The western Sahara\'s natural wealth should not be utilized until the territory\'s future is decided.',
      explanation: 'utilize「〜を利用する」は他動詞で，The western Sahara\'sが与えられているので「西サハラの資源」が主語。したがって，動作を受ける側が主語となる受動態で表す。should を用いた否定文なので，should not be utilized の語順になる。'
    },
    {
      id: 'c03', type: 'exC', section: 'exC', sectionName: 'Exercise C',
      label: 'Ex. C 03', tagClass: 'tag-c',
      japanese: '泥棒は窓から逃走したと思われる。',
      prefix: 'The thief', suffix: 'through the window.',
      words: ['escaped', 'have', 'is', 'thought', 'to'],
      note: null, source: '日本大',
      answer: 'The thief is thought to have escaped through the window.',
      explanation: '「…すると思われる」は（S is thought＋to do）で表す。「逃走した」は「思われる」より前の出来事なので，完了不定詞を用いてto have escaped とする。'
    },
    {
      id: 'c04', type: 'exC', section: 'exC', sectionName: 'Exercise C',
      label: 'Ex. C 04', tagClass: 'tag-c',
      japanese: '彼は同僚の間で評判がよい。',
      prefix: '', suffix: '.',
      words: ['his colleagues', 'is', 'by', 'spoken highly', 'he', 'of'],
      note: null, source: '関東学院大',
      answer: 'He is spoken highly of by his colleagues.',
      explanation: '「〜を称賛する」を意味する群動詞speak highly of 〜は1つの動詞とみなして受動態にするのでHe is spoken highly of とし，このあとにby を続ける。'
    },
    {
      id: 'c05', type: 'exC', section: 'exC', sectionName: 'Exercise C',
      label: 'Ex. C 05', tagClass: 'tag-c',
      japanese: '祖父は以前ここで薬屋をやっていました。',
      prefix: 'My', suffix: '.',
      words: ['used', 'grandfather', 'a', 'here', 'pharmacy', 'run', 'to'],
      note: null, source: '立正大',
      answer: 'My grandfather used to run a pharmacy here.',
      explanation: '過去の状態を表すused to の形にする。'
    },
    {
      id: 'c06', type: 'exC', section: 'exC', sectionName: 'Exercise C',
      label: 'Ex. C 06', tagClass: 'tag-c',
      japanese: 'あなたは夜一人歩きしないほうがいい。とても危険だ。',
      prefix: '', suffix: '. It\'s very dangerous.',
      words: ['alone', 'at', 'better', 'had', 'night', 'not', 'walk', 'you'],
      note: null, source: '東京家政学院大',
      answer: 'You had better not walk alone at night. It\'s very dangerous.',
      explanation: '「〜しないほうがいい」は，had better not で表す。not の位置に注意する。'
    },
    {
      id: 'c07', type: 'exC', important: true, section: 'exC', sectionName: 'Exercise C',
      label: 'Ex. C 07', tagClass: 'tag-c',
      japanese: 'あなたは，そこに行く前に私の家に電話をすべきでした。',
      prefix: 'You', suffix: 'went there.',
      words: ['my home', 'to', 'have', 'before', 'called', 'ought', 'you'],
      note: null, source: '札幌大',
      answer: 'You ought to have called my home before you went there.',
      explanation: '「〜をすべきでした」の部分は，過去の行為に対する後悔を表すのでought to have done の形にする。'
    },
    {
      id: 'c08', type: 'exC', important: true, section: 'exC', sectionName: 'Exercise C',
      label: 'Ex. C 08', tagClass: 'tag-c',
      japanese: '試験はこれ以上ないくらい難しかった。〔1語不要〕',
      prefix: 'The examination', suffix: '.',
      words: ['been', 'could', 'difficult', 'have', 'more', 'not', 'than'],
      note: 'than が不要', source: '東京理科大',
      answer: 'The examination could not have been more difficult.',
      explanation: '「試験はこれ以上難しくなりえなかった」と考える。'
    },
    {
      id: 'c09', type: 'exC', section: 'exC', sectionName: 'Exercise C',
      label: 'Ex. C 09', tagClass: 'tag-c',
      japanese: 'この時期にしては暖かすぎる。〔1語不要〕',
      prefix: 'The weather', suffix: 'this time of year.',
      words: ['be', 'compared', 'for', 'is', 'it', 'ought', 'than', 'to', 'warmer'],
      note: 'compared が不要', source: '東京理科大',
      answer: 'The weather is warmer than it ought to be for this time of year.',
      explanation: 'it ought to be for this time of year の部分は直訳すると「1年のこの時期に（気候が）そうあるはずである」という意味。'
    },
    {
      id: 'c10', type: 'exC', section: 'exC', sectionName: 'Exercise C',
      label: 'Ex. C 10', tagClass: 'tag-c',
      japanese: 'お気づきだったかもしれませんが，この５つの国ではビジネスの方法が異なります。',
      prefix: 'You', suffix: 'business differently.',
      words: ['countries', 'discovered', 'do', 'five', 'have', 'might', 'these'],
      note: null, source: '立命館大',
      answer: 'You might have discovered these five countries do business differently.',
      explanation: 'might have discovered とつなげて「〜だったかもしれない」という過去の事柄に対する推量を表す。'
    },
    {
      id: 'c11', type: 'exC', section: 'exC', sectionName: 'Exercise C',
      label: 'Ex. C 11', tagClass: 'tag-c',
      japanese: null,
      prefix: 'Kenji', suffix: 'because he got into the top university in his area.',
      words: ['have done', 'his exams', 'must', 'in', 'extremely well'],
      note: null, source: '愛知大',
      answer: 'Kenji must have done extremely well in his exams because he got into the top university in his area.',
      translation: 'ケンジは地域でトップの大学に入学したのだから，試験ですごくよくできたに違いない。',
      explanation: 'must have done とつなげて「〜したに違いない」という過去の事柄に対する推量を表す。'
    }
  ]
};

const EIGO_SENTENCES = [
  // ── THE CAUSES AND EFFECTS OF DEFORESTATION（森林破壊の原因と影響） ──
  { en: "Forests, which cover almost one-third of the surface of the Earth,", ja: "森林は地球の表面のほぼ3分の1を覆っており、", grammar: "which ... は forests を補足説明する関係代名詞（非制限用法）。one-third of ～ は「～の3分の1」。" },
  { en: "produce oxygen and provide homes to plants, animals and humans.", ja: "酸素を生み出し、植物・動物・人間に住みかを提供しています。", grammar: "produce は「生み出す」。provide A to B は「BにAを提供する」。" },
  { en: "These days, many of the world's great forests are threatened by deforestation –", ja: "近年、世界の大森林の多くが森林伐採によって脅かされています。すなわち", grammar: "are threatened by ～ は受け身「～によって脅かされる」。many of ～ は「～の多く」。" },
  { en: "the process of removing trees from large areas of land.", ja: "（森林伐採とは）広大な土地から木を取り除く過程のことです。", grammar: "the process of ～ing は「～する過程」。remove A from B は「BからAを取り除く」。" },
  { en: "The destruction of forests occurs for several reasons;", ja: "森林の破壊はいくつかの理由で起こります。", grammar: "occur for ～ は「～の理由で起こる」。several は「いくつかの」。" },
  { en: "trees are used as fuel or for construction, and cleared land is used as pasture for animals or fields for planting food.", ja: "木は燃料や建設用に使われ、切り開かれた土地は家畜の牧草地や食料を栽培する畑として使われます。", grammar: "be used as ～ は「～として使われる」。cleared land は「切り開かれた土地」（過去分詞の形容詞用法）。" },
  { en: "The main harmful effects of deforestation are climate change and damage to animal habitats.", ja: "森林伐採の主な有害な影響は、気候変動と動物の生息地への被害です。", grammar: "harmful effects は「有害な影響」。damage to ～ は「～への被害」。" },
  { en: "The main causes of deforestation are commercial farming by big business and farming by local people.", ja: "森林伐採の主な原因は、大企業による商業的農業と地元の人々による農業です。", grammar: "causes of ～ は「～の原因」。by ～ は行為者を表し「～による」。" },
  { en: "Huge commercial farms have taken over large areas of forest in many countries.", ja: "巨大な商業農場が、多くの国で広大な森林地帯を占有してきました。", grammar: "have taken over は現在完了「占有してきた」。take over ～ は「～を引き継ぐ・占有する」。" },
  { en: "In Indonesia, for example, industrial logging is carried out to clear huge areas for the production of palm oil,", ja: "例えばインドネシアでは、パーム油の生産のため広大な土地を切り開こうと工業的な伐採が行われ、", grammar: "is carried out は受け身「行われる」。to clear は目的「～するために」。" },
  { en: "while in Brazil, large areas of the Amazon rainforest are cleared to grow soy and vegetable oil.", ja: "一方ブラジルでは、大豆や植物油を栽培するためアマゾンの熱帯雨林の広い地域が切り開かれています。", grammar: "while は「一方で」と対比を表す。are cleared は受け身。to grow は目的を表す。" },
  { en: "In contrast, local farmers may cut down and burn trees", ja: "対照的に、地元の農民は木を切り倒して燃やすことがあります。", grammar: "In contrast は「対照的に」。cut down は「切り倒す」。may は「～することがある」。" },
  { en: "to clear an area just big enough to graze cattle or grow crops.", ja: "牛を放牧したり作物を育てたりするのにちょうど足りる広さの土地を切り開くためです。", grammar: "to clear は目的「～するために」。big enough to ～ は「～するのにちょうど足りる大きさ」。" },
  { en: "However, after two or three years, the land can no longer be used,", ja: "しかし、2、3年後にはその土地はもう使えなくなり、", grammar: "can no longer ～ は「もはや～できない」。be used は受け身「使われる」。" },
  { en: "so the farmer moves to another piece of land.", ja: "農民は別の土地へ移ります。", grammar: "so は結果「だから」。another piece of land は「別の一区画の土地」。" },
  { en: "Normally, it takes around ten years for cleared land to recover,", ja: "通常、切り開かれた土地が回復するには約10年かかりますが、", grammar: "it takes 時間 for A to do は「Aが～するのに（時間）がかかる」。recover は「回復する」。" },
  { en: "but in populated areas the land is never allowed to recover.", ja: "人口の多い地域では、土地が回復することは決して許されません。", grammar: "is never allowed to ～ は「決して～することを許されない」。populated は「人口の多い」。" },
  { en: "This constant reuse of land leads to heavy erosion –", ja: "この絶え間ない土地の再利用は、ひどい侵食につながります。すなわち", grammar: "lead to ～ は「～につながる」。constant は「絶え間ない」。" },
  { en: "the loss of the top layer of soil which protects the ground.", ja: "（侵食とは）地面を守る表土の損失のことです。", grammar: "which protects the ground は soil を説明する関係代名詞。top layer of soil は「表土」。" },
  { en: "Erosion, in turn, can cause flooding in heavy rain.", ja: "侵食は、ひいては大雨のときに洪水を引き起こすことがあります。", grammar: "in turn は「次に、ひいては」。cause ～ は「～を引き起こす」。" },
  { en: "One serious effect of deforestation is climate change.", ja: "森林伐採の深刻な影響の一つが気候変動です。", grammar: "One ～ of ... is ～ は「…の～の一つは～だ」。serious effect は「深刻な影響」。" },
  { en: "Normally tropical rainforests help control the Earth's temperature", ja: "通常、熱帯雨林は地球の気温を調整するのに役立ちます。", grammar: "help (to) do は「～するのに役立つ」。control は「調整する」。" },
  { en: "by absorbing carbon dioxide.", ja: "二酸化炭素を吸収することによってです。", grammar: "by ～ing は「～することによって」。absorb は「吸収する」。" },
  { en: "As an example, the vast rainforest of the Amazon covers an area around 25 times the size of the UK", ja: "一例として、アマゾンの広大な熱帯雨林はイギリスの約25倍の面積を覆い、", grammar: "～ times the size of ... は「…の～倍の大きさ」。vast は「広大な」。" },
  { en: "and absorbs an estimated 1.36 billion tonnes of carbon dioxide annually.", ja: "毎年推定13.6億トンの二酸化炭素を吸収しています。", grammar: "an estimated ～ は「推定～」。annually は「毎年」。" },
  { en: "However, in areas where deforestation has taken place, the carbon dioxide goes into the atmosphere", ja: "しかし、森林伐採が行われた地域では、二酸化炭素が大気中に出て、", grammar: "where ～ は areas を説明する関係副詞。has taken place は現在完了「行われた」。" },
  { en: "and traps heat in a process called the greenhouse effect.", ja: "温室効果と呼ばれる過程で熱を閉じ込めます。", grammar: "a process called ～ は「～と呼ばれる過程」（過去分詞）。trap は「閉じ込める」。" },
  { en: "The result is global warming.", ja: "その結果が地球温暖化です。", grammar: "The result is ～ は「その結果は～だ」。global warming は「地球温暖化」。" },
  { en: "Increasing global temperatures result in less rain.", ja: "世界の気温の上昇は、降雨の減少をもたらします。", grammar: "Increasing は「上昇する」（現在分詞の形容詞用法）。result in ～ は「～をもたらす」。" },
  { en: "This causes the rainforests to dry out and leads to fires –", ja: "これは熱帯雨林を乾燥させ、火災につながります。", grammar: "cause O to do は「Oに～させる」。dry out は「乾ききる」。lead to ～ は「～につながる」。" },
  { en: "which cause more emissions of carbon dioxide.", ja: "その火災がさらに多くの二酸化炭素の排出を引き起こします。", grammar: "which ... は fires を補足説明する関係代名詞。emissions of ～ は「～の排出」。" },
  { en: "In this way, the rainforests actually contribute to global warming", ja: "このように、熱帯雨林は実際には地球温暖化を促進してしまいます。", grammar: "In this way は「このようにして」。contribute to ～ は「～に寄与する」。" },
  { en: "instead of helping to solve it.", ja: "それを解決するのに役立つどころか、です。", grammar: "instead of ～ing は「～する代わりに・～どころか」。help to do は「～するのに役立つ」。" },
  { en: "Forest destruction also has an effect on biodiversity.", ja: "森林破壊は生物多様性にも影響を及ぼします。", grammar: "have an effect on ～ は「～に影響を及ぼす」。also は「～もまた」。" },
  { en: "Deforestation causes the loss of habitats and damage to land where plants and animal species live,", ja: "森林伐採は生息地の喪失と、植物や動物の種が生息する土地への被害を引き起こし、", grammar: "where ～ live は land を説明する関係副詞。loss of ～ は「～の喪失」。" },
  { en: "leading to the extinction of many species.", ja: "多くの種の絶滅につながります。", grammar: "leading to ～ は分詞構文「そして～につながる」。extinction は「絶滅」。" },
  { en: "A decrease in biodiversity threatens entire ecosystems", ja: "生物多様性の減少は生態系全体を脅かし、", grammar: "A decrease in ～ は「～の減少」。entire ecosystems は「生態系全体」。" },
  { en: "and destroys future sources of food and medicine.", ja: "食料や薬の将来の供給源を破壊します。", grammar: "sources of ～ は「～の供給源」。destroy は「破壊する」。" },
  { en: "In conclusion, damage to the world's forests is leading to changes in the natural environment", ja: "結論として、世界の森林への被害は自然環境の変化を引き起こし、", grammar: "In conclusion は「結論として」。is leading to ～ は現在進行形「～しつつある」。" },
  { en: "and causing global warming.", ja: "地球温暖化を招いています。", grammar: "causing は現在進行形の一部「～しつつある」。cause は「引き起こす」。" },
  { en: "Looking to the future, governments should act to plant more trees which will absorb carbon dioxide", ja: "将来を見据えて、政府は二酸化炭素を吸収するより多くの木を植え、", grammar: "Looking to ～ は分詞構文「～を見据えて」。which will ～ は trees を説明する関係代名詞。" },
  { en: "and protect forests from illegal logging.", ja: "違法な伐採から森林を守るために行動すべきです。", grammar: "protect A from B は「AをBから守る」。illegal logging は「違法な伐採」。" },
  { en: "Otherwise, deforestation on such a large scale is sure to have terrible effects on the environment.", ja: "さもなければ、これほど大規模な森林伐採は、環境にひどい影響を及ぼすに違いありません。", grammar: "Otherwise は「さもなければ」。on such a large scale は「これほど大規模に」。be sure to do は「きっと～する」。" }
];
