// ===== REAL-LIFE TOPICS PACK 2 - v3.2 (10 COHESIVE DIALOGUES: SHOPPING & MARKETS - 114 TURNS) =====
(function () {
  window.LIFE_TOPICS_BANK = window.LIFE_TOPICS_BANK || [];

  // Format: [id, cat, icon, viTitle, enTitle, { A: [viRole, enRole], B: [viRole, enRole] }, [[side, zh, py, vi, en], ...]]
  const PACK2 = [
    [
      'market', 'shop', '🥬', 'Khi Đi Chợ', 'At the Wet Market',
      { A: ['👤 Khách', '👤 Shopper'], B: ['👩‍🌾 Người bán', '👩‍🌾 Vendor'] },
      [
        ['B', '来来看看，今天早上刚摘的新鲜蔬菜和水果！', 'Lái lái kànkan, jīntiān zǎoshang gāng zhāi de xīnxiān shūcài hé shuǐguǒ!', 'Vào xem đi bạn ơi, rau củ trái cây tươi mới hái sáng nay đấy!', 'Come take a look, fresh veggies and fruit picked this morning!'],
        ['A', '阿姨，请问这个青菜和西红柿多少钱一斤？', 'Āyí, qǐngwèn zhège qīngcài hé xīhóngshì duōshao qián yì jīn?', 'Cô ơi, rau cải xanh và cà chua này bao nhiêu tiền nửa cân (500g)?', 'Auntie, how much per half kilo for these greens and tomatoes?'],
        ['B', '青菜四块一斤，西红柿五块五，都是本地自然熟的。', 'Qīngcài sì kuài yì jīn, xīhóngshì wǔ kuài wǔ, dōu shì běndì zìrán shú de.', 'Rau cải 4 tệ, cà chua 5 tệ rưỡi, toàn đồ địa phương chín tự nhiên.', 'Greens are 4 yuan, tomatoes 5.5, all locally grown and naturally ripened.'],
        ['A', '西红柿看着真不错！给我挑五个硬一点儿的，再拿一把青菜。', 'Xīhóngshì kàn zhe zhēn búcuò! Gěi wǒ tiāo wǔ ge yìng yìdiǎnr de, zài ná yì bǎ qīngcài.', 'Cà chua nhìn ngon quá! Chọn giúp cháu 5 quả hơi cứng tay và 1 bó rau cải.', 'The tomatoes look great! Pick five firm ones and a bunch of greens for me.'],
        ['B', '好嘞！旁边这筐富士苹果特别脆甜，要不要顺便买点儿？', 'Hǎo lei! Pángbiān zhè kuāng Fùshì píngguǒ tèbié cuìtián, yào bu yào shùnbiàn mǎi diǎnr?', 'Có ngay! Rổ táo Fuji bên cạnh giòn ngọt lắm, cháu có mua thêm ít không?', 'Got it! These Fuji apples next to it are super crisp and sweet, want some?'],
        ['A', '苹果怎么卖？我可以先尝一小块吗？', 'Píngguǒ zěnme mài? Wǒ kěyǐ xiān cháng yì xiǎo kuài ma?', 'Táo bán thế nào ạ? Cháu ăn thử một miếng nhỏ trước được không?', 'How much are the apples? May I taste a small piece first?'],
        ['B', '八块一斤，你尝尝看，不甜不要钱！', 'Bā kuài yì jīn, nǐ chángchang kàn, bù tián búyào qián!', '8 tệ nửa cân, cháu nếm thử đi, không ngọt không lấy tiền!', '8 yuan per half kilo, try it—free if it’s not sweet!'],
        ['A', '哇，确实很脆很甜！给我称两斤苹果，能便宜一点儿吗？', 'Wa, quèshí hěn cuì hěn tián! Gěi wǒ chēng liǎng jīn píngguǒ, néng piányi yìdiǎnr ma?', 'Chà, giòn và ngọt thật! Cân cho cháu 2 cân (1kg) táo, bớt chút được không cô?', 'Wow, really crisp and sweet! Weigh one kilo for me, can you give a small discount?'],
        ['B', '看你常来买，苹果算你七块五一斤吧，一共三十一块五。', 'Kàn nǐ cháng lái mǎi, píngguǒ suàn nǐ qī kuài wǔ yì jīn ba, yígòng sānshíyī kuài wǔ.', 'Thấy cháu hay tới mua, táo tính 7 tệ rưỡi thôi, tổng cộng 31 tệ rưỡi.', 'Since you shop here often, 7.5 for the apples—31.5 yuan total.'],
        ['A', '抹个零，算三十一块行吗？再送我两根小葱吧！', 'Mǒ ge líng, suàn sānshíyī kuài xíng ma? Zài sòng wǒ liǎng gēn xiǎocōng ba!', 'Làm tròn 31 tệ nhé cô? Tặng thêm cháu hai nhánh hành lá với!', 'Round it down to 31 yuan? And throw in two green onions please!'],
        ['B', '行行行，小葱和香菜都送你一点儿！微信还是支付宝？', 'Xíng xíng xíng, xiǎocōng hé xiāngcài dōu sòng nǐ yìdiǎnr! Wēixìn háishi Zhīfùbǎo?', 'Được rồi, tặng thêm cháu ít hành lá với rau mùi luôn! WeChat hay Alipay?', 'Alright, alright, free green onions and cilantro too! WeChat or Alipay?'],
        ['A', '微信扫好了，三十一元您查收一下！谢谢阿姨！', 'Wēixìn sǎo hǎo le, sānshíyī yuán nín cháshōu yíxià! Xièxie āyí!', 'Cháu quét WeChat rồi, cô kiểm tra 31 tệ nhé! Cảm ơn cô ạ!', 'Paid 31 yuan via WeChat, please check! Thank you auntie!']
      ]
    ],
    [
      'supermarket', 'shop', '🛒', 'Đi Siêu Thị', 'At the Supermarket',
      { A: ['👤 Khách', '👤 Shopper'], B: ['🧑‍💼 Nhân viên', '🧑‍💼 Staff'] },
      [
        ['A', '你好，不好意思打扰一下，请问洗衣液和洗手液在哪个货架？', 'Nǐ hǎo, bù hǎoyìsi dǎrǎo yíxià, qǐngwèn xǐyīyè hé xǐshǒuyè zài nǎge huòjià?', 'Chào bạn, xin lỗi làm phiền chút, nước giặt và nước rửa tay ở kệ nào vậy?', 'Hi, excuse me, which aisle are laundry detergent and hand soap in?'],
        ['B', '顺着这条通道一直走到底，右拐第五排就是日化用品区。', 'Shùnzhe zhè tiáo tōngdào yìzhí zǒu dàodǐ, yòu guǎi dì-wǔ pái jiù shì rìhuà yòngpǐn qū.', 'Đi thẳng hết lối này rồi rẽ phải, dãy thứ 5 là khu hóa mỹ phẩm gia dụng.', 'Walk straight down this aisle to the end, turn right—row 5 is household goods.'],
        ['A', '找到了！请问这款洗衣液上面的标签写着“买一送一”，是真的吗？', 'Zhǎodào le! Qǐngwèn zhè kuǎn xǐyīyè shàngmiàn de biāoqiān xiě zhe mǎi yī sòng yī, shì zhēn de ma?', 'Thấy rồi! Cho hỏi nhãn nước giặt này ghi "mua 1 tặng 1" có đúng không?', 'Found it! This detergent tag says "buy one get one free," is that active?'],
        ['B', '是的，本周特价促销，不过需要拿两瓶一起去结账才会减价。', 'Shì de, běnzhōu tèjià cùxiāo, búguò xūyào ná liǎng píng yìqǐ qù jiézhàng cái huì jiǎnjià.', 'Đúng rồi ạ, khuyến mãi tuần này, nhưng bạn phải lấy 2 chai ra quầy mới tự trừ tiền.', 'Yes, weekly promo, just bring two bottles to checkout for the discount to apply.'],
        ['A', '真划算！另外顺便问一下，这个牛奶的生产日期在瓶子哪里？', 'Zhēn huásuàn! Lìngwài shùnbiàn wèn yíxià, zhège niúnǎi de shēngchǎn rìqī zài píngzi nǎlǐ?', 'Hời quá! Tiện cho hỏi ngày sản xuất của chai sữa này in ở chỗ nào vậy?', 'Great deal! Also, where is the production date printed on this milk bottle?'],
        ['B', '印在瓶盖上面，这批是昨天刚到的，保质期还有七天。', 'Yìn zài pínggài shàngmiàn, zhè pī shì zuótiān gāng dào de, bǎozhìqī hái yǒu qī tiān.', 'In trên nắp chai ạ, lô này mới về hôm qua, hạn sử dụng còn 7 ngày nữa.', 'Printed on the cap—this batch arrived yesterday and has 7 days left.'],
        ['A', '太好了，那我拿两瓶。请问自助结账机在那边吗？', 'Tài hǎo le, nà wǒ ná liǎng píng. Qǐngwèn zìzhù jiézhàngjī zài nàbiān ma?', 'Tốt quá, tôi lấy 2 chai. Cho hỏi quầy tự thanh toán ở phía bên kia à?', 'Great, I’ll take two. Is self-checkout over there?'],
        ['B', '对，那边人少不用排队；如果您买的东西多，也可以走人工通道。', 'Duì, nàbiān rén shǎo búyòng páiduì; rúguǒ nín mǎi de dōngxi duō, yě kěyǐ zǒu réngōng tōngdào.', 'Đúng rồi, bên đó ít người không cần xếp hàng; mua nhiều thì đi quầy thu ngân cũng được.', 'Yes, shorter wait there; if you have lots of items, you can use the staffed lane too.'],
        ['A', '我还是走人工结账吧。你好，请问需要会员卡积分吗？', 'Wǒ háishi zǒu réngōng jiézhàng ba. Nǐ hǎo, qǐngwèn xūyào huìyuánkǎ jīfēn ma?', 'Thôi tôi đi quầy thu ngân. Chào bạn, có tích điểm thẻ thành viên không?', 'I’ll use the staffed lane. Hi, can I earn member points?'],
        ['B', '可以的，报一下手机号就行。另外需要买一个环保购物袋吗？', 'Kěyǐ de, bào yíxià shǒujīhào jiù xíng. Lìngwài xūyào mǎi yí ge huánbǎo gòuwùdài ma?', 'Được ạ, đọc số điện thoại là xong. Bạn có cần mua thêm túi đựng đồ không?', 'Sure, just give me your phone number. Do you need a shopping bag?'],
        ['A', '要一个大号袋子，结完账麻烦把小票给我，谢谢！', 'Yào yí ge dàhào dàizi, jié wán zhàng máfan bǎ xiǎopiào gěi wǒ, xièxie!', 'Cho tôi một túi cỡ lớn, thanh toán xong cho xin hóa đơn giấy nhé, cảm ơn!', 'One large bag please, and could I have the paper receipt after paying? Thanks!']
      ]
    ],
    [
      'convstore', 'shop', '🏪', 'Cửa Hàng Tiện Lợi', 'At a Convenience Store',
      { A: ['👤 Khách', '👤 Customer'], B: ['🧑‍🍳 Thu ngân', '🧑‍🍳 Clerk'] },
      [
        ['B', '欢迎光临！请问需要点什么？', 'Huānyíng guānglín! Qǐngwèn xūyào diǎn shénme?', 'Hoan nghênh quý khách! Bạn cần mua gì ạ?', 'Welcome! What can I get for you?'],
        ['A', '你好，我要这一盒咖喱鸡肉便当，麻烦帮我加热一下。', 'Nǐ hǎo, wǒ yào zhè yì hé gālí jīròu biàndāng, máfan bāng wǒ jiārè yíxià.', 'Chào bạn, tôi lấy hộp cơm gà cà ri này, phiền hâm nóng giúp tôi nhé.', 'Hi, I’ll take this chicken curry bento box, could you heat it up for me?'],
        ['B', '好的，微波炉加热两分钟。还要一双筷子还是勺子？', 'Hǎo de, wēibōlú jiārè liǎng fēnzhōng. Hái yào yì shuāng kuàizi háishi sháozi?', 'Vâng ạ, quay lò vi sóng 2 phút. Bạn lấy đũa hay thìa ạ?', 'Sure, two minutes in the microwave. Chopsticks or a spoon?'],
        ['A', '要一个勺子就行。对了，柜台那边的关东煮还有萝卜和鱼丸吗？', 'Yào yí ge sháozi jiù xíng. Duìle, guìtái nàbiān de guāndōngzhǔ hái yǒu luóbo hé yúwán ma?', 'Lấy thìa là được. À, nồi lẩu xiên oden bên quầy còn củ cải và cá viên không?', 'Just a spoon. By the way, do you still have radish and fish balls in the oden?'],
        ['B', '都还有！萝卜刚煮透特别入味，要不要多盛点儿热汤？', 'Dōu hái yǒu! Luóbo gāng zhǔtòu tèbié rùwèi, yào bu yào duō shèng diǎnr rè tāng?', 'Vẫn còn hết ạ! Củ cải mới hầm mềm thấm vị lắm, bạn lấy nhiều nước dùng nóng nhé?', 'Yes! The radish is tender and flavorful, want extra hot broth?'],
        ['A', '太好了，我要两串萝卜、两串鱼丸，多加点儿汤！', 'Tài hǎo le, wǒ yào liǎng chuàn luóbo, liǎng chuàn yúwán, duō jiā diǎnr tāng!', 'Tuyệt quá, cho tôi 2 xiên củ cải, 2 xiên cá viên, chan nhiều nước dùng nhé!', 'Awesome, two radish and two fish ball skewers, with plenty of broth!'],
        ['B', '没问题。我看您拿了一瓶乌龙茶，今天第二瓶半价哦，要不要再拿一瓶？', 'Méi wèntí. Wǒ kàn nín ná le yì píng wūlóngchá, jīntiān dì-èr píng bànjià o, yào bu yào zài ná yì píng?', 'Được ạ. Tôi thấy bạn cầm 1 chai trà ô long, hôm nay chai thứ 2 giảm nửa giá, lấy thêm không?', 'No problem. I see you grabbed an oolong tea—second bottle is half off today, want another?'],
        ['A', '真的吗？那我再去冰柜拿一瓶常温的，放明天喝！', 'Zhēn de ma? Nà wǒ zài qù bīngguì ná yì píng chángwēn de, fàng míngtiān hē!', 'Thật à? Thế tôi ra tủ lấy thêm 1 chai không lạnh để mai uống!', 'Really? I’ll grab a room-temperature one for tomorrow then!'],
        ['B', '您的便当热好了，小心盒子底部有点儿烫手。', 'Nín de biàndāng rè hǎo le, xiǎoxīn hézi dǐbù yǒudiǎnr tàngshǒu.', 'Cơm hộp của bạn nóng rồi đây, cẩn thận đáy hộp hơi nóng tay nhé.', 'Your bento is heated, careful as the bottom is a bit hot.'],
        ['A', '谢谢提醒！一共多少钱？我有自带帆布包，不用塑料袋。', 'Xièxie tíxǐng! Yígòng duōshao qián? Wǒ yǒu zìdài fānbùbāo, búyòng sùliàodài.', 'Cảm ơn đã nhắc! Tổng bao nhiêu? Tôi có mang túi vải rồi, không cần túi nilon.', 'Thanks for the heads-up! How much total? I brought my tote bag, no plastic bag needed.'],
        ['B', '一共三十六块五，环保意识真棒！请扫这边付款码。', 'Yígòng sānshíliù kuài wǔ, huánbǎo yìshí zhēn bàng! Qǐng sǎo zhèbiān fùkuǎnmǎ.', 'Tổng 36 tệ rưỡi, ý thức bảo vệ môi trường tuyệt quá! Quét mã bên này ạ.', '36.5 yuan total, love the eco-friendly habit! Please scan the code here.']
      ]
    ],
    [
      'bookstore', 'shop', '📚', 'Khi Đi Hiệu Sách', 'At the Bookstore',
      { A: ['👤 Độc giả', '👤 Reader'], B: ['🧑‍💼 Nhân viên', '🧑‍💼 Bookseller'] },
      [
        ['A', '你好，请问外语和中文学习类的书籍在几楼？', 'Nǐ hǎo, qǐngwèn wàiyǔ hé Zhōngwén xuéxí lèi de shūjí zài jǐ lóu?', 'Chào bạn, cho hỏi sách ngoại ngữ và sách học tiếng Trung ở tầng mấy ạ?', 'Hi, which floor are the foreign language and Chinese study books on?'],
        ['B', '在二楼左边，上扶梯后往里走就能看到指示牌。', 'Zài èr lóu zuǒbiān, shàng fútī hòu wǎng lǐ zǒu jiù néng kàndào zhǐshìpái.', 'Ở bên trái tầng 2 ạ, đi thang cuốn lên rồi rẽ vào trong là thấy biển chỉ dẫn.', 'Left side of the second floor—go up the escalator and you’ll see the sign.'],
        ['A', '谢谢！我在架子上找了一圈，请问你们有HSK二级的练习册吗？', 'Xièxie! Wǒ zài jiàzi shàng zhǎo le yì quān, qǐngwèn nǐmen yǒu HSK èr jí de liànxícè ma?', 'Cảm ơn! Tôi tìm một vòng trên kệ rồi, bên mình có sách bài tập HSK 2 không?', 'Thanks! I looked around the shelves—do you have the HSK 2 workbook?'],
        ['B', '稍等，我在电脑系统里帮您查一下库存……', 'Shāoděng, wǒ zài diànnǎo xìtǒng lǐ bāng nín chá yíxià kùcún……', 'Đợi chút, tôi tra tồn kho trên máy tính giúp bạn nhé...', 'One moment, let me check inventory in our computer system...'],
        ['B', '查到了！仓库里还剩最后两本，我马上让人帮您拿下来。', 'Chádào le! Cāngkù lǐ hái shèng zuìhòu liǎng běn, wǒ mǎshàng ràng rén bāng nín ná xiàlái.', 'Thấy rồi ạ! Trong kho còn đúng 2 cuốn cuối, tôi gọi người lấy xuống ngay.', 'Found it! Two copies left in the stockroom, I’ll have someone bring them out.'],
        ['A', '太幸运了！另外你能推荐一本适合初学者的中文短篇故事书吗？', 'Tài xìngyùn le! Lìngwài nǐ néng tuījiàn yì běn shìhé chūxuézhě de Zhōngwén duǎnpiān gùshishū ma?', 'May quá! Ngoài ra bạn giới thiệu giúp tôi 1 cuốn truyện ngắn tiếng Trung cho người mới học nhé?', 'So lucky! Also, could you recommend a Chinese short story book for beginners?'],
        ['B', '这本带拼音和双语注释的分级读物卖得最好，内容很有趣。', 'Zhè běn dài pīnyīn hé shuāngyǔ zhùshì de fēnjí dúwù mài de zuì hǎo, nèiróng hěn yǒuqù.', 'Cuốn sách đọc phân cấp có kèm Pinyin và chú thích song ngữ này bán chạy nhất, nội dung hay lắm.', 'This graded reader with Pinyin and bilingual notes sells best and is fun to read.'],
        ['A', '我可以先去旁边阅读区坐下来翻看一下吗？', 'Wǒ kěyǐ xiān qù pángbiān yuèdúqū zuò xiàlái fānkàn yíxià ma?', 'Tôi ra khu đọc sách bên cạnh ngồi xem qua một lúc trước được không?', 'May I sit in the reading area nearby and flip through it first?'],
        ['B', '当然可以，这本样书没有塑封，您可以随便翻阅。', 'Dāngrán kěyǐ, zhè běn yàngshū méiyǒu sùfēng, nín kěyǐ suíbiàn fānyuè.', 'Tất nhiên rồi ạ, cuốn mẫu này không bọc màng co, bạn cứ xem thoải mái.', 'Of course, this sample copy isn’t shrink-wrapped, feel free to browse it.'],
        ['A', '看了两页觉得非常实用！这两本书我都要买，麻烦结账。', 'Kàn le liǎng yè juéde fēicháng shíyòng! Zhè liǎng běn shū wǒ dōu yào mǎi, máfan jiézhàng.', 'Đọc thử 2 trang thấy rất thực tế! Tôi mua cả hai cuốn này, tính tiền giúp tôi nhé.', 'Read two pages and it’s super useful! I’ll buy both books, checkout please.'],
        ['B', '一共九十二元，今天买满八十元还送一枚精美书签，请收好！', 'Yígòng jiǔshí’èr yuán, jīntiān mǎi mǎn bāshí yuán hái sòng yì méi jīngměi shūqiān, qǐng shōuhǎo!', 'Tổng cộng 92 tệ, hôm nay hóa đơn trên 80 tệ tặng thêm chiếc kẹp sách xinh lắm, bạn giữ nhé!', '92 yuan total, and spending over 80 today comes with a nice bookmark—here you go!']
      ]
    ],
    [
      'clothes', 'shop', '👗', 'Mua Quần Áo', 'Buying Clothes',
      { A: ['👤 Khách', '👤 Shopper'], B: ['🧑‍💼 Nhân viên', '🧑‍💼 Salesperson'] },
      [
        ['B', '你好，欢迎随便看看！今天想找什么款式的衣服？', 'Nǐ hǎo, huānyíng suíbiàn kànkan! Jīntiān xiǎng zhǎo shénme kuǎnshì de yīfu?', 'Chào bạn, cứ xem thoải mái nhé! Hôm nay bạn tìm kiểu áo quần nào?', 'Hi, welcome to browse! What style of clothing are you looking for today?'],
        ['A', '天气转凉了，我想买一件平时上班和出门都能穿的薄外套。', 'Tiānqì zhuǎn liáng le, wǒ xiǎng mǎi yí jiàn píngshí shàngbān hé chūmén dōu néng chuān de báo wàitào.', 'Trời trở mát rồi, tôi muốn mua chiếc áo khoác mỏng mặc đi làm hay đi chơi đều hợp.', 'It’s getting cool, so I want a light jacket for both work and casual outings.'],
        ['B', '这件米白色的风衣外套是今年秋季新款，非常百搭显气质！', 'Zhè jiàn mǐbáisè de fēngyī wàitào shì jīnnián qiūjì xīnkuǎn, fēicháng bǎidā xiǎn qìzhì!', 'Áo khoác màu kem này là mẫu mới mùa thu năm nay, dễ phối đồ và tôn dáng lắm!', 'This beige jacket is our new autumn arrival—super versatile and stylish!'],
        ['A', '摸起来面料挺舒服的！我可以试穿一下M码吗？', 'Mō qǐlái miànliào tǐng shūfu de! Wǒ kěyǐ shìchuān yíxià M mǎ ma?', 'Sờ chất vải thấy khá mềm mịn! Tôi mặc thử size M chút được không?', 'The fabric feels really nice! May I try on a size M?'],
        ['B', '当然可以，试衣间在镜子后面右转。', 'Dāngrán kěyǐ, shìyījiān zài jìngzi hòumiàn yòu zhuǎn.', 'Được chứ ạ, phòng thử đồ rẽ phải ngay sau tấm gương kia.', 'Of course, the fitting room is right behind that mirror to the right.'],
        ['A', '我穿出来看了下，长度合适，但肩膀稍微有点儿紧。', 'Wǒ chuān chūlái kàn le xià, chángdù héshì, dàn jiānbǎng shāowēi yǒudiǎnr jǐn.', 'Tôi mặc thử ra ngắm thấy độ dài vừa vặn, nhưng phần vai hơi chật một chút.', 'I tried it on—the length is good, but the shoulders feel a bit tight.'],
        ['B', '里面以后还要穿毛衣的话，建议拿L码。我去给您拿一件试一下！', 'Lǐmiàn yǐhòu hái yào chuān máoyī de huà, jiànyì ná L mǎ. Wǒ qù gěi nín ná yí jiàn shì yíxià!', 'Nếu sau này mặc thêm áo len bên trong thì nên lấy size L. Để tôi lấy cho bạn thử!', 'If you layer a sweater under it later, size L is better. Let me grab one for you!'],
        ['A', '这件L码宽松舒服多了！请问这款还有深蓝色或者黑色的吗？', 'Zhè jiàn L mǎ kuānsōng shūfu duō le! Qǐngwèn zhè kuǎn hái yǒu shēnlánsè huòzhě hēisè de ma?', 'Chiếc size L này rộng rãi dễ chịu hơn hẳn! Mẫu này còn màu xanh đậm hoặc đen không?', 'This size L is way more comfortable! Do you have it in navy blue or black?'],
        ['B', '有深蓝色的，深蓝色耐脏又显瘦，也很适合通勤穿。', 'Yǒu shēnlánsè de, shēnlánsè nàizāng yòu xiǎnshòu, yě hěn shìhé tōngqín chuān.', 'Có màu xanh đậm ạ, màu đó sạch sẽ, trông gọn người và rất hợp mặc đi làm.', 'We have navy blue—it hides dirt well, looks slimming, and is great for commuting.'],
        ['A', '那我决定买深蓝色L码！请问这件衣服能机洗吗？会不会缩水？', 'Nà wǒ juédìng mǎi shēnlánsè L mǎ! Qǐngwèn zhè jiàn yīfu néng jīxǐ ma? Huì bú huì suōshuǐ?', 'Vậy tôi chốt lấy chiếc xanh đậm size L! Áo này giặt máy được không, có bị co vải không?', 'I’ll take the navy blue in size L! Is it machine-washable, and will it shrink?'],
        ['B', '冷水轻柔机洗没问题，不会缩水。我帮您从仓库拿一件全新的吧。', 'Lěngshuǐ qīngróu jīxǐ méi wèntí, bú huì suōshuǐ. Wǒ bāng nín cóng cāngkù ná yí jiàn quánxīn de ba.', 'Giặt máy chế độ nhẹ với nước lạnh thoải mái, không co đâu. Để tôi lấy chiếc mới nguyên trong kho nhé.', 'Gentle cold machine wash is fine, no shrinking. Let me get a brand-new one from stock.'],
        ['A', '太周到了！麻烦帮我把标签留着，我去收银台买单。', 'Tài zhōudào le! Máfan bāng wǒ bǎ biāoqiān liúzhe, wǒ qù shōuyíntái mǎidān.', 'Chu đáo quá! Nhớ giữ nguyên mác giúp tôi nhé, tôi ra quầy thanh toán đây.', 'So thoughtful! Please leave the tag on, I’ll head to the register to pay.']
      ]
    ],
    [
      'shoes', 'shop', '👟', 'Mua Giày Dép', 'Buying Shoes',
      { A: ['👤 Khách', '👤 Shopper'], B: ['🧑‍💼 Nhân viên', '🧑‍💼 Shoe Staff'] },
      [
        ['A', '你好，我平时走路比较多，想买一双轻便透气的运动鞋。', 'Nǐ hǎo, wǒ píngshí zǒulù bǐjiào duō, xiǎng mǎi yì shuāng qīngbiàn tòuqì de yùndòngxié.', 'Chào bạn, bình thường tôi đi bộ nhiều nên muốn tìm đôi giày thể thao nhẹ và thoáng khí.', 'Hi, I walk a lot daily and want a lightweight, breathable pair of sneakers.'],
        ['B', '那您一定要试试这双新款慢跑鞋，鞋底特别软，走久了不累脚。', 'Nà nín yídìng yào shìshi zhè shuāng xīnkuǎn mànpǎoxié, xiédǐ tèbié ruǎn, zǒu jiǔ le bú lèi jiǎo.', 'Vậy bạn nhất định thử đôi giày chạy bộ mới này đi, đế cực êm, đi lâu không mỏi chân.', 'Then you must try these new running shoes—super soft soles, zero foot fatigue.'],
        ['A', '外观挺好看的！请问有41码的吗？我想试穿两只脚。', 'Wàiguān tǐng hǎokàn de! Qǐngwèn yǒu sìshíyī mǎ de ma? Wǒ xiǎng shìchuān liǎng zhī jiǎo.', 'Kiểu dáng nhìn đẹp đấy! Có size 41 không? Tôi muốn xỏ thử cả hai chiếc.', 'Looks nice! Do you have size 41? I’d like to try on both shoes.'],
        ['B', '有的，稍等我拿给您。您坐这边试，旁边有鞋拔子。', 'Yǒu de, shāoděng wǒ ná gěi nín. Nín zuò zhèbiān shì, pángbiān yǒu xiébázi.', 'Có ạ, đợi chút tôi lấy ngay. Bạn ngồi bên này thử, bên cạnh có đón gót giày.', 'Yes, I’ll grab them. Have a seat here, there’s a shoehorn right beside you.'],
        ['A', '我站起来走了几步，脚底确实很弹，就是脚趾前面稍微有点儿挤。', 'Wǒ zhàn qǐlái zǒu le jǐ bù, jiǎodǐ quèshí hěn tán, jiùshì jiǎozhǐ qiánmiàn shāowēi yǒudiǎnr jǐ.', 'Tôi đứng lên đi vài bước thấy đế rất êm, chỉ có mũi chân hơi kích một chút.', 'Walking a few steps, the sole is super bouncy, just slightly snug at the toes.'],
        ['B', '这款鞋型稍微偏瘦，建议穿大半码。我给您换一双41.5码试试！', 'Zhè kuǎn xiéxíng shāowēi piānshòu, jiànyì chuān dà bàn mǎ. Wǒ gěi nín huàn yì shuāng sìshíyī diǎn wǔ mǎ shìshi!', 'Form giày này hơi ôm ngang, nên tăng nửa size. Tôi đổi đôi 41.5 cho bạn thử nhé!', 'This model runs slightly narrow, so half a size up works best. Let me get 41.5!'],
        ['A', '嗯，41.5码刚刚好！既不顶脚，脚后跟也不会掉。', 'Èn, sìshíyī diǎn wǔ mǎ gānggāng hǎo! Jì bù dǐngjiǎo, jiǎohòugēn yě bú huì diào.', 'Ừm, size 41.5 vừa khít luôn! Không bị kích mũi mà gót chân cũng không bị tuột.', 'Yes, 41.5 fits perfectly! No toe pressure and the heel stays snug.'],
        ['B', '太合适了！而且鞋底防滑效果很好，下雨天穿也很安全。', 'Tài héshì le! Érqiě xiédǐ fánghuá xiàoguǒ hěn hǎo, xiàyǔtiān chuān yě hěn ānquán.', 'Chuẩn quá! Với lại đế giày chống trơn tốt lắm, đi trời mưa cũng rất an toàn.', 'Great fit! Plus the outsole has strong grip, very safe even on rainy days.'],
        ['A', '请问这双鞋现在有折扣活动吗？', 'Qǐngwèn zhè shuāng xié xiànzài yǒu zhékòu huódòng ma?', 'Cho hỏi đôi giày này hiện tại có chương trình giảm giá nào không?', 'Is there any discount or promo on these shoes right now?'],
        ['B', '原价四百九十九，现在商场周年庆打八折，折后只要三百九十九！', 'Yuánjià sìbǎi jiǔshíjiǔ, xiànzài shāngchǎng zhōuniánqìng dǎ bā zhé, zhéhòu zhǐ yào sānbǎi jiǔshíjiǔ!', 'Giá gốc 499 tệ, dịp kỷ niệm trung tâm thương mại giảm 20% còn 399 tệ thôi!', 'Originally 499, it’s 20% off for the mall anniversary, so just 399 yuan!'],
        ['A', '划算！那我就买这双，帮我把鞋盒装好吧。', 'Huásuàn! Nà wǒ jiù mǎi zhè shuāng, bāng wǒ bǎ xiéhé zhuāng hǎo ba.', 'Hời đấy! Vậy tôi chốt đôi này, đóng hộp giúp tôi nhé.', 'Good deal! I’ll take this pair, please box them up for me.']
      ]
    ],
    [
      'bargain', 'shop', '🏷️', 'Mặc Cả & Giảm Giá', 'Bargaining & Discounts',
      { A: ['👤 Khách', '👤 Buyer'], B: ['🧑‍💼 Chủ sạp', '🧑‍💼 Stall Owner'] },
      [
        ['A', '老板，这条丝巾和这个帆布背包怎么卖？', 'Lǎobǎn, zhè tiáo sījīn hé zhège fānbù bēibāo zěnme mài?', 'Ông chủ ơi, chiếc khăn lụa này với chiếc balo vải kia bán thế nào?', 'Boss, how much are this silk scarf and that canvas backpack?'],
        ['B', '你真有眼光！丝巾一百二，这个加厚帆布包两百八！', 'Nǐ zhēn yǒu yǎnguāng! Sījīn yìbǎi èr, zhège jiāhòu fānbùbāo liǎngbǎi bā!', 'Bạn tinh mắt thật đấy! Khăn lụa 120 tệ, chiếc balo vải dày này 280 tệ!', 'You’ve got a great eye! Scarf is 120, and this heavy canvas backpack is 280!'],
        ['A', '两百八也太贵了吧！我在前面那家店看到差不多的才卖一百多。', 'Liǎngbǎi bā yě tài guì le ba! Wǒ zài qiánmiàn nà jiā diàn kàndào chàbuduō de cái mài yìbǎi duō.', '280 tệ đắt quá trời! Ở tiệm đằng trước tôi thấy mẫu na ná chỉ hơn trăm tệ thôi.', '280 is way too expensive! I saw a similar one up front for just over a hundred.'],
        ['B', '一分钱一分货呀，你看我这个拉链和做工，跟便宜货完全不一样！', 'Yì fēn qián yì fēn huò ya, nǐ kàn wǒ zhège lāliàn hé zuògōng, gēn piányihuò wánquán bù yíyàng!', 'Tiền nào của nấy mà bạn, nhìn khóa kéo với đường may này đi, khác hẳn hàng rẻ tiền!', 'You get what you pay for—look at the zipper and stitching, totally different from cheap ones!'],
        ['A', '质量确实还行，我是真心想买，你给个实在价吧！', 'Zhìliàng quèshí hái xíng, wǒ shì zhēnxīn xiǎng mǎi, nǐ gěi ge shízài jià ba!', 'Chất lượng công nhận ổn, tôi thật lòng muốn mua nên bạn báo giá thật đi!', 'Quality is decent, I genuinely want to buy it, so give me an honest price!'],
        ['B', '看你这么爽快，背包给你便宜五十，两百三拿走！', 'Kàn nǐ zhème shuǎngkuài, bēibāo gěi nǐ piányi wǔshí, liǎngbǎi sān názǒu!', 'Thấy bạn xởi lởi thế, balo tôi bớt 50 tệ, 230 tệ mang về nhé!', 'Since you’re straightforward, I’ll take 50 off the backpack—230 yuan!'],
        ['A', '两百三还是超出预算了。如果背包加丝巾一起买，两百四卖不卖？', 'Liǎngbǎi sān háishi chāochū yùsuàn le. Rúguǒ bēibāo jiā sījīn yìqǐ mǎi, liǎngbǎi sì mài bu mài?', '230 vẫn quá ngân sách rồi. Nếu tôi lấy gộp cả balo lẫn khăn lụa, 240 tệ bán không?', '230 is still over budget. If I buy both the backpack and scarf together, how about 240?'],
        ['B', '哎呀那我连本钱都回不来！两样一起最少三百块，真不能再低了。', 'Āiyā nà wǒ lián běnqián dōu huí bu lái! Liǎng yàng yìqǐ zuì shǎo sānbǎi kuài, zhēn bù néng zài dī le.', 'Ôi giá đó tôi còn chẳng thu hồi nổi vốn! Cả hai ít nhất 300 tệ, không hạ được nữa đâu.', 'Oh no, I wouldn’t even break even! Minimum 300 for both, can’t go lower.'],
        ['A', '那算了吧，我再去别家逛逛看，谢谢老板。', 'Nà suàn le ba, wǒ zài qù bié jiā guàngguang kàn, xièxie lǎobǎn.', 'Vậy thôi để tôi đi dạo thêm mấy hàng khác xem sao, cảm ơn ông chủ.', 'Never mind then, I’ll browse other shops, thanks anyway.'],
        ['B', '诶诶，先别走！今天还没开张，就图个好彩头，两百六成交吧！', 'Éi éi, xiān bié zǒu! Jīntiān hái méi kāizhāng, jiù tú ge hǎocǎitóu, liǎngbǎi liù chéngjiāo ba!', 'Khoan khoan đừng đi vội! Hôm nay tôi chưa mở hàng, lấy vía may mắn, 260 tệ chốt nhé!', 'Hey wait, don’t go yet! Haven’t made my first sale today—for good luck, 260 deal!'],
        ['A', '好，两百六成交！麻烦帮我检查一下拉链和丝巾有没有瑕疵。', 'Hǎo, liǎngbǎi liù chéngjiāo! Máfan bāng wǒ jiǎnchá yíxià lāliàn hé sījīn yǒu méiyǒu xiácī.', 'Ok chốt 260 tệ! Kiểm tra giúp tôi xem khóa kéo và khăn có lỗi gì không nhé.', 'Alright, 260 deal! Please check the zipper and scarf for any flaws.'],
        ['B', '都完美无缺！扫码付完钱给您装个结实的袋子，祝您逛街愉快！', 'Dōu wánměi wúquē! Sǎomǎ fù wán qián gěi nín zhuāng ge jiēshi de dàizi, zhù nín guàngjiē yúkuài!', 'Hoàn hảo không vết xước! Quét mã xong tôi bỏ túi chắc chắn cho bạn, chúc đi chơi vui vẻ!', 'Flawless! Once you scan to pay I’ll put them in a sturdy bag, happy shopping!']
      ]
    ],
    [
      'return_item', 'shop', '🔄', 'Đổi Trả Hàng', 'Returns & Exchanges',
      { A: ['👤 Khách', '👤 Customer'], B: ['🧑‍💼 Quầy CSKH', '🧑‍💼 Service Desk'] },
      [
        ['A', '你好，我昨天在这家店买了一件毛衣，今天想来办理退换货。', 'Nǐ hǎo, wǒ zuótiān zài zhè jiā diàn mǎi le yí jiàn máoyī, jīntiān xiǎng lái bànlǐ tuìhuànhuò.', 'Chào bạn, hôm qua tôi mua chiếc áo len ở đây, hôm nay muốn đổi trả hàng.', 'Hi, I bought a sweater here yesterday and would like to return or exchange it.'],
        ['B', '您好，请问衣服是尺码不合适，还是有什么质量问题？', 'Nín hǎo, qǐngwèn yīfu shì chǐmǎ bù héshì, háishi yǒu shénme zhìliàng wèntí?', 'Xin chào, cho hỏi áo bị không vừa cỡ hay có vấn đề gì về chất lượng ạ?', 'Hello, is it a sizing issue or a quality defect?'],
        ['A', '主要是拉链有点儿卡顿，拉不顺畅，而且回家试了下领口太小。', 'Zhǔyào shì lāliàn yǒudiǎnr kǎdùn, lā bu shùnchàng, érqiě huí jiā shì le xià lǐngkǒu tài xiǎo.', 'Chủ yếu là khóa kéo hơi bị rít khó kéo, với về nhà mặc thử thấy cổ áo hơi chật.', 'Mainly the zipper catches and doesn’t glide smoothly, plus the collar feels too tight.'],
        ['B', '抱歉给您带来不便！请问您带购物小票了吗？衣服吊牌还在吧？', 'Bàoqiàn gěi nín dàilái búbiàn! Qǐngwèn nín dài gòuwù xiǎopiào le ma? Yīfu diàopái hái zài ba?', 'Xin lỗi vì sự bất tiện này! Bạn có mang hóa đơn mua hàng và còn nguyên mác áo không?', 'Sorry for the inconvenience! Do you have the receipt, and is the tag still attached?'],
        ['A', '都在这里，小票和吊牌完好无损，完全没洗过也没穿过。', 'Dōu zài zhèlǐ, xiǎopiào hé diàopái wánhǎo wúsǔn, wánquán méi xǐ guo yě méi chuān guo.', 'Đủ hết đây ạ, hóa đơn và mác còn nguyên vẹn, hoàn toàn chưa giặt hay mặc ra ngoài.', 'All right here—receipt and tags intact, never washed or worn.'],
        ['B', '我检查了一下，确实是拉链有点儿小瑕疵。您想换大一码，还是直接退款？', 'Wǒ jiǎnchá le yíxià, quèshí shì lāliàn yǒudiǎnr xiǎo xiácī. Nín xiǎng huàn dà yì mǎ, háishi zhíjiē tuìkuǎn?', 'Tôi kiểm tra đúng là khóa kéo hơi lỗi thật. Bạn muốn đổi lớn hơn 1 size hay hoàn tiền luôn?', 'I checked and the zipper is indeed slightly faulty. Exchange for a size up or full refund?'],
        ['A', '如果有大一码且拉链顺滑的，我想先看看；没有的话就退货吧。', 'Rúguǒ yǒu dà yì mǎ qiě lāliàn shùnhuá de, wǒ xiǎng xiān kànkan; méiyǒu de huà jiù tuìhuò ba.', 'Nếu có size lớn hơn và khóa trơn tru thì cho tôi xem thử; không có thì hoàn tiền nhé.', 'If you have a size up with a smooth zipper I’ll take a look; otherwise a refund please.'],
        ['B', '真不巧，这款大一码刚好卖断货了。我直接帮您办理全额退款吧！', 'Zhēn bùqiǎo, zhè kuǎn dà yì mǎ gānghǎo mài duànhuò le. Wǒ zhíjiē bāng nín bànlǐ quán’é tuìkuǎn ba!', 'Tiếc quá, size lớn hơn mẫu này vừa hết sạch hàng. Để tôi làm hoàn tiền 100% cho bạn nhé!', 'Unfortunately the larger size just sold out. Let me process a full refund for you!'],
        ['A', '好的，请问钱是退现金还是原路退回到我的手机里？', 'Hǎo de, qǐngwèn qián shì tuì xiànjīn háishi yuánlù tuìhuí dào wǒ de shǒujī lǐ?', 'Vâng, tiền sẽ hoàn tiền mặt hay hoàn ngược về ví điện thoại lúc thanh toán ạ?', 'Okay, will it be refunded in cash or back to my original phone payment?'],
        ['B', '按规定原路退回您的微信支付，一般一到三个工作日内到账。', 'Àn guīdìng yuánlù tuìhuí nín de Wēixìn zhīfù, yìbān yī dào sān ge gōngzuòrì nèi dàozhàng.', 'Theo quy định sẽ hoàn về đúng tài khoản WeChat Pay, thường 1–3 ngày làm việc sẽ về ví.', 'By policy it returns to your WeChat Pay, usually arriving within 1 to 3 business days.'],
        ['A', '明白，麻烦请在这张退货凭证上盖个章，谢谢你的耐心处理！', 'Míngbai, máfan qǐng zài zhè zhāng tuìhuò píngzhèng shàng gài ge zhāng, xièxie nǐ de nàixīn chǔlǐ!', 'Đã rõ, phiền đóng dấu vào phiếu hoàn trả này giúp tôi nhé, cảm ơn bạn hỗ trợ nhiệt tình!', 'Got it, please stamp this return slip—thank you for handling it so patiently!']
      ]
    ],
    [
      'electronics', 'shop', '📱', 'Mua Đồ Điện Tử', 'Buying Electronics',
      { A: ['👤 Khách', '👤 Buyer'], B: ['🧑‍💻 Tư vấn viên', '🧑‍💻 Tech Specialist'] },
      [
        ['A', '你好，我想买一副无线蓝牙耳机，平时通勤听播客和打电话用。', 'Nǐ hǎo, wǒ xiǎng mǎi yí fù wúxiàn lányá ěrjī, píngshí tōngqín tīng bōkè hé dǎ diànhuà yòng.', 'Chào bạn, tôi muốn mua tai nghe Bluetooth không dây để đi đường nghe podcast và gọi điện.', 'Hi, I’m looking for wireless Bluetooth earbuds for podcasts and calls during commutes.'],
        ['B', '欢迎！那我推荐这款主动降噪耳机，坐地铁时能把噪音隔绝得很干净。', 'Huānyíng! Nà wǒ tuījiàn zhè kuǎn zhǔdòng jiàngzào ěrjī, zuò dìtiě shí néng bǎ zàoyīn géjué de hěn gānjìng.', 'Chào bạn! Vậy tôi gợi ý mẫu chống ồn chủ động này, đi tàu điện lọc tiếng ồn rất sạch.', 'Welcome! I recommend these active noise-canceling earbuds—great for blocking subway noise.'],
        ['A', '听起来不错！请问充满一次电，续航能用多长时间？', 'Tīng qǐlái búcuò! Qǐngwèn chōngmǎn yí cì diàn, xùháng néng yòng duō cháng shíjiān?', 'Nghe ổn đấy! Cho hỏi sạc đầy một lần thì pin dùng liên tục được bao lâu?', 'Sounds good! How long does the battery last on a full charge?'],
        ['B', '耳机单次能听七个小时，配合充电盒总共可以用三十个小时左右。', 'Ěrjī dāncì néng tīng qī ge xiǎoshí, pèihé chōngdiànhé zǒnggòng kěyǐ yòng sānshí ge xiǎoshí zuǒyòu.', 'Tai nghe dùng lẻ được 7 tiếng, kết hợp hộp sạc tổng cộng khoảng 30 tiếng ạ.', '7 hours per charge on the buds, and around 30 hours total with the charging case.'],
        ['A', '我的手机是苹果，电脑是Windows，这副耳机都能兼容并且同时连两台设备吗？', 'Wǒ de shǒujī shì Píngguǒ, diànnǎo shì Windows, zhè fù ěrjī dōu néng jiānróng bìngqiě tóngshí lián liǎng tái shèbèi ma?', 'Điện thoại tôi là iPhone, máy tính Windows, tai nghe này tương thích và kết nối 2 máy cùng lúc không?', 'My phone is an iPhone and my PC is Windows—does it work with both and connect simultaneously?'],
        ['B', '完全兼容，而且支持双设备无缝切换，电脑看视频时手机来电会自动切过去！', 'Wánquán jiānróng, érqiě zhīchí shuāng shèbèi wúfèng qiēhuàn, diànnǎo kàn shìpín shí shǒujī láidiàn huì zìdòng qiē guòqù!', 'Tương thích hoàn toàn, hỗ trợ chuyển 2 thiết bị mượt mà, có cuộc gọi đến là tự chuyển ngay!', 'Fully compatible with seamless dual-device switching—it auto-switches when your phone rings!'],
        ['A', '这功能太实用了！我可以用自己的手机连一下样机，试听音质和麦克风吗？', 'Zhè gōngnéng tài shíyòng le! Wǒ kěyǐ yòng zìjǐ de shǒujī lián yíxià yàngjī, shìtīng yīnzhì hé màikèfēng ma?', 'Tính năng này quá tiện! Tôi kết nối điện thoại thử máy mẫu để nghe chất âm và mic được không?', 'Super useful! Can I pair my phone to the demo unit to test sound and mic quality?'],
        ['B', '没问题，我先帮您用酒精棉片擦一下耳塞。', 'Méi wèntí, wǒ xiān bāng nín yòng jiǔjīng miánpiàn cā yíxià ěrsāi.', 'Được chứ ạ, để tôi lau sạch nút tai bằng bông cồn cho bạn trước.', 'No problem, let me wipe the ear tips with an alcohol pad first.'],
        ['A', '降噪打开那一瞬间世界都安静了，人声也很清晰！请问保修期是多久？', 'Jiàngzào dǎkāi nà yì shùnjiān shìjiè dōu ānjìng le, rénshēng yě hěn qīngxī! Qǐngwèn bǎoxiūqī shì duō jiǔ?', 'Bật chống ồn phát thấy yên tĩnh hẳn, giọng nói cũng rất trong! Bảo hành bao lâu vậy bạn?', 'The moment noise canceling turned on, everything went quiet—clear vocals too! How long is the warranty?'],
        ['B', '官方全国联保一年，非人为损坏免费换新。另外充电线是Type-C接口。', 'Guānfāng quánguó liánbǎo yì nián, fēi rénwéi sǔnhuài miǎnfèi huànxīn. Lìngwài chōngdiànxiàn shì Type-C jiēkǒu.', 'Bảo hành chính hãng 1 năm, lỗi nhà sản xuất đổi mới miễn phí. Cổng sạc chuẩn Type-C ạ.', 'One-year official warranty with free replacement for defects. Charging port is Type-C.'],
        ['A', '好，我就买黑色的！顺便再帮我拿一个轻薄的快充充电宝。', 'Hǎo, wǒ jiù mǎi hēisè de! Shùnbiàn zài bāng wǒ ná yí ge qīngbáo de kuàichōng chōngdiànbǎo.', 'Chốt lấy màu đen nhé! Tiện lấy thêm cho tôi một cục sạc dự phòng mỏng nhẹ có sạc nhanh.', 'Great, I’ll take black! Also grab me a slim fast-charging power bank.'],
        ['B', '好的，这两件一起买还送一个耳机保护套，请这边开发票并结账！', 'Hǎo de, zhè liǎng jiàn yìqǐ mǎi hái sòng yí ge ěrjī bǎohùtào, qǐng zhèbiān kāi fāpiào bìng jiézhàng!', 'Vâng, mua kèm 2 món được tặng thêm ốp bảo vệ tai nghe, mời qua đây xuất hóa đơn thanh toán!', 'Sure, buying both includes a free earbud case—right this way for the invoice and payment!']
      ]
    ],
    [
      'online_shop', 'shop', '📦', 'Nhắn Tin Mua Hàng Online', 'Online Shopping Chat',
      { A: ['👤 Người mua', '👤 Buyer'], B: ['👩‍💻 Shop Online', '👩‍💻 Online Seller'] },
      [
        ['A', '亲，你好！请问这款防晒衣现在有现货吗？', 'Qīn, nǐ hǎo! Qǐngwèn zhè kuǎn fángshàiyī xiànzài yǒu xiànhuò ma?', 'Chào shop! Cho hỏi áo chống nắng mẫu này hiện có sẵn hàng không ạ?', 'Hi there! Is this UV-protection jacket currently in stock?'],
        ['B', '亲您好！所有颜色和尺码都是现货，今天下午五点前下单当天发货哦！', 'Qīn nín hǎo! Suǒyǒu yánsè hé chǐmǎ dōu shì xiànhuò, jīntiān xiàwǔ wǔ diǎn qián xiàdān dāngtiān fāhuò o!', 'Chào bạn! Đủ màu đủ size đều có sẵn, đặt trước 5h chiều nay shop gửi đi ngay trong ngày nhé!', 'Hello! All colors and sizes are in stock—order before 5 PM today for same-day shipping!'],
        ['A', '太好了！我身高一米六八，体重六十公斤，请问选M码还是L码合适？', 'Tài hǎo le! Wǒ shēngāo yì mǐ liùbā, tǐzhòng liùshí gōngjīn, qǐngwèn xuǎn M mǎ háishi L mǎ héshì?', 'Tuyệt quá! Mình cao 1m68 nặng 60kg thì chọn size M hay size L thì vừa nhỉ?', 'Awesome! I’m 168 cm tall and 60 kg, should I pick size M or L?'],
        ['B', '这个数据穿M码合身；如果您喜欢宽松一点儿的风格，建议拍L码。', 'Zhège shùjù chuān M mǎ héshēn; rúguǒ nín xǐhuan kuānsōng yìdiǎnr de fēnggé, jiànyì pāi L mǎ.', 'Số đo này mặc M vừa vặn; nếu bạn thích form rộng rãi thoải mái thì nên đặt L nhé.', 'Size M gives a regular fit; if you prefer a looser look, we recommend L.'],
        ['A', '那我拍L码浅灰色的。请问发什么快递？寄到上海大概几天到？', 'Nà wǒ pāi L mǎ qiǎnhuīsè de. Qǐngwèn fā shénme kuàidì? Jì dào Shànghǎi dàgài jǐ tiān dào?', 'Vậy mình đặt màu xám nhạt size L. Shop gửi hãng vận chuyển nào, về Thượng Hải mấy ngày tới?', 'I’ll order light gray in L. Which courier do you use, and how many days to Shanghai?'],
        ['B', '默认发顺丰包邮，到上海一般隔天就能送到！', 'Mòrèn fā Shùnfēng bāoyóu, dào Shànghǎi yìbān gétiān jiù néng sòngdào!', 'Mặc định gửi chuyển phát nhanh SF miễn phí ship, tới Thượng Hải thường hôm sau nhận được luôn!', 'Free shipping via SF Express by default—usually arrives in Shanghai the next day!'],
        ['A', '请问店铺现在有满减优惠券可以领吗？', 'Qǐngwèn diànpù xiànzài yǒu mǎnjiǎn yōuhuìquàn kěyǐ lǐng ma?', 'Shop hiện có mã giảm giá nào lấy thêm được không?', 'Does the shop have any discount coupons I can claim right now?'],
        ['B', '有的！关注店铺立减十元，我刚把优惠券链接发到对话框了，记得领取再付款。', 'Yǒu de! Guānzhù diànpù lìjiǎn shí yuán, wǒ gāng bǎ yōuhuìquàn liànjiē fā dào duìhuàkuàng le, jìde lǐngqǔ zài fùkuǎn.', 'Có ạ! Theo dõi shop giảm ngay 10 tệ, mình vừa gửi link mã trong khung chat, nhớ bấm lưu trước khi thanh toán nhé.', 'Yes! Follow the shop for 10 yuan off—I just sent the coupon in chat, claim it before paying.'],
        ['A', '领到了！万一收到后不合适，支持七天无理由退换货吗？包运费险吗？', 'Lǐngdào le! Wànyī shōudào hòu bù héshì, zhīchí qī tiān wú lǐyóu tuìhuànhuò ma? Bāo yùnfèixiǎn ma?', 'Lấy được rồi! Lỡ nhận hàng không vừa có hỗ trợ đổi trả trong 7 ngày và tặng bảo hiểm phí ship hoàn không?', 'Got it! If it doesn’t fit, do you support 7-day no-reason returns with return shipping insurance?'],
        ['B', '全部支持，而且本店免费赠送运费险，亲完全可以放心下单！', 'Quánbù zhīchí, érqiě běndiàn miǎnfèi zèngsòng yùnfèixiǎn, qīn wánquán kěyǐ fàngxīn xiàdān!', 'Hỗ trợ hết ạ, shop còn tặng miễn phí bảo hiểm phí trả hàng, bạn cứ yên tâm đặt đơn nhé!', 'Fully supported, and we include free return shipping insurance, so order with peace of mind!'],
        ['A', '已经下单付款了！麻烦发货前帮忙仔细检查一下质量，谢谢！', 'Yǐjīng xiàdān fùkuǎn le! Máfan fāhuò qián bāngmáng zǐxì jiǎnchá yíxià zhìliàng, xièxie!', 'Mình đã đặt và thanh toán xong! Trước khi gửi kiểm tra kỹ chất lượng giúp mình nhé, cảm ơn!', 'Ordered and paid! Please double-check the quality before shipping, thank you!']
      ]
    ]
  ];

  PACK2.forEach((tp) => {
    const roles = tp[5];
    window.LIFE_TOPICS_BANK.push({
      id: tp[0],
      cat: tp[1],
      icon: tp[2],
      title: { vi: tp[3], en: tp[4] },
      phrases: tp[6].map((p, idx) => ({
        id: `lt_${tp[0]}_${idx + 1}`,
        side: p[0],
        speaker: {
          vi: (roles[p[0]] && roles[p[0]][0]) || p[0],
          en: (roles[p[0]] && roles[p[0]][1]) || p[0]
        },
        zh: p[1],
        py: p[2],
        vi: p[3],
        en: p[4]
      }))
    });
  });
})();
