// Core content for the three full languages.
// vocab:     "target|kana|romanization|English"   (kana is Japanese only)
// sentences: "tokens / split / by / slashes|matching / romanization|English"
// script:    "symbol|answer|what to speak"
window.CORE = {
  zh: {
    vocab: [
      '你好||nǐ hǎo|hello', '谢谢||xièxie|thank you', '是||shì|yes / to be', '不||bù|no / not',
      '请||qǐng|please', '对不起||duìbuqǐ|sorry', '水||shuǐ|water', '茶||chá|tea',
      '咖啡||kāfēi|coffee', '米饭||mǐfàn|rice', '面包||miànbāo|bread', '我||wǒ|I / me',
      '你||nǐ|you', '他||tā|he', '我们||wǒmen|we', '吃||chī|to eat', '喝||hē|to drink',
      '去||qù|to go', '来||lái|to come', '看||kàn|to look / watch', '想||xiǎng|to want / think',
      '有||yǒu|to have', '好||hǎo|good', '大||dà|big', '小||xiǎo|small', '今天||jīntiān|today',
      '明天||míngtiān|tomorrow', '昨天||zuótiān|yesterday', '现在||xiànzài|now', '人||rén|person',
      '朋友||péngyou|friend', '妈妈||māma|mum', '爸爸||bàba|dad', '家||jiā|home / family',
      '学校||xuéxiào|school', '书||shū|book', '钱||qián|money', '多少||duōshao|how much / how many',
      '哪里||nǎlǐ|where', '什么||shénme|what', '谁||shéi|who', '猫||māo|cat', '狗||gǒu|dog',
      '早上||zǎoshang|morning', '晚上||wǎnshang|evening', '老师||lǎoshī|teacher', '热||rè|hot'
    ],
    sentences: [
      '我 / 喝 / 茶|wǒ / hē / chá|I drink tea',
      '你 / 好 / 吗|nǐ / hǎo / ma|How are you?',
      '我 / 是 / 老师|wǒ / shì / lǎoshī|I am a teacher',
      '我 / 想 / 吃 / 米饭|wǒ / xiǎng / chī / mǐfàn|I want to eat rice',
      '他 / 不 / 喝 / 咖啡|tā / bù / hē / kāfēi|He doesn\'t drink coffee',
      '这个 / 多少 / 钱|zhège / duōshao / qián|How much is this?',
      '我 / 明天 / 去 / 学校|wǒ / míngtiān / qù / xuéxiào|I go to school tomorrow',
      '厕所 / 在 / 哪里|cèsuǒ / zài / nǎlǐ|Where is the toilet?',
      '我 / 有 / 一 / 只 / 猫|wǒ / yǒu / yì / zhī / māo|I have a cat',
      '今天 / 很 / 热|jīntiān / hěn / rè|It\'s hot today',
      '你 / 叫 / 什么 / 名字|nǐ / jiào / shénme / míngzi|What\'s your name?',
      '我 / 的 / 朋友 / 很 / 好|wǒ / de / péngyou / hěn / hǎo|My friend is very nice'
    ],
    scriptName: 'Tones and characters',
    script: [
      '妈|mā|妈', '麻|má|麻', '马|mǎ|马', '骂|mà|骂', '我|wǒ|我', '你|nǐ|你', '好|hǎo|好',
      '人|rén|人', '大|dà|大', '小|xiǎo|小', '中|zhōng|中', '国|guó|国', '水|shuǐ|水',
      '火|huǒ|火', '山|shān|山', '口|kǒu|口', '日|rì|日', '月|yuè|月', '木|mù|木',
      '天|tiān|天', '女|nǚ|女', '上|shàng|上', '下|xià|下', '吃|chī|吃', '喝|hē|喝',
      '看|kàn|看', '说|shuō|说', '书|shū|书', '茶|chá|茶', '门|mén|门'
    ]
  },
  ja: {
    vocab: [
      'こんにちは||konnichiwa|hello', 'ありがとう||arigatō|thank you', 'はい||hai|yes',
      'いいえ||iie|no', 'おねがいします||onegaishimasu|please', 'すみません||sumimasen|sorry / excuse me',
      '水|みず|mizu|water', 'お茶|おちゃ|ocha|tea', 'コーヒー||kōhī|coffee', 'ご飯|ごはん|gohan|rice / meal',
      'パン||pan|bread', '私|わたし|watashi|I / me', 'あなた||anata|you', '食べる|たべる|taberu|to eat',
      '飲む|のむ|nomu|to drink', '行く|いく|iku|to go', '来る|くる|kuru|to come', '見る|みる|miru|to see / watch',
      '欲しい|ほしい|hoshii|to want (a thing)', 'いい||ii|good', '大きい|おおきい|ōkii|big',
      '小さい|ちいさい|chiisai|small', '今日|きょう|kyō|today', '明日|あした|ashita|tomorrow',
      '昨日|きのう|kinō|yesterday', '今|いま|ima|now', '人|ひと|hito|person', '友達|ともだち|tomodachi|friend',
      '母|はは|haha|(my) mother', '父|ちち|chichi|(my) father', '家|いえ|ie|house', '学校|がっこう|gakkō|school',
      '本|ほん|hon|book', 'お金|おかね|okane|money', 'いくら||ikura|how much', 'どこ||doko|where',
      '何|なに|nani|what', '誰|だれ|dare|who', '猫|ねこ|neko|cat', '犬|いぬ|inu|dog', '朝|あさ|asa|morning',
      '夜|よる|yoru|night', '先生|せんせい|sensei|teacher', '暑い|あつい|atsui|hot (weather)'
    ],
    sentences: [
      'わたし / は / せんせい / です|watashi / wa / sensei / desu|I am a teacher',
      'おちゃ / を / のみます|ocha / o / nomimasu|I drink tea',
      'これ / は / いくら / ですか|kore / wa / ikura / desu ka|How much is this?',
      'トイレ / は / どこ / ですか|toire / wa / doko / desu ka|Where is the toilet?',
      'あした / がっこう / に / いきます|ashita / gakkō / ni / ikimasu|I\'ll go to school tomorrow',
      'ねこ / が / すき / です|neko / ga / suki / desu|I like cats',
      'ごはん / を / たべたい / です|gohan / o / tabetai / desu|I want to eat rice',
      'きょう / は / あつい / です|kyō / wa / atsui / desu|It\'s hot today',
      'コーヒー / は / のみません|kōhī / wa / nomimasen|I don\'t drink coffee',
      'ともだち / と / えいが / を / みます|tomodachi / to / eiga / o / mimasu|I watch a film with a friend',
      'おなまえ / は / なん / ですか|onamae / wa / nan / desu ka|What\'s your name?',
      'いぬ / が / います|inu / ga / imasu|There is a dog'
    ],
    scriptName: 'Hiragana',
    script: [
      'あ|a|あ', 'い|i|い', 'う|u|う', 'え|e|え', 'お|o|お', 'か|ka|か', 'き|ki|き', 'く|ku|く', 'け|ke|け', 'こ|ko|こ',
      'さ|sa|さ', 'し|shi|し', 'す|su|す', 'せ|se|せ', 'そ|so|そ', 'た|ta|た', 'ち|chi|ち', 'つ|tsu|つ', 'て|te|て', 'と|to|と',
      'な|na|な', 'に|ni|に', 'ぬ|nu|ぬ', 'ね|ne|ね', 'の|no|の', 'は|ha|は', 'ひ|hi|ひ', 'ふ|fu|ふ', 'へ|he|へ', 'ほ|ho|ほ',
      'ま|ma|ま', 'み|mi|み', 'む|mu|む', 'め|me|め', 'も|mo|も', 'や|ya|や', 'ゆ|yu|ゆ', 'よ|yo|よ',
      'ら|ra|ら', 'り|ri|り', 'る|ru|る', 'れ|re|れ', 'ろ|ro|ろ', 'わ|wa|わ', 'を|wo (o)|を', 'ん|n|ん'
    ]
  },
  tr: {
    vocab: [
      'merhaba|||hello', 'teşekkürler|||thanks', 'evet|||yes', 'hayır|||no', 'lütfen|||please',
      'özür dilerim|||I\'m sorry', 'su|||water', 'çay|||tea', 'kahve|||coffee', 'pilav|||rice (cooked)',
      'ekmek|||bread', 'ben|||I', 'sen|||you', 'o|||he / she / it', 'biz|||we', 'yemek|||to eat / food',
      'içmek|||to drink', 'gitmek|||to go', 'gelmek|||to come', 'görmek|||to see', 'istemek|||to want',
      'var|||there is / have', 'iyi|||good', 'büyük|||big', 'küçük|||small', 'bugün|||today',
      'yarın|||tomorrow', 'dün|||yesterday', 'şimdi|||now', 'insan|||person', 'arkadaş|||friend',
      'anne|||mother', 'baba|||father', 'ev|||house', 'okul|||school', 'kitap|||book', 'para|||money',
      'ne kadar|||how much', 'nerede|||where', 'ne|||what', 'kim|||who', 'kedi|||cat', 'köpek|||dog',
      'sabah|||morning', 'gece|||night', 'öğretmen|||teacher', 'sıcak|||hot'
    ],
    sentences: [
      'Ben / çay / içiyorum||I\'m drinking tea',
      'Bu / ne / kadar||How much is this?',
      'Tuvalet / nerede||Where is the toilet?',
      'Yarın / okula / gidiyorum||I\'m going to school tomorrow',
      'Ben / öğretmenim||I am a teacher',
      'Kedileri / çok / seviyorum||I love cats',
      'Kahve / içmiyorum||I don\'t drink coffee',
      'Bugün / hava / çok / sıcak||It\'s very hot today',
      'Adın / ne||What\'s your name?',
      'Bir / köpeğim / var||I have a dog',
      'Ekmek / yemek / istiyorum||I want to eat bread',
      'Arkadaşım / çok / iyi||My friend is very nice'
    ],
    scriptName: 'Turkish letters',
    script: [
      'c|j, as in jam|cami', 'ç|ch, as in church|çay', 'ş|sh, as in ship|şeker', 'ğ|silent, stretches the vowel|dağ',
      'ı|uh, like the a in sofa|kız', 'i|ee, as in see|bir', 'ö|like German ö (lips round, say e)|göz',
      'ü|like German ü (lips round, say ee)|gün', 'j|zh, as in measure|jeton', 'y|y, as in yes|yok',
      'e|e, as in bed|ev', 'a|a, as in father|ana', 'r|tapped r|bir', 'v|soft v|ev'
    ]
  }
};
