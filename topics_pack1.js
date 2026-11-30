// ===== REAL-LIFE TOPICS PACK 1 - v3.2 (10 COHESIVE DIALOGUES: FOOD & DRINK - 123 TURNS) =====
(function () {
  window.LIFE_TOPICS_BANK = window.LIFE_TOPICS_BANK || [];

  // Format: [id, cat, icon, viTitle, enTitle, { A: [viRole, enRole], B: [viRole, enRole] }, [[side, zh, py, vi, en], ...]]
  const PACK1 = [
    [
      'cafe', 'food', '☕', 'Ở Quán Cà Phê', 'At the Café',
      { A: ['👤 Khách', '👤 Customer'], B: ['🧑‍🍳 Nhân viên', '🧑‍🍳 Barista'] },
      [
        ['B', '你好，欢迎光临！请问想喝点儿什么？', 'Nǐ hǎo, huānyíng guānglín! Qǐngwèn xiǎng hē diǎnr shénme?', 'Xin chào, hoan nghênh quý khách! Bạn muốn uống gì ạ?', 'Hello, welcome! What would you like to drink?'],
        ['A', '你好，我要一杯冰美式，再来一杯热拿铁。', 'Nǐ hǎo, wǒ yào yì bēi bīng měishì, zài lái yì bēi rè nátiě.', 'Chào bạn, cho tôi một ly Americano đá và một ly Latte nóng.', 'Hi, I’d like an iced Americano and a hot latte.'],
        ['B', '好的，请问要中杯还是大杯？', 'Hǎo de, qǐngwèn yào zhōngbēi háishi dàbēi?', 'Vâng ạ, bạn chọn cỡ vừa hay cỡ lớn?', 'Sure, would you like medium or large?'],
        ['A', '都要大杯。冰美式少冰不加糖，热拿铁半糖。', 'Dōu yào dàbēi. Bīng měishì shǎo bīng bù jiā táng, rè nátiě bàn táng.', 'Cả hai đều cỡ lớn. Americano ít đá không đường, Latte nóng nửa đường.', 'Both large. Less ice and no sugar for the Americano, half sugar for the latte.'],
        ['B', '明白。请问拿铁需要换成燕麦奶吗？', 'Míngbai. Qǐngwèn nátiě xūyào huàn chéng yànmàinǎi ma?', 'Đã rõ ạ. Ly Latte bạn có muốn đổi sang sữa yến mạch không?', 'Got it. Would you like to switch the latte to oat milk?'],
        ['A', '好啊，麻烦换成燕麦奶，我不太能喝普通牛奶。', 'Hǎo a, máfan huàn chéng yànmàinǎi, wǒ bú tài néng hē pǔtōng niúnǎi.', 'Được đấy, phiền đổi sang sữa yến mạch, tôi không hợp sữa bò thường lắm.', 'Yes please, switch to oat milk, I don’t handle regular milk well.'],
        ['B', '没问题。请问在这里喝还是打包带走？', 'Méi wèntí. Qǐngwèn zài zhèlǐ hē háishi dǎbāo dàizǒu?', 'Không vấn đề gì. Bạn uống tại quán hay mang về ạ?', 'No problem. For here or to go?'],
        ['A', '我在这里喝，还要顺便用电脑工作一会儿。', 'Wǒ zài zhèlǐ hē, hái yào shùnbiàn yòng diànnǎo gōngzuò yíhuìr.', 'Tôi uống tại quán, tiện thể mở máy tính làm việc một lúc.', 'For here, I’ll also work on my laptop for a bit.'],
        ['B', '靠窗那边有空位，桌子下面还有插座可以充电。', 'Kàochuāng nàbiān yǒu kòngwèi, zhuōzi xiàmiàn hái yǒu chāzuò kěyǐ chōngdiàn.', 'Bên cạnh cửa sổ còn bàn trống, dưới bàn có sẵn ổ cắm sạc đấy ạ.', 'There are open seats by the window with power outlets under the table.'],
        ['A', '太方便了！请问店里的Wi-Fi密码是多少？', 'Tài fāngbiàn le! Qǐngwèn diàn lǐ de Wi-Fi mìmǎ shì duōshao?', 'Tiện quá! Cho hỏi mật khẩu Wi-Fi của quán là gì vậy?', 'So convenient! What’s the café’s Wi-Fi password?'],
        ['B', '密码印在小票最下面。一共六十八块，请扫码支付。', 'Mìmǎ yìn zài xiǎopiào zuì xiàmiàn. Yígòng liùshíbā kuài, qǐng sǎomǎ zhīfù.', 'Mật khẩu in ở cuối hóa đơn ạ. Tổng cộng 68 tệ, mời bạn quét mã thanh toán.', 'It’s printed at the bottom of the receipt. Total is 68 yuan, please scan to pay.'],
        ['A', '付好了。谢谢你，咖啡好了我再来取！', 'Fù hǎo le. Xièxie nǐ, kāfēi hǎo le wǒ zài lái qǔ!', 'Tôi thanh toán xong rồi. Cảm ơn bạn, cà phê xong tôi sẽ ra lấy!', 'Paid. Thank you, I’ll come grab the coffee when it’s ready!']
      ]
    ],
    [
      'milktea', 'food', '🧋', 'Mua Trà Sữa', 'Ordering Milk Tea',
      { A: ['👤 Khách', '👤 Customer'], B: ['🧑‍🍳 Nhân viên', '🧑‍🍳 Staff'] },
      [
        ['A', '你好，我第一次来，请问哪款奶茶最受欢迎？', 'Nǐ hǎo, wǒ dì-yī cì lái, qǐngwèn nǎ kuǎn nǎichá zuì shòu huānyíng?', 'Chào bạn, lần đầu tôi tới quán, món trà sữa nào bán chạy nhất vậy?', 'Hi, it’s my first time here, which milk tea is the most popular?'],
        ['B', '我们的招牌黑糖珍珠奶茶和芝士葡萄卖得最好！', 'Wǒmen de zhāopái hēitáng zhēnzhū nǎichá hé zhīshì pútáo mài de zuì hǎo!', 'Trà sữa trân châu đường đen đặc trưng và trà nho kem cheese bán chạy nhất ạ!', 'Our signature brown sugar boba and cheese grape tea sell best!'],
        ['A', '黑糖珍珠奶茶听起来不错，我要一杯大杯的。', 'Hēitáng zhēnzhū nǎichá tīng qǐlái búcuò, wǒ yào yì bēi dàbēi de.', 'Trà sữa trân châu đường đen nghe hấp dẫn đấy, cho tôi 1 ly cỡ lớn.', 'Brown sugar boba sounds great, I’ll get a large one.'],
        ['B', '好的，甜度和冰块怎么选？正常糖会有点儿甜哦。', 'Hǎo de, tiándù hé bīngkuài zěnme xuǎn? Zhèngcháng táng huì yǒudiǎnr tián o.', 'Vâng, bạn chọn mức đường và đá thế nào? 100% đường sẽ hơi ngọt đấy ạ.', 'Got it, how about sugar and ice? Regular sugar is quite sweet.'],
        ['A', '那我要微糖，去冰，怕喝太凉拉肚子。', 'Nà wǒ yào wēi táng, qù bīng, pà hē tài liáng lādùzi.', 'Vậy cho tôi ít đường (30%) và không đá nhé, sợ uống lạnh quá đau bụng.', 'Then slightly sweet and no ice, I’m worried cold drinks will upset my stomach.'],
        ['B', '需要再加别的小料吗？比如布丁或者椰果？', 'Xūyào zài jiā bié de xiǎoliào ma? Bǐrú bùdīng huòzhě yēguǒ?', 'Bạn có muốn thêm topping khác không? Ví dụ pudding hay thạch dừa?', 'Would you like any extra toppings, like pudding or coconut jelly?'],
        ['A', '加一份布丁要多少钱？', 'Jiā yí fèn bùdīng yào duōshao qián?', 'Thêm một phần pudding thì bao nhiêu tiền vậy?', 'How much is it to add pudding?'],
        ['B', '加布丁只要三块钱，口感非常滑嫩。', 'Jiā bùdīng zhǐ yào sān kuài qián, kǒugǎn fēicháng huánèn.', 'Thêm pudding chỉ 3 tệ thôi ạ, ăn rất mềm mịn.', 'Adding pudding is just 3 yuan, it’s super smooth and soft.'],
        ['A', '那就加一份布丁吧！前面还有几杯？大概要等多久？', 'Nà jiù jiā yí fèn bùdīng ba! Qiánmiàn hái yǒu jǐ bēi? Dàgài yào děng duō jiǔ?', 'Vậy thêm một phần pudding nhé! Trước tôi còn mấy ly? Đợi lâu không?', 'Add pudding then! How many orders ahead? About how long is the wait?'],
        ['B', '前面只有三杯，大概五分钟就好。这是您的号码牌。', 'Qiánmiàn zhǐ yǒu sān bēi, dàgài wǔ fēnzhōng jiù hǎo. Zhè shì nín de hàomǎpái.', 'Phía trước chỉ có 3 ly thôi, khoảng 5 phút là xong. Đây là số thứ tự của bạn.', 'Only three ahead, about five minutes. Here’s your order number.'],
        ['A', '不好意思，我刚才点的是去冰，这杯摸起来好像有冰块。', 'Bù hǎoyìsi, wǒ gāngcái diǎn de shì qù bīng, zhè bēi mō qǐlái hǎoxiàng yǒu bīngkuài.', 'Xin lỗi bạn, lúc nãy tôi gọi không đá mà ly này sờ vào hình như có đá viên.', 'Excuse me, I ordered no ice, this cup feels like it has ice cubes.'],
        ['B', '实在抱歉！我拿错单子了，马上给您重新做一杯去冰的！', 'Shízài bàoqiàn! Wǒ ná cuò dānzi le, mǎshàng gěi nín chóngxīn zuò yì bēi qù bīng de!', 'Thành thật xin lỗi! Tôi nhìn nhầm phiếu rồi, tôi làm lại ngay ly không đá cho bạn nhé!', 'So sorry! I mixed up the tickets, I’ll remake a no-ice one right away!']
      ]
    ],
    [
      'restaurant', 'food', '🍜', 'Ăn Ở Nhà Hàng', 'At a Restaurant',
      { A: ['👤 Khách', '👤 Diner'], B: ['🧑‍🍳 Phục vụ', '🧑‍🍳 Waiter'] },
      [
        ['B', '晚上好！请问几位用餐？有提前预约吗？', 'Wǎnshang hǎo! Qǐngwèn jǐ wèi yòngcān? Yǒu tíqián yùyuē ma?', 'Chào buổi tối! Quý khách đi mấy người ạ? Có đặt bàn trước không?', 'Good evening! Table for how many? Do you have a reservation?'],
        ['A', '我们两位，没有预约，请问现在有空桌吗？', 'Wǒmen liǎng wèi, méiyǒu yùyuē, qǐngwèn xiànzài yǒu kòngzhuō ma?', 'Chúng tôi đi 2 người, chưa đặt trước, hiện giờ có bàn trống không?', 'Two of us, no reservation, do you have any open tables now?'],
        ['B', '正好靠窗有一张两人桌，请跟我来！', 'Zhènghǎo kàochuāng yǒu yì zhāng liǎng rén zhuō, qǐng gēn wǒ lái!', 'May quá cạnh cửa sổ vừa có 1 bàn 2 người, mời đi theo tôi!', 'Luckily there’s a two-person table by the window, follow me!'],
        ['A', '谢谢！请给我们看一下菜单，你们的招牌菜是什么？', 'Xièxie! Qǐng gěi wǒmen kàn yíxià càidān, nǐmen de zhāopáicài shì shénme?', 'Cảm ơn! Cho chúng tôi xem thực đơn với, món đặc sản của quán là gì?', 'Thanks! May we see the menu? What are your signature dishes?'],
        ['B', '我们的宫保鸡丁和清蒸鲈鱼最有名，很多客人都点。', 'Wǒmen de Gōngbǎo jīdīng hé qīngzhēng lúyú zuì yǒumíng, hěn duō kèrén dōu diǎn.', 'Gà Cung Bảo và cá vược hấp xì dầu nổi tiếng nhất, rất nhiều khách gọi ạ.', 'Our Kung Pao Chicken and steamed sea bass are the most famous.'],
        ['A', '那就要这两道菜，再加一盘炒青菜和两碗米饭。', 'Nà jiù yào zhè liǎng dào cài, zài jiā yì pán chǎo qīngcài hé liǎng wǎn mǐfàn.', 'Vậy lấy 2 món đó, thêm 1 đĩa rau xanh xào và 2 bát cơm trắng nhé.', 'Let’s order those two, plus a plate of stir-fried greens and two bowls of rice.'],
        ['B', '好的，请问宫保鸡丁能吃辣吗？', 'Hǎo de, qǐngwèn Gōngbǎo jīdīng néng chī là ma?', 'Vâng ạ, món Gà Cung Bảo bạn có ăn cay được không?', 'Sure, can you handle spice for the Kung Pao Chicken?'],
        ['A', '我不太能吃辣，麻烦帮我做成微辣，另外先上一壶热茶。', 'Wǒ bú tài néng chī là, máfan bāng wǒ zuò chéng wēilà, lìngwài xiān shàng yì hú rè chá.', 'Tôi không ăn cay giỏi, làm cay nhẹ giúp tôi, tiện mang trước ấm trà nóng nhé.', 'I can’t handle much spice, make it mild, and bring a pot of hot tea first.'],
        ['B', '没问题，茶马上送到，菜大概十五分钟左右上齐。', 'Méi wèntí, chá mǎshàng sòng dào, cài dàgài shíwǔ fēnzhōng zuǒyòu shàng qí.', 'Vâng ạ, trà lên ngay, đồ ăn khoảng 15 phút nữa sẽ ra đủ.', 'No problem, tea is coming right up, food will be out in about 15 minutes.'],
        ['A', '服务员，不好意思，我们的清蒸鲈鱼怎么还没上？', 'Fúwùyuán, bù hǎoyìsi, wǒmen de qīngzhēng lúyú zěnme hái méi shàng?', 'Phục vụ ơi xin lỗi, sao món cá hấp của bàn tôi vẫn chưa ra vậy?', 'Excuse me waiter, why hasn’t our steamed sea bass arrived yet?'],
        ['B', '抱歉让您久等了，鱼是现杀现蒸的，正在端出来的路上！', 'Bàoqiàn ràng nín jiǔděng le, yú shì xiànshā xiànzhēng de, zhèngzài duān chūlái de lùshang!', 'Xin lỗi để bạn đợi lâu, cá làm tươi hấp tại chỗ nên đang bưng ra ngay đây ạ!', 'Sorry for the wait, the fish is freshly steamed and on its way out now!'],
        ['A', '麻烦顺便多拿一双筷子和一包纸巾，谢谢！', 'Máfan shùnbiàn duō ná yì shuāng kuàizi hé yì bāo zhǐjīn, xièxie!', 'Tiện thể lấy thêm cho tôi một đôi đũa và một gói giấy ăn nhé, cảm ơn!', 'Also please bring an extra pair of chopsticks and a pack of tissues, thanks!'],
        ['A', '味道太棒了！不过菜剩了一点儿，服务员，买单并帮我打包！', 'Wèidào tài bàng le! Búguò cài shèng le yìdiǎnr, fúwùyuán, mǎidān bìng bāng wǒ dǎbāo!', 'Vị ngon tuyệt! Nhưng còn dư ít đồ ăn, phục vụ ơi tính tiền và gói mang về giúp tôi!', 'It was delicious! We have some leftovers—check please and pack this to go!'],
        ['B', '好的，一共一百八十六元，打包盒马上拿来。欢迎下次再来！', 'Hǎo de, yígòng yìbǎi bāshíliù yuán, dǎbāohé mǎshàng ná lái. Huānyíng xià cì zài lái!', 'Vâng, tổng cộng 186 tệ, tôi lấy hộp gói ngay ạ. Hẹn gặp lại quý khách!', 'Sure, total is 186 yuan, bringing takeout boxes right away. Come again!']
      ]
    ],
    [
      'hotpot', 'food', '🍲', 'Đi Ăn Lẩu', 'Eating Hotpot',
      { A: ['👤 Khách', '👤 Diner'], B: ['🧑‍🍳 Phục vụ', '🧑‍🍳 Server'] },
      [
        ['B', '欢迎来吃火锅！请问先选哪种锅底？', 'Huānyíng lái chī huǒguō! Qǐngwèn xiān xuǎn nǎ zhǒng guōdǐ?', 'Chào mừng đến quán lẩu! Quý khách muốn chọn nước lẩu nào trước ạ?', 'Welcome to hotpot! Which soup base would you like to pick first?'],
        ['A', '我们要一个鸳鸯锅，一边麻辣，一边番茄锅底。', 'Wǒmen yào yí ge yuānyāngguō, yìbiān málà, yìbiān fānqié guōdǐ.', 'Cho chúng tôi nồi lẩu 2 ngăn, một bên cay tê, một bên lẩu cà chua.', 'We’d like a split pot, spicy numbing on one side and tomato on the other.'],
        ['B', '好眼光！肉类推荐我们的手切肥牛和招牌虾滑。', 'Hǎo yǎnguāng! Ròulèi tuījiàn wǒmen de shǒuqiē féiniú hé zhāopái xiāhuá.', 'Chọn chuẩn quá ạ! Thịt thì quán giới thiệu ba chỉ bò thái tay và chả tôm đặc sản.', 'Great choice! For meat, we recommend hand-cut beef slices and shrimp paste.'],
        ['A', '那就来两盘肥牛、一盘羊肉、一份虾滑，再加拼盘蔬菜。', 'Nà jiù lái liǎng pán féiniú, yì pán yángròu, yí fèn xiāhuá, zài jiā pīnpán shūcài.', 'Vậy lấy 2 đĩa ba chỉ bò, 1 đĩa thịt cừu, 1 phần chả tôm, thêm đĩa rau thập cẩm.', 'Let’s get two beef, one lamb, one shrimp paste, and a mixed veggie platter.'],
        ['B', '好的，这边给您送上围裙，吃红油锅不容易溅到衣服上。', 'Hǎo de, zhèbiān gěi nín sòng shàng wéiqún, chī hóngyóuguō bù róngyì jiàn dào yīfu shàng.', 'Vâng, gửi bạn tạp dề ạ, ăn ngăn dầu cay sẽ đỡ bị bắn lên áo.', 'Sure, here are aprons so spicy oil won’t splash onto your clothes.'],
        ['A', '真贴心！请问自助调料台在哪里？', 'Zhēn tiēxīn! Qǐngwèn zìzhù tiáoliàotái zài nǎlǐ?', 'Chu đáo quá! Cho hỏi quầy tự pha nước chấm ở đâu vậy?', 'So thoughtful! Where is the self-serve dipping sauce bar?'],
        ['B', '往左拐就是调料台，旁边还有免费的水果和冰粉。', 'Wǎng zuǒ guǎi jiù shì tiáoliàotái, pángbiān hái yǒu miǎnfèi de shuǐguǒ hé bīngfěn.', 'Rẽ trái là quầy nước chấm, bên cạnh còn có trái cây và thạch băng miễn phí ạ.', 'Turn left for the sauce bar; free fruit and ice jelly are right next to it.'],
        ['A', '锅开了！请问这盘肥牛大概涮几秒就能吃？', 'Guō kāi le! Qǐngwèn zhè pán féiniú dàgài shuàn jǐ miǎo jiù néng chī?', 'Nồi sôi rồi! Cho hỏi đĩa ba chỉ bò này nhúng mấy giây thì ăn được?', 'The pot is boiling! How many seconds should we cook this beef?'],
        ['B', '肥牛切得很薄，变色就行，大概十秒钟最嫩！', 'Féiniú qiē de hěn báo, biànsè jiù xíng, dàgài shí miǎozhōng zuì nèn!', 'Bò thái rất mỏng, vừa đổi màu là được, khoảng 10 giây là mềm nhất ạ!', 'It’s sliced very thin, just until it changes color—about 10 seconds!'],
        ['A', '嗯，真香！不过辣锅汤变少了，麻烦帮我们加点儿汤。', 'Èn, zhēn xiāng! Búguò làguō tāng biàn shǎo le, máfan bāng wǒmen jiā diǎnr tāng.', 'Ừm thơm thật! Nhưng bên ngăn cay cạn nước rồi, châm thêm nước giúp nhé.', 'Mmm, so good! The spicy side is running low, please add some broth.'],
        ['B', '马上来！看火有点儿大，我顺便帮您把火调小一点儿。', 'Mǎshàng lái! Kàn huǒ yǒudiǎnr dà, wǒ shùnbiàn bāng nín bǎ huǒ tiáo xiǎo yìdiǎnr.', 'Tới ngay ạ! Lửa đang hơi to, tôi tiện tay vặn nhỏ xuống chút cho bạn.', 'Right away! The heat is a bit high, I’ll turn it down slightly for you.'],
        ['A', '谢谢！最后再加一份手工面条下在番茄锅里吧。', 'Xièxie! Zuìhòu zài jiā yí fèn shǒugōng miàntiáo xià zài fānqiéguō lǐ ba.', 'Cảm ơn! Cuối bữa gọi thêm một phần mì tươi thả vào ngăn cà chua nhé.', 'Thanks! Lastly, add one order of handmade noodles for the tomato broth.'],
        ['B', '好的，吃完面条再喝口酸梅汤解解腻，祝您用餐愉快！', 'Hǎo de, chī wán miàntiáo zài hē kǒu suānméitāng jiějie nì, zhù nín yòngcān yúkuài!', 'Vâng, ăn mì xong uống ngụm nước mơ chua cho đỡ ngấy nhé, chúc ngon miệng!', 'Got it, have some plum juice after the noodles to refresh. Enjoy!']
      ]
    ],
    [
      'breakfast', 'food', '🥟', 'Ăn Sáng & Dimsum', 'Breakfast & Dimsum',
      { A: ['👤 Khách', '👤 Customer'], B: ['👩‍🍳 Chủ quán', '👩‍🍳 Shop Owner'] },
      [
        ['A', '阿姨早上好！今天这么早就有这么多人排队啊。', 'Āyí zǎoshang hǎo! Jīntiān zhème zǎo jiù yǒu zhème duō rén páiduì a.', 'Chào buổi sáng cô! Sáng sớm thế này mà đông người xếp hàng quá.', 'Good morning! So many people lining up this early today.'],
        ['B', '早上好呀！刚出锅的热包子，你想吃点儿什么？', 'Zǎoshang hǎo ya! Gāng chūguō de rè bāozi, nǐ xiǎng chī diǎnr shénme?', 'Chào buổi sáng cháu! Bánh bao nóng vừa ra lò, cháu muốn ăn gì nào?', 'Morning! Fresh steamed buns just came out, what would you like?'],
        ['A', '我要两个鲜肉包、一个香菇青菜包，再来一笼小笼包。', 'Wǒ yào liǎng ge xiānròubāo, yí ge xiānggū qīngcàibāo, zài lái yì lóng xiǎolóngbāo.', 'Cho cháu 2 bánh bao thịt tươi, 1 bánh bao nấm rau và 1 xửng tiểu long bao.', 'Two pork buns, one mushroom veggie bun, and a steamer of soup dumplings.'],
        ['B', '小笼包一笼有八个，刚蒸好里面汤很烫，吃的时候小心点儿！', 'Xiǎolóngbāo yì lóng yǒu bā ge, gāng zhēng hǎo lǐmiàn tāng hěn tàng, chī de shíhou xiǎoxīn diǎnr!', 'Tiểu long bao 1 xửng 8 cái, mới hấp nước súp bên trong nóng lắm, ăn cẩn thận nhé!', 'Eight per basket, the soup inside is piping hot so be careful!'],
        ['A', '好嘞，我知道啦！喝的有什么推荐？', 'Hǎo lei, wǒ zhīdào la! Hē de yǒu shénme tuījiàn?', 'Vâng cháu nhớ rồi! Đồ uống có món gì ngon cô nhỉ?', 'Got it, thanks! What drinks do you recommend?'],
        ['B', '现磨的热豆浆最香，有甜的、无糖的，还有小米粥。', 'Xiànmó de rè dòujiāng zuì xiāng, yǒu tián de, wútáng de, hái yǒu xiǎomǐzhōu.', 'Sữa đậu nành nóng tự xay thơm nhất, có loại đường, không đường và cả cháo kê.', 'Freshly ground hot soy milk is best—sweet, unsweetened, or millet porridge.'],
        ['A', '给我一杯微甜的热豆浆，再配一根刚炸好的油条！', 'Gěi wǒ yì bēi wēitián de rè dòujiāng, zài pèi yì gēn gāng zhà hǎo de yóutiáo!', 'Cho cháu 1 ly sữa đậu nành nóng ít ngọt kèm 1 chiếc quẩy vừa chiên xong!', 'A lightly sweet hot soy milk with a freshly fried dough stick!'],
        ['B', '油条泡豆浆绝配！请问在这里吃还是带走？', 'Yóutiáo pào dòujiāng juépèi! Qǐngwèn zài zhèlǐ chī háishi dàizǒu?', 'Quẩy chấm sữa đậu nành đúng bài luôn! Cháu ăn ở đây hay mang đi?', 'Fried dough dipped in soy milk is the ultimate combo! Here or to go?'],
        ['A', '在这里吃。请问桌上有没有醋和辣椒油？', 'Zài zhèlǐ chī. Qǐngwèn zhuō shàng yǒu méiyǒu cù hé làjiāoyóu?', 'Cháu ăn tại đây. Trên bàn có sẵn giấm và sa tế ớt không cô?', 'For here. Are there vinegar and chili oil on the table?'],
        ['B', '每张桌子上都有，姜丝在小碗里，不够自己随便加。', 'Měi zhāng zhuōzi shàng dōu yǒu, jiāngsī zài xiǎowǎn lǐ, búgòu zìjǐ suíbiàn jiā.', 'Bàn nào cũng có sẵn, gừng sợi trong chén nhỏ, thiếu cứ lấy thoải mái nhé.', 'Every table has them, shredded ginger is in the small bowl, help yourself.'],
        ['A', '阿姨，小笼包皮薄汁多太香了！一共多少钱？', 'Āyí, xiǎolóngbāo pí báo zhī duō tài xiāng le! Yígòng duōshao qián?', 'Cô ơi tiểu long bao vỏ mỏng nhiều nước ngon quá trời! Tổng bao nhiêu ạ?', 'The soup dumplings are so thin-skinned and juicy! How much in total?'],
        ['B', '一共二十四块。吃饱了上午才有精神，慢走呀！', 'Yígòng èrshísì kuài. Chībǎo le shàngwǔ cái yǒu jīngshén, mànzǒu ya!', 'Tổng cộng 24 tệ. Ăn no buổi sáng mới khỏe khoắn, đi cẩn thận nhé cháu!', '24 yuan total. A full breakfast keeps you energized—take care!']
      ]
    ],
    [
      'fastfood', 'food', '🍔', 'Đồ Ăn Nhanh & Mang Về', 'Fast Food & Takeout',
      { A: ['👤 Khách', '👤 Customer'], B: ['🧑‍🍳 Thu ngân', '🧑‍🍳 Cashier'] },
      [
        ['B', '你好，欢迎光临！请问点什么餐？', 'Nǐ hǎo, huānyíng guānglín! Qǐngwèn diǎn shénme cān?', 'Chào bạn, hoan nghênh đến quán! Bạn muốn gọi phần nào ạ?', 'Hello, welcome! What would you like to order?'],
        ['A', '你好，我要一份香辣鸡腿堡套餐，再单点一盒鸡块。', 'Nǐ hǎo, wǒ yào yí fèn xiānglà jītuǐbǎo tàocān, zài dāndiǎn yì hé jīkuài.', 'Chào bạn, cho tôi 1 combo burger đùi gà cay và gọi thêm 1 hộp gà viên.', 'Hi, a spicy chicken burger combo and an extra box of chicken nuggets.'],
        ['B', '套餐里默认配中份薯条和冰可乐，需要调整吗？', 'Tàocān lǐ mòrèn pèi zhōngfèn shǔtiáo hé bīng kělè, xūyào tiáozhěng ma?', 'Combo mặc định kèm khoai chiên cỡ vừa và Coca đá, bạn có muốn đổi gì không?', 'The combo comes with medium fries and iced cola, any changes?'],
        ['A', '薯条可以换成热玉米杯吗？可乐不要冰块。', 'Shǔtiáo kěyǐ huàn chéng rè yùmǐbēi ma? Kělè búyào bīngkuài.', 'Khoai tây chiên đổi sang ly bắp bơ nóng được không? Coca không bỏ đá nhé.', 'Can I swap the fries for a hot corn cup? And no ice in the cola.'],
        ['B', '可以的，不用加钱。需要打包带走吗？', 'Kěyǐ de, búyòng jiāqián. Xūyào dǎbāo dàizǒu ma?', 'Được ạ, không tốn thêm tiền. Bạn mang về phải không?', 'Sure, no extra charge. Is this to go?'],
        ['A', '对，赶时间回公司，麻烦打包。另外请多给两包番茄酱。', 'Duì, gǎn shíjiān huí gōngsī, máfan dǎbāo. Lìngwài qǐng duō gěi liǎng bāo fānqiéjiàng.', 'Đúng rồi, tôi vội về công ty nên gói mang đi nhé. Cho thêm 2 gói tương cà nữa.', 'Yes, rushing back to work so to go please. Plus two extra ketchup packets.'],
        ['B', '一共四十五元。您的取餐号是128号，请在旁边稍等两分钟。', 'Yígòng sìshíwǔ yuán. Nín de qǔcānhào shì yī èr bā hào, qǐng zài pángbiān shāoděng liǎng fēnzhōng.', 'Tổng cộng 45 tệ. Số lấy đồ là 128, vui lòng đợi bên cạnh 2 phút ạ.', 'Total is 45 yuan. Your number is 128, please wait two minutes by the side.'],
        ['B', '128号客人，您的餐齐了，请慢用！', 'Yī èr bā hào kèrén, nín de cān qí le, qǐng mànyòng!', 'Quý khách số 128 ơi, phần ăn đủ rồi ạ, chúc ngon miệng!', 'Order 128, your meal is ready, enjoy!'],
        ['A', '等一下，我检查了一下袋子，里面好像少放了一盒鸡块。', 'Děng yíxià, wǒ jiǎnchá le yíxià dàizi, lǐmiàn hǎoxiàng shǎo fàng le yì hé jīkuài.', 'Khoan đã bạn ơi, tôi kiểm tra túi thấy hình như bỏ thiếu một hộp gà viên rồi.', 'Hold on, I checked the bag and it seems to be missing the chicken nuggets.'],
        ['B', '哎呀真对不起！刚炸好的鸡块漏装了，我马上补给您！', 'Āiyā zhēn duìbuqǐ! Gāng zhà hǎo de jīkuài lòu zhuāng le, wǒ mǎshàng bǔ gěi nín!', 'Ôi thật xin lỗi bạn! Gà viên mới chiên tôi quên bỏ vào, tôi lấy bù ngay ạ!', 'Oh I’m so sorry! I forgot to pack the freshly fried nuggets, getting them now!'],
        ['A', '没事没事，麻烦再多给我几张餐巾纸和一根吸管。', 'Méishì méishì, máfan zài duō gěi wǒ jǐ zhāng cānjīnzhǐ hé yì gēn xīguǎn.', 'Không sao đâu, cho tôi xin thêm ít khăn giấy với một cái ống hút nhé.', 'No worries, could I also get a few more napkins and a straw?'],
        ['B', '都装好在袋子里了，实在不好意思，祝您工作顺利！', 'Dōu zhuāng hǎo zài dàizi lǐ le, shízài bù hǎoyìsi, zhù nín gōngzuò shùnlì!', 'Bỏ đủ hết trong túi rồi ạ, thật sự xin lỗi bạn, chúc bạn làm việc suôn sẻ!', 'Everything’s packed inside now, truly sorry again, have a great workday!']
      ]
    ],
    [
      'bakery', 'food', '🥐', 'Tiệm Bánh Ngọt', 'At the Bakery',
      { A: ['👤 Khách', '👤 Customer'], B: ['🧑‍🍳 Nhân viên', '🧑‍🍳 Baker'] },
      [
        ['A', '哇，刚进门就闻到面包香了！这款牛角包是现烤的吗？', 'Wa, gāng jìnmén jiù wén dào miànbāo xiāng le! Zhè kuǎn niújiǎobāo shì xiànkǎo de ma?', 'Ôi vừa bước vào đã ngửi thấy mùi bánh thơm lừng! Bánh sừng bò này mới nướng hả bạn?', 'Wow, the bread smells amazing as soon as I walk in! Are these croissants freshly baked?'],
        ['B', '是的，十分钟前刚出炉，外面还酥脆着呢！', 'Shì de, shí fēnzhōng qián gāng chūlú, wàimiàn hái sūcuì zhe ne!', 'Đúng ạ, mới ra lò cách đây 10 phút, vỏ ngoài vẫn còn giòn rụm đấy!', 'Yes, fresh out of the oven ten minutes ago, still crispy outside!'],
        ['A', '太好了，我要两个牛角包、四个蛋挞和一条全麦吐司。', 'Tài hǎo le, wǒ yào liǎng ge niújiǎobāo, sì ge dàntǎ hé yì tiáo quánmài tǔsī.', 'Tuyệt quá, cho tôi 2 bánh sừng bò, 4 bánh tart trứng và 1 ổ bánh mì nguyên cám.', 'Awesome, I’ll take two croissants, four egg tarts, and a whole wheat loaf.'],
        ['B', '好的，这条吐司需要帮您切成片吗？', 'Hǎo de, zhè tiáo tǔsī xūyào bāng nín qiē chéng piàn ma?', 'Vâng, ổ bánh mì sandwich này bạn có cần cắt lát sẵn không ạ?', 'Sure, would you like me to slice this loaf of bread for you?'],
        ['A', '要的，麻烦切厚一点儿。另外我想预订一个生日蛋糕。', 'Yào de, máfan qiē hòu yìdiǎnr. Lìngwài wǒ xiǎng yùdìng yí ge shēngrì dàngāo.', 'Có nhé, cắt lát dày chút giúp tôi. Ngoài ra tôi muốn đặt một chiếc bánh sinh nhật.', 'Yes, sliced a bit thick please. Also, I’d like to order a birthday cake.'],
        ['B', '没问题！这款草莓奶油蛋糕最受欢迎，甜度适中不腻。', 'Méi wèntí! Zhè kuǎn cǎoméi nǎiyóu dàngāo zuì shòu huānyíng, tiándù shìzhōng bú nì.', 'Được ạ! Bánh kem dâu tây này bán chạy nhất, độ ngọt vừa phải không ngấy.', 'No problem! This strawberry cream cake is our bestseller, lightly sweet.'],
        ['A', '看起来很漂亮！我要一个八寸的，后天下午四点来取。', 'Kàn qǐlái hěn piàoliang! Wǒ yào yí ge bā cùn de, hòutiān xiàwǔ sì diǎn lái qǔ.', 'Trông đẹp quá! Cho tôi cỡ 8 inch, 4 giờ chiều ngày kia tôi ghé lấy.', 'It looks lovely! I’ll take an 8-inch one for pickup at 4 PM the day after tomorrow.'],
        ['B', '好的，请问蛋糕上要写什么祝福语？', 'Hǎo de, qǐngwèn dàngāo shàng yào xiě shénme zhùfúyǔ?', 'Vâng, bạn muốn viết lời chúc gì lên mặt bánh ạ?', 'Got it, what message would you like written on the cake?'],
        ['A', '写“妈妈生日快乐”就行。买蛋糕送蜡烛和餐盘吗？', 'Xiě Māma shēngrì kuàilè jiù xíng. Mǎi dàngāo sòng làzhú hé cānpán ma?', 'Viết "Chúc mừng sinh nhật Mẹ" là được. Mua bánh có tặng kèm nến và đĩa không?', 'Just "Happy Birthday Mom." Does it come with candles and paper plates?'],
        ['B', '都免费送，包含十套餐具、生日帽和数字蜡烛。', 'Dōu miǎnfèi sòng, bāohán shí tào cānjù, shēngrìmào hé shùzì làzhú.', 'Tặng miễn phí hết ạ, gồm 10 bộ đĩa nĩa, mũ sinh nhật và nến số.', 'All included free: ten plate sets, a birthday hat, and number candles.'],
        ['A', '今天天气有点儿热，后天取蛋糕时能帮我放个冰袋吗？', 'Jīntiān tiānqì yǒudiǎnr rè, hòutiān qǔ dàngāo shí néng bāng wǒ fàng ge bīngdài ma?', 'Trời mấy hôm nay hơi nóng, hôm lấy bánh bỏ thêm túi đá khô giúp tôi nhé?', 'It’s warm lately, could you pack an ice pack when I pick it up?'],
        ['B', '放心吧，都会配保温袋和冰袋，放冰箱冷藏能保存两天。', 'Fàngxīn ba, dōu huì pèi bǎowēndài hé bīngdài, fàng bīngxiāng lěngcáng néng bǎocún liǎng tiān.', 'Yên tâm ạ, có sẵn túi giữ nhiệt và đá khô, để ngăn mát tủ lạnh giữ được 2 ngày.', 'Don’t worry, it comes with an insulated bag and ice pack; keeps 2 days refrigerated.']
      ]
    ],
    [
      'bbq', 'food', '🍢', 'Quán Nướng & Ăn Vặt Đêm', 'BBQ & Night Street Food',
      { A: ['👤 Khách', '👤 Diner'], B: ['🧑‍🍳 Ông chủ', '🧑‍🍳 Grill Boss'] },
      [
        ['B', '来来来，里边请！晚上吃点儿什么烧烤？', 'Lái lái lái, lǐbiān qǐng! Wǎnshang chī diǎnr shénme shāokǎo?', 'Vào đây vào đây! Tối nay ăn món nướng gì nào bạn?', 'Come on in! What BBQ are we having tonight?'],
        ['A', '老板，先来十串羊肉串、五串烤鸡翅，再加一份烤茄子！', 'Lǎobǎn, xiān lái shí chuàn yángròuchuàn, wǔ chuàn kǎo jīchì, zài jiā yí fèn kǎo qiézi!', 'Ông chủ ơi, cho trước 10 xiên thịt cừu, 5 xiên cánh gà nướng và 1 phần cà tím nướng!', 'Boss, start us off with 10 lamb skewers, 5 chicken wings, and grilled eggplant!'],
        ['B', '好嘞！口味要重一点儿还是微辣？', 'Hǎo lei! Kǒuwèi yào zhòng yìdiǎnr háishi wēilà?', 'Có ngay! Khẩu vị bạn muốn đậm đà cay nồng hay cay nhẹ?', 'You got it! Strong spice or mild?'],
        ['A', '微辣就行，多放点儿孜然，但是不要放香菜和葱花。', 'Wēilà jiù xíng, duō fàng diǎnr zīrán, dànshì búyào fàng xiāngcài hé cōnghuā.', 'Cay nhẹ thôi, rắc nhiều thì là chút, nhưng đừng bỏ rau mùi và hành lá nhé.', 'Mild spice with extra cumin, please no cilantro or green onions.'],
        ['B', '记住了！烤金针菇和烤馒头片也很香，要不要来点儿？', 'Jìzhù le! Kǎo jīnzhēngū hé kǎo mántoupiàn yě hěn xiāng, yào bu yào lái diǎnr?', 'Nhớ rồi! Nấm kim châm nướng và bánh bao lát nướng cũng thơm lắm, thử không?', 'Noted! Grilled enoki mushrooms and toasted bun slices are great too, want some?'],
        ['A', '行，各来一份！再拿两瓶冰啤酒和一壶酸梅汤。', 'Xíng, gè lái yí fèn! Zài ná liǎng píng bīng píjiǔ hé yì hú suānméitāng.', 'Được đấy, mỗi thứ 1 phần! Lấy thêm 2 chai bia lạnh và 1 bình nước mơ chua nhé.', 'Sure, one of each! Plus two cold beers and a pitcher of plum juice.'],
        ['B', '饮料先给您拿过来了，炭火现烤大概等十分钟。', 'Yǐnliào xiān gěi nín ná guòlái le, tànhuǒ xiànkǎo dàgài děng shí fēnzhōng.', 'Đồ uống mang ra trước đây, nướng than tại chỗ đợi khoảng 10 phút nhé.', 'Here are your drinks first; fresh charcoal grilling takes about 10 minutes.'],
        ['A', '哇，刚端上来就香得流口水了！羊肉一点儿也不膻。', 'Wa, gāng duān shànglái jiù xiāng de liú kǒushuǐ le! Yángròu yìdiǎnr yě bù shān.', 'Chà, vừa bưng ra đã thơm chảy nước miếng! Thịt cừu không hề bị hôi chút nào.', 'Whoa, mouthwatering smell! The lamb isn’t gamey at all.'],
        ['B', '都是每天新鲜现穿的肉！趁热吃口感最好。', 'Dōu shì měitiān xīnxiān xiàn chuān de ròu! Chèn rè chī kǒugǎn zuì hǎo.', 'Toàn thịt tươi xiên mới mỗi ngày đấy! Ăn lúc còn nóng là ngon nhất.', 'All fresh meat skewered daily! Best enjoyed piping hot.'],
        ['A', '聊天聊忘时间了，这两串凉了，老板能帮我再烤热一下吗？', 'Liáotiān liáo wàng shíjiān le, zhè liǎng chuàn liáng le, lǎobǎn néng bāng wǒ zài kǎorè yíxià ma?', 'Mải nói chuyện nên hai xiên này nguội mất rồi, ông chủ nướng nóng lại giúp chút nhé?', 'Got caught up chatting and these two cooled down, could you reheat them?'],
        ['B', '小事一桩，给我吧，一分钟就热好！我们开到凌晨两点呢。', 'Xiǎoshì yìzhuāng, gěi wǒ ba, yì fēnzhōng jiù rè hǎo! Wǒmen kāi dào língchén liǎng diǎn ne.', 'Chuyện nhỏ, đưa đây, 1 phút là nóng lại ngay! Quán mở tới 2 giờ sáng lận.', 'Easy, hand them over, ready in a minute! We stay open till 2 AM.'],
        ['A', '吃得太满足了！老板买单，下次还带朋友来撸串！', 'Chī de tài mǎnzú le! Lǎobǎn mǎidān, xià cì hái dài péngyou lái lūchuàn!', 'Ăn đã đời quá! Ông chủ tính tiền nhé, lần sau lại rủ thêm bạn tới nhậu xiên nướng!', 'So satisfied! Check please boss, I’ll bring more friends next time!']
      ]
    ],
    [
      'bar', 'food', '🥂', 'Quán Bar & Tiệc Tùng', 'Bar & Drinks',
      { A: ['👤 Bạn A', '👤 Friend A'], B: ['🧑‍🍳 Bartender / Bạn B', '🧑‍🍳 Bartender / Friend B'] },
      [
        ['B', '晚上好！欢迎来到我们的酒吧，请问坐卡座还是吧台？', 'Wǎnshang hǎo! Huānyíng láidào wǒmen de jiǔbā, qǐngwèn zuò kǎzuò háishi bātái?', 'Chào buổi tối! Mừng đến quán bar, bạn muốn ngồi bàn riêng hay quầy bar?', 'Good evening! Welcome to the bar, would you prefer a booth or the counter?'],
        ['A', '坐吧台吧，离舞台近一点儿，听现场音乐气氛更好。', 'Zuò bātái ba, lí wǔtái jìn yìdiǎnr, tīng xiànchǎng yīnyuè qìfēn gèng hǎo.', 'Ngồi quầy bar nhé, gần sân khấu chút để nghe nhạc sống cho đã.', 'Let’s sit at the counter, closer to the stage for the live music vibe.'],
        ['B', '请看酒水单。两位想喝鸡尾酒、啤酒还是红酒？', 'Qǐng kàn jiǔshuǐdān. Liǎng wèi xiǎng hē jīwěijiǔ, píjiǔ háishi hóngjiǔ?', 'Mời xem menu đồ uống. Hai bạn muốn dùng cocktail, bia hay rượu vang?', 'Here’s the drink menu. Would you like cocktails, beer, or wine?'],
        ['A', '我想要一杯果味重、度数低一点儿的鸡尾酒。', 'Wǒ xiǎng yào yì bēi guǒwèi zhòng, dùshù dī yìdiǎnr de jīwěijiǔ.', 'Tôi muốn một ly cocktail đậm vị trái cây và nồng độ cồn nhẹ chút.', 'I’d like a fruity cocktail with low alcohol content.'],
        ['B', '那我推荐莫吉托或者蜜桃特调，清爽好喝不容易醉。', 'Nà wǒ tuījiàn Mòjítuō huòzhě mìtáo tètiáo, qīngshuǎng hǎohē bù róngyì zuì.', 'Vậy tôi gợi ý Mojito hoặc cocktail đào pha chế riêng, mát dịu khó say.', 'I recommend a Mojito or our peach special—refreshing and light.'],
        ['A', '太好了，我要蜜桃特调。但我朋友今天开车来的，不能喝酒。', 'Tài hǎo le, wǒ yào mìtáo tètiáo. Dàn wǒ péngyou jīntiān kāichē lái de, bù néng hējiǔ.', 'Tuyệt, cho tôi cocktail đào. Nhưng bạn tôi hôm nay lái xe nên không uống cồn được.', 'Great, peach special for me. My friend drove today though, so no alcohol.'],
        ['B', '没关系，我们有无酒精特饮，百香果苏打水非常受欢迎！', 'Méi guānxi, wǒmen yǒu wú jiǔjīng tèyǐn, bǎixiāngguǒ sūdáshuǐ fēicháng shòu huānyíng!', 'Không sao ạ, quán có mocktail không cồn, soda chanh dây rất được ưa chuộng!', 'No problem, we have mocktails—passionfruit soda is a crowd favorite!'],
        ['A', '那就来一杯百香果苏打水，再点一盘薯角和坚果下酒。', 'Nà jiù lái yì bēi bǎixiāngguǒ sūdáshuǐ, zài diǎn yì pán shǔjiǎo hé jiānguǒ xiàjiǔ.', 'Vậy cho 1 ly soda chanh dây, thêm đĩa khoai tây múi cau và hạt nhâm nhi nhé.', 'One passionfruit soda then, plus potato wedges and nuts to snack on.'],
        ['B', '两杯饮品都好了！祝两位今晚玩得开心！', 'Liǎng bēi yǐnpǐn dōu hǎo le! Zhù liǎng wèi jīnwǎn wán de kāixīn!', 'Cả hai ly xong rồi đây ạ! Chúc hai bạn tối nay thật vui vẻ!', 'Both drinks are ready! Hope you two have a great evening!'],
        ['A', '来，干杯！庆祝你这个月工作顺利，拿到好成绩！', 'Lái, gānbēi! Qìngzhù nǐ zhège yuè gōngzuò shùnlì, nádào hǎo chéngjì!', 'Nào, cạn ly! Chúc mừng tháng này cậu làm việc suôn sẻ, đạt kết quả tốt!', 'Cheers! Celebrating your smooth month and great results at work!'],
        ['A', '这里的乐队唱得真好听！不过我有点儿微醺了，今天先喝这一杯吧。', 'Zhèlǐ de yuèduì chàng de zhēn hǎotīng! Búguò wǒ yǒudiǎnr wēixūn le, jīntiān xiān hē zhè yì bēi ba.', 'Ban nhạc ở đây hát hay thật! Nhưng mình hơi ngà ngà rồi, hôm nay uống 1 ly thôi nhé.', 'The live band sounds awesome! I’m a bit tipsy though, just one drink tonight.'],
        ['B', '好的，安全第一！买单这边扫码就行，晚上回家注意安全！', 'Hǎo de, ānquán dì-yī! Mǎidān zhèbiān sǎomǎ jiù xíng, wǎnshang huí jiā zhùyì ānquán!', 'Vâng, an toàn là trên hết! Quét mã thanh toán bên này, tối về cẩn thận nhé!', 'Safety first! You can scan here to pay, get home safely tonight!']
      ]
    ],
    [
      'diet', 'food', '🥗', 'Ăn Chay, Dị Ứng & Kiêng Khem', 'Vegetarian & Allergies',
      { A: ['👤 Khách', '👤 Diner'], B: ['🧑‍🍳 Phục vụ', '🧑‍🍳 Server'] },
      [
        ['A', '你好，点菜之前我想先说明一下，我的饮食有一些忌口。', 'Nǐ hǎo, diǎncài zhīqián wǒ xiǎng xiān shuōmíng yíxià, wǒ de yǐnshí yǒu yìxiē jìkǒu.', 'Chào bạn, trước khi gọi món tôi muốn báo trước là tôi có vài thứ cần kiêng.', 'Hi, before ordering I’d like to mention I have some dietary restrictions.'],
        ['B', '好的您请说，我会专门帮您备注给后厨。', 'Hǎo de nín qǐng shuō, wǒ huì zhuānmén bāng nín bèizhù gěi hòuchú.', 'Vâng mời bạn nói ạ, tôi sẽ ghi chú kỹ gửi thẳng xuống bếp.', 'Of course, please tell me and I’ll add a special note for the kitchen.'],
        ['A', '首先，我对花生和海鲜严重过敏，菜里千万不能放虾或花生油。', 'Shǒuxiān, wǒ duì huāshēng hé hǎixiān yánzhòng guòmǐn, cài lǐ qiānwàn bù néng fàng xiā huò huāshēngyóu.', 'Đầu tiên, tôi dị ứng nặng đậu phộng và hải sản, tuyệt đối không cho tôm hay dầu phộng.', 'First, I’m severely allergic to peanuts and seafood—no shrimp or peanut oil at all.'],
        ['B', '明白！我们后厨默认用玉米油，我一定提醒厨师彻底清洗锅具。', 'Míngbai! Wǒmen hòuchú mòrèn yòng yùmǐyóu, wǒ yídìng tíxǐng chúshī chèdǐ qīngxǐ guōjù.', 'Đã hiểu ạ! Bếp mặc định dùng dầu bắp, tôi sẽ nhắc đầu bếp rửa sạch chảo trước khi nấu.', 'Understood! We use corn oil by default, and I’ll remind the chef to wash the wok thoroughly.'],
        ['A', '另外，我朋友是吃全素的，不吃任何肉类和鸡蛋。', 'Lìngwài, wǒ péngyou shì chī quánsù de, bù chī rènhé ròulèi hé jīdàn.', 'Ngoài ra bạn tôi ăn thuần chay, không ăn bất kỳ loại thịt hay trứng nào.', 'Also, my friend is strictly vegan—no meat or eggs whatsoever.'],
        ['B', '请问这道麻婆豆腐和菌菇汤，你们是用猪骨头熬的还是纯素的？', 'Qǐngwèn zhè dào Mápó dòufu hé jūngūtāng, nǐmen shì yòng zhūgǔtou áo de háishi chúnsù de?', 'Cho hỏi món đậu phụ Tứ Xuyên và canh nấm này nấu từ xương heo hay thuần chay?', 'Are the Mapo tofu and mushroom soup made with pork broth or pure vegan?'],
        ['B', '麻婆豆腐里有牛肉末，但可以帮您做成纯素的；菌菇汤本来就是纯素清汤。', 'Mápó dòufu lǐ yǒu niúròumò, dàn kěyǐ bāng nín zuò chéng chúnsù de; jūngūtāng běnlái jiù shì chúnsù qīngtāng.', 'Đậu phụ Tứ Xuyên có thịt bò băm nhưng bếp làm thuần chay được; còn canh nấm vốn là canh chay rồi.', 'Mapo tofu normally has minced beef but we can make it vegan; the mushroom soup is already vegan.'],
        ['A', '太好了！那我们要纯素麻婆豆腐、菌菇汤，再给我点一份鸡胸肉沙拉。', 'Tài hǎo le! Nà wǒmen yào chúnsù Mápó dòufu, jūngūtāng, zài gěi wǒ diǎn yí fèn jīxiōngròu shālā.', 'Hay quá! Vậy lấy đậu phụ chay, canh nấm, và thêm cho tôi 1 phần salad ức gà.', 'Awesome! Vegan Mapo tofu, mushroom soup, and a chicken breast salad for me.'],
        ['B', '好的，您正在健身减脂吗？沙拉酱需要单独放旁边吗？', 'Hǎo de, nín zhèngzài jiànshēn jiǎnzhī ma? Shālājiàng xūyào dāndú fàng pángbiān ma?', 'Vâng, bạn đang tập gym giảm mỡ phải không? Sốt salad để riêng ra chén nhỏ nhé?', 'Got it, are you cutting/working out? Should we put the dressing on the side?'],
        ['A', '对对，沙拉酱单放！而且所有热菜麻烦少油、少盐、不要放味精。', 'Duì duì, shālājiàng dān fàng! Érqiě suǒyǒu rècài máfan shǎo yóu, shǎo yán, búyào fàng wèijīng.', 'Đúng rồi, sốt để riêng nhé! Với các món nóng làm ít dầu, ít muối và không bột ngọt giúp tôi.', 'Yes, dressing on the side! And please make all hot dishes low oil, low salt, no MSG.'],
        ['B', '我都一字不漏记下来了，马上去跟厨师长当面确认！', 'Wǒ dōu yízì búlòu jì xiàlái le, mǎshàng qù gēn chúshīzhǎng dāngmiàn quèrèn!', 'Tôi đã ghi chép không sót chữ nào, tôi xuống xác nhận trực tiếp với bếp trưởng ngay!', 'I wrote down every detail and will confirm directly with the head chef right now!'],
        ['A', '非常感谢你这么认真细心，这样我们吃起来就完全放心了！', 'Fēicháng gǎnxiè nǐ zhème rènzhēn xìxīn, zhèyàng wǒmen chī qǐlái jiù wánquán fàngxīn le!', 'Cảm ơn bạn rất nhiều vì chu đáo cẩn thận thế này, ăn vậy mới hoàn toàn yên tâm!', 'Thank you so much for being so attentive, now we can dine with total peace of mind!']
      ]
    ]
  ];

  PACK1.forEach((tp) => {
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
