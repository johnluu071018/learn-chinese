// ===== LEARN CHINESE HSK 1 - UPDATE 1.6.1 (DAILY CONVERSATIONS + IOS CHINESE AUDIO FIX) =====
(function () {
  const DAILY_TALK_KEY = 'hsk1_kids_daily_talk_v1';
  const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  const DT_TOPICS = [
    {
      id: 'greet',
      icon: '👋',
      title: { vi: 'Chào hỏi & Lễ phép', en: 'Greetings & Politeness' },
      sentences: [
        { id: 'dt001', zh: '你好！', py: 'Nǐ hǎo!', vi: 'Xin chào!', en: 'Hello!' },
        { id: 'dt002', zh: '早上好！', py: 'Zǎoshang hǎo!', vi: 'Chào buổi sáng!', en: 'Good morning!' },
        { id: 'dt003', zh: '晚上好！', py: 'Wǎnshang hǎo!', vi: 'Chào buổi tối!', en: 'Good evening!' },
        { id: 'dt004', zh: '你好吗？', py: 'Nǐ hǎo ma?', vi: 'Bạn có khỏe không?', en: 'How are you?' },
        { id: 'dt005', zh: '我很好，谢谢！', py: 'Wǒ hěn hǎo, xièxie!', vi: 'Tôi rất khỏe, cảm ơn!', en: 'I am very well, thank you!' },
        { id: 'dt006', zh: '谢谢你！', py: 'Xièxie nǐ!', vi: 'Cảm ơn bạn!', en: 'Thank you!' },
        { id: 'dt007', zh: '不客气！', py: 'Bú kèqi!', vi: 'Không có gì đâu!', en: "You're welcome!" },
        { id: 'dt008', zh: '对不起！', py: 'Duìbuqǐ!', vi: 'Xin lỗi nhé!', en: 'I am sorry!' },
        { id: 'dt009', zh: '没关系！', py: 'Méi guānxi!', vi: 'Không sao đâu!', en: "It's okay!" },
        { id: 'dt010', zh: '请进，请坐！', py: 'Qǐng jìn, qǐng zuò!', vi: 'Mời vào, mời ngồi!', en: 'Please come in and sit down!' },
        { id: 'dt011', zh: '再见！明天见！', py: 'Zàijiàn! Míngtiān jiàn!', vi: 'Tạm biệt! Hẹn gặp ngày mai!', en: 'Goodbye! See you tomorrow!' },
        { id: 'dt012', zh: '晚安！', py: 'Wǎn’ān!', vi: 'Chúc ngủ ngon!', en: 'Good night!' }
      ]
    },
    {
      id: 'intro',
      icon: '🪪',
      title: { vi: 'Giới thiệu bản thân', en: 'Self Introduction' },
      sentences: [
        { id: 'dt013', zh: '你叫什么名字？', py: 'Nǐ jiào shénme míngzi?', vi: 'Bạn tên là gì?', en: 'What is your name?' },
        { id: 'dt014', zh: '很高兴认识你！', py: 'Hěn gāoxìng rènshi nǐ!', vi: 'Rất vui được làm quen với bạn!', en: 'Nice to meet you!' },
        { id: 'dt015', zh: '你几岁了？', py: 'Nǐ jǐ suì le?', vi: 'Bạn mấy tuổi rồi?', en: 'How old are you?' },
        { id: 'dt016', zh: '我今年六岁。', py: 'Wǒ jīnnián liù suì.', vi: 'Năm nay mình sáu tuổi.', en: 'I am six years old this year.' },
        { id: 'dt017', zh: '我是学生。', py: 'Wǒ shì xuésheng.', vi: 'Mình là học sinh.', en: 'I am a student.' },
        { id: 'dt018', zh: '你是哪国人？', py: 'Nǐ shì nǎ guórén?', vi: 'Bạn là người nước nào?', en: 'Which country are you from?' },
        { id: 'dt019', zh: '他是中国人。', py: 'Tā shì Zhōngguórén.', vi: 'Anh ấy là người Trung Quốc.', en: 'He is Chinese.' },
        { id: 'dt020', zh: '你住在哪里？', py: 'Nǐ zhù zài nǎlǐ?', vi: 'Bạn sống ở đâu?', en: 'Where do you live?' },
        { id: 'dt021', zh: '我会说一点儿汉语。', py: 'Wǒ huì shuō yìdiǎnr Hànyǔ.', vi: 'Mình biết nói một chút tiếng Trung.', en: 'I can speak a little Chinese.' },
        { id: 'dt022', zh: '我喜欢学汉语。', py: 'Wǒ xǐhuan xué Hànyǔ.', vi: 'Mình thích học tiếng Trung.', en: 'I like learning Chinese.' },
        { id: 'dt023', zh: '你呢？', py: 'Nǐ ne?', vi: 'Còn bạn thì sao?', en: 'And you?' },
        { id: 'dt024', zh: '我们是好朋友。', py: 'Wǒmen shì hǎo péngyou.', vi: 'Chúng ta là bạn tốt.', en: 'We are good friends.' }
      ]
    },
    {
      id: 'family',
      icon: '🏠',
      title: { vi: 'Gia đình & Bạn bè', en: 'Family & Friends' },
      sentences: [
        { id: 'dt025', zh: '这是我的家。', py: 'Zhè shì wǒ de jiā.', vi: 'Đây là nhà của mình.', en: 'This is my home.' },
        { id: 'dt026', zh: '我爱爸爸和妈妈。', py: 'Wǒ ài bàba hé māma.', vi: 'Con yêu bố và mẹ.', en: 'I love Dad and Mom.' },
        { id: 'dt027', zh: '你家有几口人？', py: 'Nǐ jiā yǒu jǐ kǒu rén?', vi: 'Nhà bạn có mấy người?', en: 'How many people are in your family?' },
        { id: 'dt028', zh: '我家有三个人。', py: 'Wǒ jiā yǒu sān ge rén.', vi: 'Nhà mình có ba người.', en: 'There are three people in my family.' },
        { id: 'dt029', zh: '爸爸是医生。', py: 'Bàba shì yīshēng.', vi: 'Bố là bác sĩ.', en: 'Dad is a doctor.' },
        { id: 'dt030', zh: '妈妈是老师。', py: 'Māma shì lǎoshī.', vi: 'Mẹ là giáo viên.', en: 'Mom is a teacher.' },
        { id: 'dt031', zh: '妈妈在家里。', py: 'Māma zài jiā lǐ.', vi: 'Mẹ đang ở trong nhà.', en: 'Mom is at home.' },
        { id: 'dt032', zh: '爸爸去工作了。', py: 'Bàba qù gōngzuò le.', vi: 'Bố đi làm rồi.', en: 'Dad went to work.' },
        { id: 'dt033', zh: '这是我的小猫。', py: 'Zhè shì wǒ de xiǎo māo.', vi: 'Đây là chú mèo nhỏ của mình.', en: 'This is my little cat.' },
        { id: 'dt034', zh: '我喜欢小狗。', py: 'Wǒ xǐhuan xiǎo gǒu.', vi: 'Mình thích chú chó nhỏ.', en: 'I like little dogs.' },
        { id: 'dt035', zh: '他是我最好的朋友。', py: 'Tā shì wǒ zuì hǎo de péngyou.', vi: 'Cậu ấy là bạn thân nhất của mình.', en: 'He is my best friend.' }
      ]
    },
    {
      id: 'food',
      icon: '🍜',
      title: { vi: 'Ăn uống hằng ngày', en: 'Daily Food & Drinks' },
      sentences: [
        { id: 'dt036', zh: '你想吃什么？', py: 'Nǐ xiǎng chī shénme?', vi: 'Bạn muốn ăn gì?', en: 'What do you want to eat?' },
        { id: 'dt037', zh: '你想喝什么？', py: 'Nǐ xiǎng hē shénme?', vi: 'Bạn muốn uống gì?', en: 'What do you want to drink?' },
        { id: 'dt038', zh: '我想喝水。', py: 'Wǒ xiǎng hē shuǐ.', vi: 'Con muốn uống nước.', en: 'I want to drink water.' },
        { id: 'dt039', zh: '我想吃米饭。', py: 'Wǒ xiǎng chī mǐfàn.', vi: 'Con muốn ăn cơm.', en: 'I want to eat rice.' },
        { id: 'dt040', zh: '我喜欢吃苹果。', py: 'Wǒ xǐhuan chī píngguǒ.', vi: 'Con thích ăn táo.', en: 'I like eating apples.' },
        { id: 'dt041', zh: '这个水果很好吃！', py: 'Zhège shuǐguǒ hěn hǎochī!', vi: 'Trái cây này ngon quá!', en: 'This fruit is delicious!' },
        { id: 'dt042', zh: '中国菜很好吃！', py: 'Zhōngguó cài hěn hǎochī!', vi: 'Món ăn Trung Quốc rất ngon!', en: 'Chinese food is very tasty!' },
        { id: 'dt043', zh: '爸爸喜欢喝茶。', py: 'Bàba xǐhuan hē chá.', vi: 'Bố thích uống trà.', en: 'Dad likes drinking tea.' },
        { id: 'dt044', zh: '请给我一杯水。', py: 'Qǐng gěi wǒ yì bēi shuǐ.', vi: 'Làm ơn cho tôi một cốc nước.', en: 'Please give me a cup of water.' },
        { id: 'dt045', zh: '我们一起吃饭吧！', py: 'Wǒmen yìqǐ chīfàn ba!', vi: 'Chúng ta cùng ăn cơm nhé!', en: "Let's eat together!" },
        { id: 'dt046', zh: '太好吃了！', py: 'Tài hǎochī le!', vi: 'Ngon tuyệt vời luôn!', en: 'So delicious!' },
        { id: 'dt047', zh: '我吃好了，谢谢妈妈！', py: 'Wǒ chī hǎo le, xièxie māma!', vi: 'Con ăn xong rồi, cảm ơn mẹ!', en: 'I finished eating, thank you Mom!' }
      ]
    },
    {
      id: 'school',
      icon: '🎒',
      title: { vi: 'Trường học & Học tập', en: 'School & Studying' },
      sentences: [
        { id: 'dt048', zh: '老师好！', py: 'Lǎoshī hǎo!', vi: 'Em chào thầy / cô ạ!', en: 'Hello, teacher!' },
        { id: 'dt049', zh: '我去学校学习。', py: 'Wǒ qù xuéxiào xuéxí.', vi: 'Mình đi đến trường học bài.', en: 'I go to school to study.' },
        { id: 'dt050', zh: '我在学习汉语。', py: 'Wǒ zài xuéxí Hànyǔ.', vi: 'Mình đang học tiếng Trung.', en: 'I am learning Chinese.' },
        { id: 'dt051', zh: '我会写这个汉字。', py: 'Wǒ huì xiě zhège Hànzì.', vi: 'Mình biết viết chữ Hán này.', en: 'I can write this Chinese character.' },
        { id: 'dt052', zh: '请再说一遍！', py: 'Qǐng zài shuō yí biàn!', vi: 'Làm ơn nói lại một lần nữa nhé!', en: 'Please say it again!' },
        { id: 'dt053', zh: '这个怎么读？', py: 'Zhège zěnme dú?', vi: 'Chữ này đọc như thế nào?', en: 'How do you read this?' },
        { id: 'dt054', zh: '这是什么意思？', py: 'Zhè shì shénme yìsi?', vi: 'Cái này nghĩa là gì?', en: 'What does this mean?' },
        { id: 'dt055', zh: '我听懂了！', py: 'Wǒ tīngdǒng le!', vi: 'Con nghe hiểu rồi ạ!', en: 'I understood!' },
        { id: 'dt056', zh: '我喜欢看书。', py: 'Wǒ xǐhuan kànshū.', vi: 'Mình thích đọc sách.', en: 'I like reading books.' },
        { id: 'dt057', zh: '这是谁的书？', py: 'Zhè shì shéi de shū?', vi: 'Đây là quyển sách của ai?', en: 'Whose book is this?' },
        { id: 'dt058', zh: '你在做什么？', py: 'Nǐ zài zuò shénme?', vi: 'Bạn đang làm gì thế?', en: 'What are you doing?' }
      ]
    },
    {
      id: 'time',
      icon: '⏰',
      title: { vi: 'Thời gian & Sinh hoạt', en: 'Time & Daily Routine' },
      sentences: [
        { id: 'dt059', zh: '现在几点了？', py: 'Xiànzài jǐ diǎn le?', vi: 'Bây giờ là mấy giờ rồi?', en: 'What time is it now?' },
        { id: 'dt060', zh: '现在八点了。', py: 'Xiànzài bā diǎn le.', vi: 'Bây giờ là tám giờ rồi.', en: "It's eight o'clock now." },
        { id: 'dt061', zh: '今天星期几？', py: 'Jīntiān xīngqī jǐ?', vi: 'Hôm nay là thứ mấy?', en: 'What day is today?' },
        { id: 'dt062', zh: '今天几月几号？', py: 'Jīntiān jǐ yuè jǐ hào?', vi: 'Hôm nay ngày mấy tháng mấy?', en: "What is today's date?" },
        { id: 'dt063', zh: '我上午去学校。', py: 'Wǒ shàngwǔ qù xuéxiào.', vi: 'Buổi sáng mình đi học.', en: 'I go to school in the morning.' },
        { id: 'dt064', zh: '我中午吃米饭。', py: 'Wǒ zhōngwǔ chī mǐfàn.', vi: 'Buổi trưa mình ăn cơm.', en: 'I eat rice at noon.' },
        { id: 'dt065', zh: '我下午看书。', py: 'Wǒ xiàwǔ kànshū.', vi: 'Buổi chiều mình đọc sách.', en: 'I read books in the afternoon.' },
        { id: 'dt066', zh: '昨天我去看电影了。', py: 'Zuótiān wǒ qù kàn diànyǐng le.', vi: 'Hôm qua mình đi xem phim rồi.', en: 'Yesterday I went to watch a movie.' },
        { id: 'dt067', zh: '明天你想做什么？', py: 'Míngtiān nǐ xiǎng zuò shénme?', vi: 'Ngày mai bạn muốn làm gì?', en: 'What do you want to do tomorrow?' },
        { id: 'dt068', zh: '现在九点了，我想睡觉。', py: 'Xiànzài jiǔ diǎn le, wǒ xiǎng shuìjiào.', vi: 'Chín giờ rồi, con muốn đi ngủ.', en: "It's 9 o'clock, I want to sleep." },
        { id: 'dt069', zh: '我们几点回家？', py: 'Wǒmen jǐ diǎn huí jiā?', vi: 'Mấy giờ chúng ta về nhà?', en: 'What time do we go home?' }
      ]
    },
    {
      id: 'weather',
      icon: '🌤️',
      title: { vi: 'Thời tiết & Cảm xúc', en: 'Weather & Feelings' },
      sentences: [
        { id: 'dt070', zh: '今天天气怎么样？', py: 'Jīntiān tiānqì zěnmeyàng?', vi: 'Thời tiết hôm nay thế nào?', en: 'How is the weather today?' },
        { id: 'dt071', zh: '今天天气很好！', py: 'Jīntiān tiānqì hěn hǎo!', vi: 'Thời tiết hôm nay rất đẹp!', en: 'The weather is great today!' },
        { id: 'dt072', zh: '今天太热了！', py: 'Jīntiān tài rè le!', vi: 'Hôm nay nóng quá!', en: 'It is too hot today!' },
        { id: 'dt073', zh: '今天很冷。', py: 'Jīntiān hěn lěng.', vi: 'Hôm nay rất lạnh.', en: 'It is very cold today.' },
        { id: 'dt074', zh: '外面下雨了。', py: 'Wàimiàn xiàyǔ le.', vi: 'Bên ngoài trời mưa rồi.', en: 'It is raining outside.' },
        { id: 'dt075', zh: '明天会下雨吗？', py: 'Míngtiān huì xiàyǔ ma?', vi: 'Ngày mai trời có mưa không?', en: 'Will it rain tomorrow?' },
        { id: 'dt076', zh: '我今天很高兴！', py: 'Wǒ jīntiān hěn gāoxìng!', vi: 'Hôm nay mình rất vui!', en: 'I am very happy today!' },
        { id: 'dt077', zh: '太好了！', py: 'Tài hǎo le!', vi: 'Tuyệt vời quá!', en: 'Awesome / That is great!' },
        { id: 'dt078', zh: '你喜欢这个吗？', py: 'Nǐ xǐhuan zhège ma?', vi: 'Bạn có thích cái này không?', en: 'Do you like this?' },
        { id: 'dt079', zh: '我很喜欢！', py: 'Wǒ hěn xǐhuan!', vi: 'Mình rất thích!', en: 'I like it very much!' }
      ]
    },
    {
      id: 'shop',
      icon: '🛍️',
      title: { vi: 'Mua sắm & Đồ vật', en: 'Shopping & Things' },
      sentences: [
        { id: 'dt080', zh: '这个多少钱？', py: 'Zhège duōshao qián?', vi: 'Cái này bao nhiêu tiền?', en: 'How much is this?' },
        { id: 'dt081', zh: '我要买这个。', py: 'Wǒ yào mǎi zhège.', vi: 'Tôi muốn mua cái này.', en: 'I want to buy this one.' },
        { id: 'dt082', zh: '这件衣服很漂亮！', py: 'Zhè jiàn yīfu hěn piàoliang!', vi: 'Bộ quần áo này đẹp quá!', en: 'These clothes are so pretty!' },
        { id: 'dt083', zh: '我去商店买东西。', py: 'Wǒ qù shāngdiàn mǎi dōngxi.', vi: 'Mình đi cửa hàng mua đồ.', en: 'I go to the store to buy things.' },
        { id: 'dt084', zh: '你有苹果吗？', py: 'Nǐ yǒu píngguǒ ma?', vi: 'Bạn có táo không?', en: 'Do you have apples?' },
        { id: 'dt085', zh: '我要三个苹果。', py: 'Wǒ yào sān ge píngguǒ.', vi: 'Cho tôi ba quả táo.', en: 'I would like three apples.' },
        { id: 'dt086', zh: '桌子上有电脑。', py: 'Zhuōzi shàng yǒu diànnǎo.', vi: 'Trên bàn có máy tính.', en: 'There is a computer on the desk.' },
        { id: 'dt087', zh: '小猫在椅子下面。', py: 'Xiǎo māo zài yǐzi xiàmiàn.', vi: 'Chú mèo ở dưới cái ghế.', en: 'The cat is under the chair.' },
        { id: 'dt088', zh: '我在看电视。', py: 'Wǒ zài kàn diànshì.', vi: 'Mình đang xem tivi.', en: 'I am watching TV.' },
        { id: 'dt089', zh: '那个太大了，我要小的。', py: 'Nàge tài dà le, wǒ yào xiǎo de.', vi: 'Cái kia to quá, tôi lấy cái nhỏ.', en: 'That one is too big, I want a small one.' }
      ]
    },
    {
      id: 'travel',
      icon: '🚗',
      title: { vi: 'Đi lại & Vị trí', en: 'Travel & Places' },
      sentences: [
        { id: 'dt090', zh: '你去哪儿？', py: 'Nǐ qù nǎr?', vi: 'Bạn đi đâu đấy?', en: 'Where are you going?' },
        { id: 'dt091', zh: '我回家。', py: 'Wǒ huí jiā.', vi: 'Mình đi về nhà.', en: 'I am going home.' },
        { id: 'dt092', zh: '学校在哪里？', py: 'Xuéxiào zài nǎlǐ?', vi: 'Trường học ở đâu thế?', en: 'Where is the school?' },
        { id: 'dt093', zh: '商店在前面。', py: 'Shāngdiàn zài qiánmiàn.', vi: 'Cửa hàng ở phía trước.', en: 'The store is ahead.' },
        { id: 'dt094', zh: '医院在后面。', py: 'Yīyuàn zài hòumiàn.', vi: 'Bệnh viện ở phía sau.', en: 'The hospital is behind.' },
        { id: 'dt095', zh: '我们怎么去？', py: 'Wǒmen zěnme qù?', vi: 'Chúng ta đi bằng cách nào?', en: 'How do we get there?' },
        { id: 'dt096', zh: '我们坐出租车去。', py: 'Wǒmen zuò chūzūchē qù.', vi: 'Chúng ta đi bằng taxi.', en: 'We go by taxi.' },
        { id: 'dt097', zh: '爸爸会开车。', py: 'Bàba huì kāichē.', vi: 'Bố biết lái xe ô tô.', en: 'Dad can drive a car.' },
        { id: 'dt098', zh: '我们坐飞机去北京。', py: 'Wǒmen zuò fēijī qù Běijīng.', vi: 'Chúng ta đi máy bay tới Bắc Kinh.', en: 'We fly to Beijing by plane.' },
        { id: 'dt099', zh: '我在火车站。', py: 'Wǒ zài huǒchēzhàn.', vi: 'Tôi đang ở ga tàu hỏa.', en: 'I am at the train station.' }
      ]
    },
    {
      id: 'mini',
      icon: '💬',
      title: { vi: 'Phản xạ giao tiếp ngắn', en: 'Everyday Quick Phrases' },
      sentences: [
        { id: 'dt100', zh: '好的，没问题！', py: 'Hǎo de, méi wèntí!', vi: 'Được rồi, không vấn đề gì!', en: 'Okay, no problem!' },
        { id: 'dt101', zh: '是的！', py: 'Shì de!', vi: 'Đúng rồi! / Vâng ạ!', en: 'Yes, that is right!' },
        { id: 'dt102', zh: '不是的。', py: 'Bú shì de.', vi: 'Không phải đâu.', en: 'No, it is not.' },
        { id: 'dt103', zh: '我不知道。', py: 'Wǒ bù zhīdào.', vi: 'Mình không biết.', en: "I don't know." },
        { id: 'dt104', zh: '请等一下！', py: 'Qǐng děng yíxià!', vi: 'Chờ một chút nhé!', en: 'Please wait a moment!' },
        { id: 'dt105', zh: '快一点儿！', py: 'Kuài yìdiǎnr!', vi: 'Nhanh lên một chút nhé!', en: 'Hurry up a little!' },
        { id: 'dt106', zh: '喂，你好！', py: 'Wéi, nǐ hǎo!', vi: 'A lô, xin chào!', en: 'Hello! (on the phone)' },
        { id: 'dt107', zh: '爸爸在打电话。', py: 'Bàba zài dǎ diànhuà.', vi: 'Bố đang gọi điện thoại.', en: 'Dad is on the phone.' },
        { id: 'dt108', zh: '你看见我的猫了吗？', py: 'Nǐ kànjiàn wǒ de māo le ma?', vi: 'Bạn có thấy con mèo của mình không?', en: 'Did you see my cat?' },
        { id: 'dt109', zh: '我能帮你吗？', py: 'Wǒ néng bāng nǐ ma?', vi: 'Mình có thể giúp gì cho bạn?', en: 'Can I help you?' },
        { id: 'dt110', zh: '加油！你真棒！', py: 'Jiāyóu! Nǐ zhēn bàng!', vi: 'Cố lên! Bạn giỏi lắm!', en: 'Keep going! You are awesome!' }
      ]
    }
  ];

  const DT_TEXT = {
    vi: {
      hubBtn: (done, total) => `🗣️ Luyện Nghe & Đọc Giao Tiếp (${done}/${total})`,
      levelModalTitle: '🗣️ Luyện Nghe & Đọc Giao Tiếp',
      levelModalSub: 'Chọn cấp độ để luyện nghe chuẩn và đọc theo các câu nói hằng ngày:',
      hsk1Title: 'HSK 1 — Giao Tiếp Thông Dụng Hằng Ngày',
      hsk1Desc: (topics, count, done) => `${topics} chủ đề quen thuộc • ${count} câu thực tế • Đã đọc chuẩn ${done}/${count} câu`,
      hsk1OpenBtn: 'Mở ngay ➡️',
      hsk2Title: 'HSK 2 — Giao Tiếp Mở Rộng',
      hsk2Desc: 'Sắp ra mắt trong bản cập nhật tới',
      hsk2Badge: '🔒 Sắp mở',
      backLevels: '⬅️ Chọn cấp độ',
      hsk1Header: '🗣️ Giao Tiếp HSK 1',
      tabAll: (n) => `Tất cả (${n})`,
      tabFav: (n) => `⭐ Yêu thích (${n})`,
      searchPh: 'Tìm câu nói (tiếng Việt, Anh, Pinyin, chữ Hán)...',
      autoPlayStart: '▶️ Nghe tự động',
      autoPlayStop: '⏹️ Dừng phát',
      toggleHideMeaning: '👁️ Đang hiện nghĩa',
      toggleShowMeaning: '🙈 Đang ẩn nghĩa',
      bilingualAudioOn: '🔊 Trung + Việt',
      bilingualAudioOff: '🔊 Chỉ đọc Trung',
      voiceAuto: '🔊 Giọng: Tự động',
      voiceOnline: '🌐 Giọng: Online',
      btnNormal: '🔊 Nghe',
      btnSlow: '🐢 Chậm',
      btnSpeak: '🎙️ Đọc theo',
      btnSpeaking: '🔴 Đang nghe...',
      spokenOkBadge: '✅ Đọc chuẩn',
      emptyList: 'Không tìm thấy câu nào phù hợp!',
      speakPass: (pct) => `🎉 Chuẩn ${pct}%! Rất tuyệt vời!`,
      speakRetry: (pct, heard) => `💡 Đạt ${pct}% (cần ≥ 80%). Máy nghe: "${heard}". Thử đọc lại chậm hơn nhé!`,
      speakNoAudio: '🤔 Chưa nghe rõ giọng đọc, bấm lại nút Đọc theo nhé!',
      speakNoSupport: '⚠️ Trình duyệt này chưa bật Micro nhận diện giọng nói. Hãy bấm 🔊 Nghe và đọc nhẩm theo nhé!',
      rewardToast: '🌟 Xuất sắc! Bé vừa đọc chuẩn thêm 5 câu giao tiếp (+2 ⭐)!'
    },
    en: {
      hubBtn: (done, total) => `🗣️ Daily Listening & Speaking (${done}/${total})`,
      levelModalTitle: '🗣️ Daily Listening & Speaking',
      levelModalSub: 'Choose a level to practice everyday Chinese sentences:',
      hsk1Title: 'HSK 1 — Everyday Daily Conversations',
      hsk1Desc: (topics, count, done) => `${topics} daily topics • ${count} practical sentences • Spoken ${done}/${count}`,
      hsk1OpenBtn: 'Open ➡️',
      hsk2Title: 'HSK 2 — Extended Conversations',
      hsk2Desc: 'Coming soon in a future update',
      hsk2Badge: '🔒 Soon',
      backLevels: '⬅️ Levels',
      hsk1Header: '🗣️ HSK 1 Daily Talk',
      tabAll: (n) => `All (${n})`,
      tabFav: (n) => `⭐ Saved (${n})`,
      searchPh: 'Search sentences (English, Vietnamese, Pinyin, Hanzi)...',
      autoPlayStart: '▶️ Auto-Play',
      autoPlayStop: '⏹️ Stop',
      toggleHideMeaning: '👁️ Meaning Shown',
      toggleShowMeaning: '🙈 Meaning Hidden',
      bilingualAudioOn: '🔊 ZH + EN',
      bilingualAudioOff: '🔊 Chinese Only',
      voiceAuto: '🔊 ZH: Auto',
      voiceOnline: '🌐 ZH: Online',
      btnNormal: '🔊 Listen',
      btnSlow: '🐢 Slow',
      btnSpeak: '🎙️ Speak',
      btnSpeaking: '🔴 Listening...',
      spokenOkBadge: '✅ Mastered',
      emptyList: 'No matching sentences found!',
      speakPass: (pct) => `🎉 ${pct}% Accurate! Great job!`,
      speakRetry: (pct, heard) => `💡 ${pct}% (need ≥ 80%). Heard: "${heard}". Try again slowly!`,
      speakNoAudio: '🤔 Could not hear clearly. Tap Speak to try again!',
      speakNoSupport: '⚠️ Speech recognition is unavailable here. Tap Listen and shadow aloud!',
      rewardToast: '🌟 Awesome! 5 more daily sentences mastered (+2 ⭐)!'
    }
  };

  const HOMOPHONE_GROUPS = ['他她它', '的得地', '做坐', '在再', '么吗', '两俩'];
  const DIGIT_TO_ZH = {
    '0': '零', '1': '一', '2': '二', '3': '三', '4': '四',
    '5': '五', '6': '六', '7': '七', '8': '八', '9': '九'
  };

  let dtState = loadDtState();
  let currentScreen = 'levels'; // 'levels' | 'hsk1'
  let activeTopicId = 'greet'; // topic id | 'all' | 'fav'
  let searchQuery = '';
  let hideMeaning = false;
  let bilingualAutoAudio = true;

  // Auto-play, Audio & Speech state
  let autoPlayActive = false;
  let autoPlayTimer = null;
  let autoPlaySentenceId = null;
  let playToken = 0;
  let cachedVoices = [];
  let dtAudio = null;
  let activeRec = null;
  let activeRecId = null;
  let speakFeedbackMap = {};

  const $id = (id) => document.getElementById(id);

  function getLang() {
    return (typeof state !== 'undefined' && state && state.lang === 'en') ? 'en' : 'vi';
  }

  function dtt() {
    return DT_TEXT[getLang()] || DT_TEXT.vi;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normSearch(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/ü/g, 'u')
      .trim();
  }

  function loadDtState() {
    try {
      const raw = localStorage.getItem(DAILY_TALK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          spoken: parsed.spoken && typeof parsed.spoken === 'object' ? parsed.spoken : {},
          favs: parsed.favs && typeof parsed.favs === 'object' ? parsed.favs : {},
          rewardMilestones: Number(parsed.rewardMilestones) || 0,
          zhVoiceMode: parsed.zhVoiceMode === 'online' ? 'online' : 'auto'
        };
      }
    } catch (e) {}
    return { spoken: {}, favs: {}, rewardMilestones: 0, zhVoiceMode: 'auto' };
  }

  function saveDtState() {
    localStorage.setItem(DAILY_TALK_KEY, JSON.stringify(dtState));
    updateDailyTalkHubBtn();
  }

  function getAllSentences() {
    const out = [];
    DT_TOPICS.forEach((tp) => {
      tp.sentences.forEach((s) => {
        out.push({ ...s, _topicId: tp.id, _topicIcon: tp.icon, _topicTitle: tp.title });
      });
    });
    return out;
  }

  function getTotalSentenceCount() {
    return DT_TOPICS.reduce((sum, tp) => sum + tp.sentences.length, 0);
  }

  function getSpokenCount() {
    return Object.keys(dtState.spoken).length;
  }

  function getFavCount() {
    return Object.keys(dtState.favs).length;
  }

  // ===== BỘ ÂM THANH 2 LỚP CHUẨN IOS (NATIVE VOICE + ONLINE MP3 FALLBACK) =====
  function refreshVoices() {
    if (!('speechSynthesis' in window)) return [];
    try {
      const v = window.speechSynthesis.getVoices();
      if (v && v.length) cachedVoices = v;
    } catch (e) {}
    return cachedVoices;
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    try {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    } catch (e) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function pickBestVoice(langCode) {
    const list = refreshVoices();
    if (!list.length) return null;
    const lower = String(langCode || '').toLowerCase();

    if (lower.startsWith('zh')) {
      return (
        list.find((v) => /zh[-_](cn|hans)/i.test(v.lang) && /tingting|yu-?shu|li-?mu/i.test(v.name)) ||
        list.find((v) => /zh[-_](cn|hans)/i.test(v.lang)) ||
        list.find((v) => /zh[-_](tw|hk|hant)/i.test(v.lang)) ||
        list.find((v) => /^zh/i.test(v.lang)) ||
        list.find((v) => /chinese|mandarin|tingting|meijia|sinji/i.test(v.name)) ||
        null
      );
    }

    const prefix = lower.split('-')[0];
    return (
      list.find((v) => v.lang && v.lang.toLowerCase().replace('_', '-') === lower) ||
      list.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function ensureDtAudio() {
    if (!dtAudio) {
      dtAudio = new Audio();
      dtAudio.preload = 'auto';
      dtAudio.setAttribute('playsinline', '');
    }
    return dtAudio;
  }

  function unlockAudioForIOS() {
    try {
      const a = ensureDtAudio();
      if (!a.__unlocked) {
        a.src = SILENT_WAV;
        const p = a.play();
        if (p && typeof p.then === 'function') {
          p.then(() => { a.pause(); a.__unlocked = true; }).catch(() => {});
        } else {
          a.__unlocked = true;
        }
      }
    } catch (e) {}
    try {
      if ('speechSynthesis' in window && window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch (e) {}
  }

  function stopDtAudioOnly() {
    if (!dtAudio) return;
    try {
      dtAudio.onended = null;
      dtAudio.onerror = null;
      dtAudio.pause();
    } catch (e) {}
  }

  function playChineseOnlineAudio(text, slow, token, onDone) {
    if (token !== playToken) return;
    const a = ensureDtAudio();
    let settled = false;
    let wd = null;

    const finish = (ok) => {
      if (settled) return;
      settled = true;
      if (wd) clearTimeout(wd);
      a.onended = null;
      a.onerror = null;
      if (token === playToken && onDone) onDone(ok);
    };

    try {
      a.pause();
      a.onended = () => finish(true);
      a.onerror = () => finish(false);
      a.src = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&le=zh`;
      a.playbackRate = slow ? 0.72 : 1.0;

      const estMs = Math.max(4500, Math.min(14000, text.length * 520 + 2800));
      wd = setTimeout(() => finish(false), estMs);

      const p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => finish(false));
      }
    } catch (e) {
      finish(false);
    }
  }

  function speakViaNativeSynth(text, langCode, rate, token, onResult) {
    if (token !== playToken) return;
    if (!('speechSynthesis' in window) || !text) {
      if (onResult) onResult(false);
      return;
    }

    const startSpeak = () => {
      if (token !== playToken) return;
      try {
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      } catch (e) {}

      const u = new SpeechSynthesisUtterance(text);
      const voice = pickBestVoice(langCode);
      if (voice) {
        u.voice = voice;
        u.lang = voice.lang || langCode;
      } else {
        u.lang = langCode;
      }
      u.rate = rate;
      u.volume = 1;

      const startedAt = Date.now();
      let settled = false;
      let wd = null;

      const finish = (ok) => {
        if (settled) return;
        settled = true;
        if (wd) clearTimeout(wd);
        if (token === playToken && onResult) onResult(ok);
      };

      u.onend = () => {
        const elapsed = Date.now() - startedAt;
        finish(elapsed >= 130);
      };
      u.onerror = () => finish(false);

      const estMs = Math.max(4000, Math.min(12000, text.length * 460 + 2200));
      wd = setTimeout(() => finish(true), estMs);

      window.speechSynthesis.speak(u);
    };

    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
      autoPlayTimer = setTimeout(startSpeak, 70);
    } else {
      startSpeak();
    }
  }

  function speakSmart(text, langCode, rate, slow, token, onComplete) {
    if (token !== playToken) return;
    const isZh = String(langCode || '').toLowerCase().startsWith('zh');

    if (!isZh) {
      speakViaNativeSynth(text, langCode, rate, token, () => {
        if (token === playToken && onComplete) onComplete();
      });
      return;
    }

    if (dtState.zhVoiceMode === 'online') {
      playChineseOnlineAudio(text, slow, token, (ok) => {
        if (token !== playToken) return;
        if (ok) {
          if (onComplete) onComplete();
        } else {
          speakViaNativeSynth(text, 'zh-CN', rate, token, () => {
            if (token === playToken && onComplete) onComplete();
          });
        }
      });
      return;
    }

    const zhVoice = pickBestVoice('zh-CN');
    if (!zhVoice) {
      playChineseOnlineAudio(text, slow, token, (ok) => {
        if (token !== playToken) return;
        if (ok) {
          if (onComplete) onComplete();
        } else {
          speakViaNativeSynth(text, 'zh-CN', rate, token, () => {
            if (token === playToken && onComplete) onComplete();
          });
        }
      });
      return;
    }

    speakViaNativeSynth(text, 'zh-CN', rate, token, (ok) => {
      if (token !== playToken) return;
      if (ok) {
        if (onComplete) onComplete();
      } else {
        playChineseOnlineAudio(text, slow, token, () => {
          if (token === playToken && onComplete) onComplete();
        });
      }
    });
  }

  // ===== ÂM THANH & PHÁT TỰ ĐỘNG =====
  function stopSpeechAndAutoPlay() {
    playToken += 1;
    autoPlayActive = false;
    autoPlaySentenceId = null;
    if (autoPlayTimer) {
      clearTimeout(autoPlayTimer);
      autoPlayTimer = null;
    }
    stopDtAudioOnly();
    if (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      window.speechSynthesis.cancel();
    }
    stopMicRec();
  }

  function stopMicRec() {
    activeRecId = null;
    if (activeRec) {
      try {
        activeRec.onresult = null;
        activeRec.onerror = null;
        activeRec.onend = null;
        activeRec.abort();
      } catch (e) {}
      activeRec = null;
    }
  }

  function playSentenceOnce(sentence, slow = false) {
    unlockAudioForIOS();
    stopSpeechAndAutoPlay();
    updateAutoPlayBtnUI();
    const myToken = ++playToken;
    highlightPlayingCard(sentence.id, false);
    speakSmart(sentence.zh, 'zh-CN', slow ? 0.56 : 0.85, slow, myToken, () => {
      if (myToken === playToken) highlightPlayingCard(null, false);
    });
  }

  function highlightPlayingCard(id, scrollIntoView = false) {
    autoPlaySentenceId = id;
    document.querySelectorAll('.dt-card').forEach((el) => {
      el.classList.toggle('playing', el.dataset.sid === id);
    });
    if (id && scrollIntoView) {
      const activeEl = document.querySelector(`.dt-card[data-sid="${id}"]`);
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  function startAutoPlayCurrentList() {
    const list = getFilteredSentences();
    if (!list.length) return;

    unlockAudioForIOS();
    stopSpeechAndAutoPlay();
    autoPlayActive = true;
    const myToken = ++playToken;
    updateAutoPlayBtnUI();

    const lang = getLang();
    let idx = 0;

    function playStep() {
      if (!autoPlayActive || myToken !== playToken || idx >= list.length) {
        stopSpeechAndAutoPlay();
        highlightPlayingCard(null, false);
        updateAutoPlayBtnUI();
        return;
      }
      const item = list[idx];
      highlightPlayingCard(item.id, true);

      speakSmart(item.zh, 'zh-CN', 0.82, false, myToken, () => {
        if (!autoPlayActive || myToken !== playToken) return;
        if (bilingualAutoAudio) {
          autoPlayTimer = setTimeout(() => {
            if (!autoPlayActive || myToken !== playToken) return;
            const meaningText = lang === 'en' ? item.en : item.vi;
            speakSmart(meaningText, lang === 'en' ? 'en-US' : 'vi-VN', 0.94, false, myToken, () => {
              if (!autoPlayActive || myToken !== playToken) return;
              idx += 1;
              autoPlayTimer = setTimeout(playStep, 700);
            });
          }, 350);
        } else {
          idx += 1;
          autoPlayTimer = setTimeout(playStep, 900);
        }
      });
    }

    playStep();
  }

  function updateAutoPlayBtnUI() {
    const btn = $id('dt-btn-autoplay');
    if (!btn) return;
    btn.textContent = autoPlayActive ? dtt().autoPlayStop : dtt().autoPlayStart;
    btn.classList.toggle('stop-mode', autoPlayActive);
  }

  // ===== CHẤM ĐIỂM ĐỌC THEO (≥ 80%) =====
  function cleanZh(str) {
    let s = String(str || '').replace(/10/g, '十');
    s = s.replace(/[0-9]/g, (d) => DIGIT_TO_ZH[d] || d);
    return s.replace(/[^\u4e00-\u9fff]/g, '');
  }

  function isSameChar(a, b) {
    if (a === b) return true;
    for (const grp of HOMOPHONE_GROUPS) {
      if (grp.includes(a) && grp.includes(b)) return true;
    }
    return false;
  }

  function calcSpeechAccuracy(targetZh, transcripts) {
    const target = cleanZh(targetZh);
    if (!target) return { score: 0, heard: '' };
    let best = 0;
    let bestHeard = '';

    transcripts.forEach((raw) => {
      const heard = cleanZh(raw);
      if (!heard) return;
      if (!bestHeard) bestHeard = raw;

      const a = Array.from(target);
      const b = Array.from(heard);
      const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
      for (let i = 0; i <= a.length; i++) dp[i][0] = i;
      for (let j = 0; j <= b.length; j++) dp[0][j] = j;

      for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
          const cost = isSameChar(a[i - 1], b[j - 1]) ? 0 : 1;
          dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        }
      }

      const maxLen = Math.max(a.length, b.length);
      const pct = Math.round(((maxLen - dp[a.length][b.length]) / maxLen) * 100);
      if (pct > best) {
        best = pct;
        bestHeard = raw;
      }
    });

    return { score: Math.min(100, Math.max(0, best)), heard: bestHeard };
  }

  function checkAndGrantSpeakingBonus() {
    const milestone = Math.floor(getSpokenCount() / 5);
    if (milestone > dtState.rewardMilestones) {
      dtState.rewardMilestones = milestone;
      saveDtState();

      if (typeof state !== 'undefined' && state) {
        state.totalStars = (state.totalStars || 0) + 2;
        if (typeof saveState === 'function') saveState();
        if (typeof updateHeaderUI === 'function') updateHeaderUI();
        if (typeof touchStudyStreak === 'function') touchStudyStreak();
      }
      if (typeof playSfx === 'function') playSfx('win');
      if (typeof launchFireworks === 'function') launchFireworks();

      const toast = $id('dt-reward-toast');
      if (toast) {
        toast.textContent = dtt().rewardToast;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 3600);
      }
    }
  }

  function startSpeakShadowing(sentence) {
    const wasSame = activeRecId === sentence.id;
    stopSpeechAndAutoPlay();
    updateAutoPlayBtnUI();
    if (wasSame) {
      renderSentencesList();
      return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      speakFeedbackMap[sentence.id] = { ok: false, text: dtt().speakNoSupport };
      renderSentencesList();
      return;
    }

    try {
      const rec = new SpeechRec();
      activeRec = rec;
      activeRecId = sentence.id;
      rec.lang = 'zh-CN';
      rec.interimResults = false;
      rec.maxAlternatives = 5;
      rec.continuous = false;

      speakFeedbackMap[sentence.id] = null;
      renderSentencesList();

      let gotResult = false;
      rec.onresult = (ev) => {
        gotResult = true;
        const list = [];
        if (ev.results && ev.results[0]) {
          for (let i = 0; i < ev.results[0].length; i++) {
            list.push(ev.results[0][i].transcript);
          }
        }
        const { score, heard } = calcSpeechAccuracy(sentence.zh, list);
        if (score >= 80) {
          dtState.spoken[sentence.id] = Date.now();
          saveDtState();
          speakFeedbackMap[sentence.id] = { ok: true, text: dtt().speakPass(score) };
          if (typeof playSfx === 'function') playSfx('correct');
          checkAndGrantSpeakingBonus();
        } else {
          speakFeedbackMap[sentence.id] = { ok: false, text: dtt().speakRetry(score, heard || '...') };
          if (typeof playSfx === 'function') playSfx('wrong');
        }
        renderSentencesList();
      };

      rec.onerror = (err) => {
        activeRecId = null;
        activeRec = null;
        const code = err && err.error;
        if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture') {
          speakFeedbackMap[sentence.id] = { ok: false, text: dtt().speakNoSupport };
        } else if (!gotResult) {
          speakFeedbackMap[sentence.id] = { ok: false, text: dtt().speakNoAudio };
        }
        renderSentencesList();
      };

      rec.onend = () => {
        activeRecId = null;
        activeRec = null;
        renderSentencesList();
      };

      rec.start();
    } catch (e) {
      activeRecId = null;
      speakFeedbackMap[sentence.id] = { ok: false, text: dtt().speakNoSupport };
      renderSentencesList();
    }
  }

  // ===== LỌC CÂU NÓI =====
  function getFilteredSentences() {
    let base = [];
    if (activeTopicId === 'all') {
      base = getAllSentences();
    } else if (activeTopicId === 'fav') {
      base = getAllSentences().filter((s) => !!dtState.favs[s.id]);
    } else {
      const tp = DT_TOPICS.find((t) => t.id === activeTopicId) || DT_TOPICS[0];
      base = tp.sentences.map((s) => ({ ...s, _topicId: tp.id, _topicIcon: tp.icon, _topicTitle: tp.title }));
    }

    const q = searchQuery.trim();
    if (!q) return base;
    const nq = normSearch(q);
    return base.filter((s) =>
      s.zh.includes(q) ||
      normSearch(s.py).includes(nq) ||
      normSearch(s.vi).includes(nq) ||
      normSearch(s.en).includes(nq)
    );
  }

  // ===== CHÈN CSS =====
  function injectDailyTalkStyles() {
    const old = $id('update-1-6-dt-styles');
    if (old) old.remove();
    const style = document.createElement('style');
    style.id = 'update-1-6-dt-styles';
    style.textContent = `
      .dt-hub-bar {
        margin: -8px 0 18px;
      }
      .dt-hub-btn {
        width: 100%;
        border: 2px solid #FFD166;
        border-radius: 16px;
        padding: 12px 14px;
        background: linear-gradient(135deg, rgba(255, 111, 0, 0.92), rgba(255, 46, 147, 0.92));
        color: #FFFFFF;
        font-size: 0.92rem;
        font-weight: 900;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(255, 111, 0, 0.32);
        transition: transform 0.14s ease;
      }
      .dt-hub-btn:active { transform: scale(0.97); }

      .dt-modal { z-index: 64; }
      .dt-modal-box {
        max-width: 520px;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
      }
      .dt-version-pill {
        font-size: 0.7rem;
        font-weight: 800;
        color: #C4126B;
        background: #FFE6F2;
        padding: 2px 8px;
        border-radius: 999px;
        margin-left: 6px;
        vertical-align: middle;
      }
      .dt-sub {
        font-size: 0.86rem;
        font-weight: 700;
        color: #5A467A;
        margin: 0 0 12px;
      }

      .dt-level-card {
        width: 100%;
        border: 2.5px solid #FF2E93;
        border-radius: 20px;
        background: linear-gradient(145deg, #FFF5FB, #F3EAFF);
        padding: 16px 14px;
        text-align: left;
        cursor: pointer;
        margin-bottom: 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        box-shadow: 0 6px 18px rgba(255, 46, 147, 0.16);
      }
      .dt-level-card:active { transform: scale(0.98); }
      .dt-level-card.locked {
        border-color: #DFCEF7;
        background: #F6F2FC;
        opacity: 0.7;
        cursor: not-allowed;
        box-shadow: none;
      }
      .dt-level-left { min-width: 0; flex: 1; }
      .dt-level-badge {
        display: inline-block;
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        color: #FFFFFF;
        font-size: 0.75rem;
        font-weight: 900;
        padding: 3px 10px;
        border-radius: 999px;
        margin-bottom: 6px;
      }
      .dt-level-title {
        font-size: 1.05rem;
        font-weight: 900;
        color: #1E1038;
        margin-bottom: 4px;
      }
      .dt-level-desc {
        font-size: 0.82rem;
        font-weight: 700;
        color: #5A467A;
        line-height: 1.35;
      }
      .dt-level-go {
        background: linear-gradient(135deg, #00B4D8, #0077B6);
        color: #FFFFFF;
        font-size: 0.82rem;
        font-weight: 900;
        padding: 9px 12px;
        border-radius: 12px;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .dt-level-card.locked .dt-level-go {
        background: #DFCEF7;
        color: #6B5A8E;
      }

      .dt-top-nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
      }
      .dt-back-btn {
        border: 1.5px solid #DFCEF7;
        background: #F6F0FF;
        color: #1E1038;
        font-size: 0.8rem;
        font-weight: 800;
        padding: 6px 10px;
        border-radius: 10px;
        cursor: pointer;
      }
      .dt-toast {
        background: linear-gradient(135deg, #00C853, #00897B);
        color: #FFFFFF;
        font-size: 0.84rem;
        font-weight: 900;
        text-align: center;
        padding: 9px 12px;
        border-radius: 12px;
        margin-bottom: 8px;
      }
      .dt-search-input {
        width: 100%;
        box-sizing: border-box;
        padding: 9px 12px;
        border: 2px solid #DFCEF7;
        border-radius: 12px;
        font-size: 0.9rem;
        font-weight: 700;
        color: #1E1038;
        margin-bottom: 8px;
        outline: none;
      }
      .dt-search-input:focus { border-color: #FF2E93; }

      .dt-topic-strip {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        padding-bottom: 6px;
        margin-bottom: 8px;
        -webkit-overflow-scrolling: touch;
      }
      .dt-topic-pill {
        border: 1.5px solid #DFCEF7;
        background: #F7F2FF;
        color: #463269;
        font-size: 0.78rem;
        font-weight: 800;
        padding: 7px 11px;
        border-radius: 999px;
        white-space: nowrap;
        cursor: pointer;
        flex-shrink: 0;
      }
      .dt-topic-pill.active {
        background: linear-gradient(135deg, #FF2E93, #9B5DE5);
        border-color: transparent;
        color: #FFFFFF;
      }

      .dt-controls-row {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        margin-bottom: 10px;
      }
      .dt-ctrl-btn {
        border: 1.5px solid #DFCEF7;
        background: #F6F0FF;
        color: #1E1038;
        font-size: 0.73rem;
        font-weight: 800;
        padding: 8px 5px;
        border-radius: 11px;
        cursor: pointer;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .dt-ctrl-btn.primary {
        border: none;
        background: linear-gradient(135deg, #00B4D8, #0077B6);
        color: #FFFFFF;
      }
      .dt-ctrl-btn.stop-mode {
        border: none;
        background: linear-gradient(135deg, #FF1744, #FF6D00);
        color: #FFFFFF;
      }
      .dt-ctrl-btn.online-on {
        background: #EDE0FF;
        border-color: #9B5DE5;
        color: #6B21A8;
      }

      .dt-list {
        overflow-y: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 9px;
        padding-right: 2px;
      }
      .dt-card {
        background: #FAF7FF;
        border: 1.5px solid #E3D2FA;
        border-radius: 16px;
        padding: 11px 12px;
        transition: border-color 0.2s ease, background 0.2s ease;
      }
      .dt-card.playing {
        border: 2.5px solid #00B4D8;
        background: #EEF9FF;
        box-shadow: 0 4px 14px rgba(0, 180, 216, 0.2);
      }
      .dt-card.mastered {
        border-color: #00C853;
        background: #F2FFF7;
      }
      .dt-card-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 8px;
      }
      .dt-zh {
        font-size: 1.32rem;
        font-weight: 900;
        color: #1E1038;
        line-height: 1.25;
        cursor: pointer;
      }
      .dt-py {
        font-size: 0.86rem;
        font-weight: 800;
        color: #C4126B;
        margin-top: 2px;
      }
      .dt-meaning {
        font-size: 0.9rem;
        font-weight: 800;
        color: #463269;
        margin-top: 4px;
      }
      .dt-blurred {
        filter: blur(5px);
        user-select: none;
        cursor: pointer;
      }
      .dt-fav-btn {
        border: none;
        background: transparent;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 2px 4px;
        flex-shrink: 0;
      }
      .dt-card-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin-top: 9px;
      }
      .dt-act-btn {
        border: none;
        border-radius: 10px;
        padding: 7px 10px;
        font-size: 0.8rem;
        font-weight: 800;
        cursor: pointer;
      }
      .dt-act-listen { background: #E4F7FF; color: #0077B6; }
      .dt-act-slow { background: #FFF2DC; color: #B45309; }
      .dt-act-speak { background: #FFE6F2; color: #C4126B; }
      .dt-act-speak.listening {
        background: #FF1744;
        color: #FFFFFF;
      }
      .dt-ok-tag {
        margin-left: auto;
        font-size: 0.74rem;
        font-weight: 900;
        color: #008A45;
        background: #DFF8EA;
        padding: 3px 8px;
        border-radius: 999px;
      }
      .dt-fb-line {
        margin-top: 7px;
        font-size: 0.8rem;
        font-weight: 800;
        line-height: 1.35;
      }
      .dt-fb-line.ok { color: #008A45; }
      .dt-fb-line.err { color: #C4126B; }
      .dt-empty {
        text-align: center;
        color: #6B5A8E;
        font-weight: 700;
        padding: 22px 12px;
      }
    `;
    document.head.appendChild(style);
  }

  // ===== NÚT NGOÀI MÀN HÌNH CHÍNH =====
  function ensureDailyTalkHubBtn() {
    if ($id('dt-hub-bar')) return true;
    const islandList = $id('island-list');
    if (!islandList || !islandList.parentNode) return false;

    const bar = document.createElement('div');
    bar.id = 'dt-hub-bar';
    bar.className = 'dt-hub-bar';
    bar.innerHTML = `<button id="btn-open-daily-talk" class="dt-hub-btn" type="button"></button>`;

    islandList.parentNode.insertBefore(bar, islandList);
    $id('btn-open-daily-talk').addEventListener('click', openDailyTalkModal);
    updateDailyTalkHubBtn();
    return true;
  }

  function updateDailyTalkHubBtn() {
    const btn = $id('btn-open-daily-talk');
    if (!btn) return;
    btn.textContent = dtt().hubBtn(getSpokenCount(), getTotalSentenceCount());
  }

  // ===== MODAL GIAO TIẾP HẰNG NGÀY =====
  function ensureDailyTalkModal() {
    if ($id('modal-daily-talk')) return;
    const modal = document.createElement('div');
    modal.id = 'modal-daily-talk';
    modal.className = 'modal dt-modal hidden';
    modal.innerHTML = `
      <div class="modal-content dt-modal-box">
        <div class="modal-header">
          <h2 id="dt-modal-title"></h2>
          <button id="btn-close-dt" class="close-btn" type="button">✕</button>
        </div>
        <div id="dt-screen-root" style="display:flex;flex-direction:column;flex:1;min-height:0;"></div>
      </div>
    `;
    document.body.appendChild(modal);

    $id('btn-close-dt').addEventListener('click', () => {
      stopSpeechAndAutoPlay();
      $id('modal-daily-talk').classList.add('hidden');
    });
  }

  function openDailyTalkModal() {
    ensureDailyTalkModal();
    refreshVoices();
    currentScreen = 'levels';
    $id('modal-daily-talk').classList.remove('hidden');
    renderDailyTalkScreen();
  }

  function renderDailyTalkScreen() {
    const root = $id('dt-screen-root');
    if (!root) return;

    if (currentScreen === 'levels') {
      stopSpeechAndAutoPlay();
      $id('dt-modal-title').innerHTML = `${dtt().levelModalTitle}<span class="dt-version-pill">v1.6.1</span>`;
      const total = getTotalSentenceCount();
      const done = getSpokenCount();

      root.innerHTML = `
        <p class="dt-sub">${dtt().levelModalSub}</p>

        <button id="btn-dt-enter-hsk1" class="dt-level-card" type="button">
          <div class="dt-level-left">
            <span class="dt-level-badge">HSK 1</span>
            <div class="dt-level-title">${dtt().hsk1Title}</div>
            <div class="dt-level-desc">${dtt().hsk1Desc(DT_TOPICS.length, total, done)}</div>
          </div>
          <span class="dt-level-go">${dtt().hsk1OpenBtn}</span>
        </button>

        <div class="dt-level-card locked">
          <div class="dt-level-left">
            <span class="dt-level-badge" style="background:#9C8CB8;">HSK 2</span>
            <div class="dt-level-title">${dtt().hsk2Title}</div>
            <div class="dt-level-desc">${dtt().hsk2Desc}</div>
          </div>
          <span class="dt-level-go">${dtt().hsk2Badge}</span>
        </div>
      `;

      $id('btn-dt-enter-hsk1').addEventListener('click', () => {
        currentScreen = 'hsk1';
        renderDailyTalkScreen();
      });
      return;
    }

    // Màn hình HSK 1
    $id('dt-modal-title').innerHTML = `${dtt().hsk1Header}<span class="dt-version-pill">v1.6.1</span>`;
    root.innerHTML = `
      <div class="dt-top-nav">
        <button id="dt-btn-back-levels" class="dt-back-btn" type="button">${dtt().backLevels}</button>
        <button id="dt-btn-toggle-meaning" class="dt-back-btn" type="button"></button>
      </div>
      <div id="dt-reward-toast" class="dt-toast hidden"></div>
      <input id="dt-search" class="dt-search-input" type="search" autocomplete="off" />
      <div id="dt-topic-strip" class="dt-topic-strip"></div>
      <div class="dt-controls-row">
        <button id="dt-btn-autoplay" class="dt-ctrl-btn primary" type="button"></button>
        <button id="dt-btn-bilingual" class="dt-ctrl-btn" type="button"></button>
        <button id="dt-btn-voice" class="dt-ctrl-btn" type="button"></button>
      </div>
      <div id="dt-list" class="dt-list"></div>
    `;

    $id('dt-btn-back-levels').addEventListener('click', () => {
      stopSpeechAndAutoPlay();
      currentScreen = 'levels';
      renderDailyTalkScreen();
    });

    const toggleMeaningBtn = $id('dt-btn-toggle-meaning');
    toggleMeaningBtn.textContent = hideMeaning ? dtt().toggleShowMeaning : dtt().toggleHideMeaning;
    toggleMeaningBtn.addEventListener('click', () => {
      hideMeaning = !hideMeaning;
      toggleMeaningBtn.textContent = hideMeaning ? dtt().toggleShowMeaning : dtt().toggleHideMeaning;
      renderSentencesList();
    });

    const searchInput = $id('dt-search');
    searchInput.placeholder = dtt().searchPh;
    searchInput.value = searchQuery;
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderSentencesList();
    });

    const autoBtn = $id('dt-btn-autoplay');
    autoBtn.addEventListener('click', () => {
      if (autoPlayActive) {
        stopSpeechAndAutoPlay();
        highlightPlayingCard(null, false);
        updateAutoPlayBtnUI();
      } else {
        startAutoPlayCurrentList();
      }
    });
    updateAutoPlayBtnUI();

    const biBtn = $id('dt-btn-bilingual');
    biBtn.textContent = bilingualAutoAudio ? dtt().bilingualAudioOn : dtt().bilingualAudioOff;
    biBtn.addEventListener('click', () => {
      bilingualAutoAudio = !bilingualAutoAudio;
      biBtn.textContent = bilingualAutoAudio ? dtt().bilingualAudioOn : dtt().bilingualAudioOff;
    });

    const voiceBtn = $id('dt-btn-voice');
    const syncVoiceBtn = () => {
      const isOnline = dtState.zhVoiceMode === 'online';
      voiceBtn.textContent = isOnline ? dtt().voiceOnline : dtt().voiceAuto;
      voiceBtn.classList.toggle('online-on', isOnline);
    };
    syncVoiceBtn();
    voiceBtn.addEventListener('click', () => {
      dtState.zhVoiceMode = dtState.zhVoiceMode === 'online' ? 'auto' : 'online';
      saveDtState();
      syncVoiceBtn();
    });

    renderTopicStrip();
    renderSentencesList();
  }

  function renderTopicStrip() {
    const strip = $id('dt-topic-strip');
    if (!strip) return;
    strip.innerHTML = '';

    const lang = getLang();
    const tabs = [
      ...DT_TOPICS.map((tp) => ({
        id: tp.id,
        label: `${tp.icon} ${tp.title[lang] || tp.title.vi} (${tp.sentences.length})`
      })),
      { id: 'all', label: `📚 ${dtt().tabAll(getTotalSentenceCount())}` },
      { id: 'fav', label: dtt().tabFav(getFavCount()) }
    ];

    tabs.forEach((tab) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dt-topic-pill' + (activeTopicId === tab.id ? ' active' : '');
      btn.textContent = tab.label;
      btn.addEventListener('click', () => {
        stopSpeechAndAutoPlay();
        activeTopicId = tab.id;
        updateAutoPlayBtnUI();
        renderTopicStrip();
        renderSentencesList();
      });
      strip.appendChild(btn);
    });
  }

  function renderSentencesList() {
    const listEl = $id('dt-list');
    if (!listEl) return;

    const items = getFilteredSentences();
    listEl.innerHTML = '';

    if (!items.length) {
      listEl.innerHTML = `<div class="dt-empty">${dtt().emptyList}</div>`;
      return;
    }

    const lang = getLang();

    items.forEach((s) => {
      const isMastered = !!dtState.spoken[s.id];
      const isFav = !!dtState.favs[s.id];
      const isListening = activeRecId === s.id;
      const fb = speakFeedbackMap[s.id];

      const card = document.createElement('div');
      card.className = 'dt-card';
      card.dataset.sid = s.id;
      if (isMastered) card.classList.add('mastered');
      if (autoPlaySentenceId === s.id) card.classList.add('playing');

      const meaningText = lang === 'en' ? s.en : s.vi;

      card.innerHTML = `
        <div class="dt-card-top">
          <div style="min-width:0;flex:1;">
            <div class="dt-zh">${esc(s.zh)}</div>
            <div class="dt-py${hideMeaning ? ' dt-blurred' : ''}">${esc(s.py)}</div>
            <div class="dt-meaning${hideMeaning ? ' dt-blurred' : ''}">${esc(meaningText)}</div>
          </div>
          <button class="dt-fav-btn" type="button" aria-label="Favorite">${isFav ? '⭐' : '☆'}</button>
        </div>

        <div class="dt-card-actions">
          <button class="dt-act-btn dt-act-listen" type="button">${dtt().btnNormal}</button>
          <button class="dt-act-btn dt-act-slow" type="button">${dtt().btnSlow}</button>
          <button class="dt-act-btn dt-act-speak${isListening ? ' listening' : ''}" type="button">${isListening ? dtt().btnSpeaking : dtt().btnSpeak}</button>
          ${isMastered ? `<span class="dt-ok-tag">${dtt().spokenOkBadge}</span>` : ''}
        </div>
        ${fb ? `<div class="dt-fb-line ${fb.ok ? 'ok' : 'err'}">${esc(fb.text)}</div>` : ''}
      `;

      card.querySelector('.dt-zh').addEventListener('click', () => playSentenceOnce(s, false));
      card.querySelector('.dt-act-listen').addEventListener('click', () => playSentenceOnce(s, false));
      card.querySelector('.dt-act-slow').addEventListener('click', () => playSentenceOnce(s, true));
      card.querySelector('.dt-act-speak').addEventListener('click', () => startSpeakShadowing(s));

      if (hideMeaning) {
        card.querySelectorAll('.dt-blurred').forEach((el) => {
          el.addEventListener('click', () => el.classList.toggle('dt-blurred'));
        });
      }

      card.querySelector('.dt-fav-btn').addEventListener('click', () => {
        if (dtState.favs[s.id]) delete dtState.favs[s.id];
        else dtState.favs[s.id] = Date.now();
        saveDtState();
        renderTopicStrip();
        renderSentencesList();
      });

      listEl.appendChild(card);
    });
  }

  // ===== KHỞI TẠO =====
  function initDailyTalkAddon() {
    injectDailyTalkStyles();

    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (ensureDailyTalkHubBtn() || tries > 50) {
        clearInterval(timer);
      }
    }, 180);

    const langBtn = $id('btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setTimeout(() => {
          updateDailyTalkHubBtn();
          if ($id('modal-daily-talk') && !$id('modal-daily-talk').classList.contains('hidden')) {
            renderDailyTalkScreen();
          }
        }, 30);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDailyTalkAddon);
  } else {
    initDailyTalkAddon();
  }
})();
