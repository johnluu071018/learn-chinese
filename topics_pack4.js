// ===== REAL-LIFE TOPICS PACK 4 - v3.2 (10 COHESIVE DIALOGUES: TRAVEL & HOTELS - 113 TURNS) =====
(function () {
  window.LIFE_TOPICS_BANK = window.LIFE_TOPICS_BANK || [];

  // Format: [id, cat, icon, viTitle, enTitle, { A: [viRole, enRole], B: [viRole, enRole] }, [[side, zh, py, vi, en], ...]]
  const PACK4 = [
    [
      'hotel_checkin', 'travel', '🏨', 'Nhận Phòng Khách Sạn', 'Hotel Check-in',
      { A: ['👤 Khách', '👤 Guest'], B: ['🧑‍💼 Lễ tân', '🧑‍💼 Receptionist'] },
      [
        ['B', '您好，欢迎入住云景酒店！请问您提前预订了吗？', 'Nín hǎo, huānyíng rùzhù Yúnjǐng Jiǔdiàn! Qǐngwèn nín tíqián yùdìng le ma?', 'Xin chào, chào mừng đến khách sạn Vân Cảnh! Bạn đã đặt phòng trước chưa ạ?', 'Hello, welcome to Cloudview Hotel! Do you have a reservation?'],
        ['A', '你好，我在网上订了一间大床房，住三晚，预订姓名是刘明。', 'Nǐ hǎo, wǒ zài wǎngshàng dìng le yì jiān dàchuángfáng, zhù sān wǎn, yùdìng xìngmíng shì Liú Míng.', 'Chào bạn, tôi đặt 1 phòng giường lớn qua mạng, ở 3 đêm, tên đặt phòng là Lưu Minh.', 'Hi, I booked a king room online for three nights under the name Liu Ming.'],
        ['B', '查到了！请出示一下您的护照或身份证，我为您办理登记。', 'Chádào le! Qǐng chūshì yíxià nín de hùzhào huò shēnfènzhèng, wǒ wèi nín bànlǐ dēngjì.', 'Thấy rồi ạ! Mời bạn xuất trình hộ chiếu hoặc căn cước để tôi làm thủ tục đăng ký.', 'Found it! Please show your passport or ID so I can check you in.'],
        ['A', '这是我的护照。请问能帮我安排一间高楼层、比较安静的无烟房吗？', 'Zhè shì wǒ de hùzhào. Qǐngwèn néng bāng wǒ ānpái yì jiān gāolóucéng, bǐjiào ānjìng de wúyānfáng ma?', 'Hộ chiếu của tôi đây. Bạn xếp giúp tôi phòng tầng cao, yên tĩnh và không hút thuốc nhé?', 'Here’s my passport. Could you arrange a quiet, non-smoking room on a high floor?'],
        ['B', '没问题！正好十二楼有一间朝花园的无烟大床房，非常安静。', 'Méi wèntí! Zhènghǎo shí’èr lóu yǒu yì jiān cháo huāyuán de wúyān dàchuángfáng, fēicháng ānjìng.', 'Được ngay ạ! Vừa hay tầng 12 có 1 phòng không hút thuốc hướng ra vườn, cực kỳ yên tĩnh.', 'No problem! We have a non-smoking king room on the 12th floor facing the garden—very quiet.'],
        ['A', '太好了！请问房费我在网上已经付过，这里还需要交押金吗？', 'Tài hǎo le! Qǐngwèn fángfèi wǒ zài wǎngshàng yǐjīng fù guo, zhèlǐ hái xūyào jiāo yājīn ma?', 'Tuyệt quá! Tiền phòng tôi trả trên mạng rồi, tới đây có cần đặt cọc thêm không?', 'Great! I already paid online—do I still need to pay a deposit here?'],
        ['B', '需要刷五百元预授权作为押金，退房时确认没消费会原路退还。', 'Xūyào shuā wǔbǎi yuán yùshòuquán zuòwéi yājīn, tuìfáng shí quèrèn méi xiāofèi huì yuánlù tuìhuán.', 'Cần giữ cọc 500 tệ, lúc trả phòng kiểm tra không phát sinh phí sẽ hoàn nguyên lại ạ.', 'We take a 500-yuan deposit hold, refunded in full upon checkout if there are no charges.'],
        ['A', '好的，用信用卡刷吧。请问我的订单包含双人早餐吗？', 'Hǎo de, yòng xìnyòngkǎ shuā ba. Qǐngwèn wǒ de dìngdān bāohán shuāngrén zǎocān ma?', 'Vâng, quẹt thẻ tín dụng nhé. Cho hỏi đơn phòng của tôi có gồm bữa sáng 2 người không?', 'Okay, put it on my credit card. Does my booking include breakfast for two?'],
        ['B', '包含的！自助早餐在二楼餐厅，时间是早上七点到十点。', 'Bāohán de! Zìzhù zǎocān zài èr lóu cāntīng, shíjiān shì zǎoshang qī diǎn dào shí diǎn.', 'Có bao gồm ạ! Buffet sáng ở nhà hàng tầng 2, phục vụ từ 7 giờ đến 10 giờ sáng.', 'Yes! Buffet breakfast is on the 2nd floor from 7:00 to 10:00 AM.'],
        ['A', '请问房间里的Wi-Fi怎么连接？健身房在几楼？', 'Qǐngwèn fángjiān lǐ de Wi-Fi zěnme liánjiē? Jiànshēnfáng zài jǐ lóu?', 'Cho hỏi Wi-Fi trong phòng kết nối thế nào? Phòng gym ở tầng mấy ạ?', 'How do I connect to the room Wi-Fi? And which floor is the gym on?'],
        ['B', '房卡套上印着Wi-Fi账号和密码，健身房在五楼，刷房卡就能免费进去。', 'Fángkǎtào shàng yìnzhe Wi-Fi zhànghào hé mìmǎ, jiànshēnfáng zài wǔ lóu, shuā fángkǎ jiù néng miǎnfèi jìnqù.', 'Tên và mật khẩu Wi-Fi in trên bìa thẻ phòng ạ, phòng gym ở tầng 5, quẹt thẻ vào miễn phí.', 'Wi-Fi details are on the keycard sleeve; the gym is on Floor 5, free with your keycard.'],
        ['A', '手续都办好了！谢谢你，我先上楼放行李。', 'Shǒuxù dōu bàn hǎo le! Xièxie nǐ, wǒ xiān shànglóu fàng xíngli.', 'Thủ tục xong hết rồi! Cảm ơn bạn, tôi lên phòng cất hành lý trước đây.', 'All checked in! Thank you, I’ll head upstairs to drop off my bags.']
      ]
    ],
    [
      'room_service', 'travel', '🛎️', 'Dịch Vụ Phòng & Báo Sự Cố', 'Room Service & Room Issues',
      { A: ['👤 Khách (gọi nội bộ)', '👤 Guest'], B: ['🛎️ Bộ phận buồng phòng', '🛎️ Housekeeping'] },
      [
        ['B', '您好，这里是客房服务中心，请问有什么可以帮您？', 'Nín hǎo, zhèlǐ shì kèfáng fúwù zhōngxīn, qǐngwèn yǒu shénme kěyǐ bāng nín?', 'Xin chào, đây là bộ phận dịch vụ phòng, tôi có thể giúp gì cho quý khách?', 'Hello, Guest Services speaking—how may I assist you?'],
        ['A', '你好，我是1208房间的客人。刚才发现空调一直吹热风，降不下温来。', 'Nǐ hǎo, wǒ shì yī èr líng bā fángjiān de kèrén. Gāngcái fāxiàn kōngtiáo yìzhí chuī rèfēng, jiàng bu xià wēn lái.', 'Chào bạn, tôi là khách phòng 1208. Vừa phát hiện điều hòa cứ thổi gió nóng, không mát được.', 'Hi, this is Room 1208. The AC keeps blowing warm air and won’t cool down.'],
        ['B', '非常抱歉！请问您把控制面板调到制冷模式了吗？', 'Fēicháng bàoqiàn! Qǐngwèn nín bǎ kòngzhì miànbǎn tiáo dào zhìlěng móshì le ma?', 'Thành thật xin lỗi! Bạn đã chuyển bảng điều khiển sang chế độ làm lạnh chưa ạ?', 'So sorry about that! Have you switched the control panel to cooling mode?'],
        ['A', '调到雪花标志的制冷模式了，设的二十度，但吹了十分钟还是很闷热。', 'Tiáo dào xuěhuā biāozhì de zhìlěng móshì le, shè de èrshí dù, dàn chuī le shí fēnzhōng háishi hěn mēnrè.', 'Tôi chỉnh biểu tượng bông tuyết 20 độ rồi, nhưng thổi 10 phút vẫn nóng hầm hập.', 'Yes, it’s on the snowflake icon at 20 degrees, yet it’s still stuffy after ten minutes.'],
        ['B', '明白了，我马上派工程部师傅上去检修，大概五分钟到您门口。', 'Míngbai le, wǒ mǎshàng pài gōngchéngbù shīfu shàngqù jiǎnxiū, dàgài wǔ fēnzhōng dào nín ménkǒu.', 'Đã rõ, tôi cử thợ kỹ thuật lên kiểm tra ngay, khoảng 5 phút nữa tới cửa phòng bạn.', 'Understood, I’ll send a technician right up—he’ll be at your door in about five minutes.'],
        ['A', '好的谢谢！另外能顺便多送两条干净浴巾和两瓶矿泉水上来吗？', 'Hǎo de xièxie! Lìngwài néng shùnbiàn duō sòng liǎng tiáo gānjìng yùjīn hé liǎng píng kuàngquánshuǐ shànglái ma?', 'Vâng cảm ơn! Tiện cho tôi xin thêm 2 khăn tắm sạch và 2 chai nước suối được không?', 'Thanks! Could you also send up two extra clean bath towels and two bottles of water?'],
        ['B', '没问题，这些都是免费的。请问还需要换一个软一点儿的枕头吗？', 'Méi wèntí, zhèxiē dōu shì miǎnfèi de. Qǐngwèn hái xūyào huàn yí ge ruǎn yìdiǎnr de zhěntou ma?', 'Được ngay ạ, tất cả đều miễn phí. Bạn có cần đổi thêm gối mềm hơn không?', 'No problem, all complimentary. Would you also like a softer pillow?'],
        ['A', '哇，有荞麦枕或者矮一点儿的枕头吗？现在的枕头稍微有点儿高。', 'Wa, yǒu qiáomàizhěn huòzhě ǎi yìdiǎnr de zhěntou ma? Xiànzài de zhěntou shāowēi yǒudiǎnr gāo.', 'Ồ, khách sạn có gối thấp hơn không? Cái gối hiện tại hơi cao so với tôi.', 'Oh, do you have a buckwheat or lower pillow? The current one is a bit too high.'],
        ['B', '有的！我们有低矮记忆棉枕头，我让服务员一起给您送上去。', 'Yǒu de! Wǒmen yǒu dī’ǎi jìyìmián zhěntou, wǒ ràng fúwùyuán yìqǐ gěi nín sòng shàngqù.', 'Có ạ! Bên tôi có gối cao su non dáng thấp, tôi bảo nhân viên mang lên cùng luôn.', 'Yes! We have low memory-foam pillows—I’ll have staff bring one up together.'],
        ['A', '对了，万一空调一时修不好，我们可以换一间同房型的房间吗？', 'Duìle, wànyī kōngtiáo yìshí xiū bu hǎo, wǒmen kěyǐ huàn yì jiān tóng fángxíng de fángjiān ma?', 'À lỡ điều hòa không sửa ngay được thì tôi đổi sang phòng khác cùng hạng được không?', 'By the way, if the AC can’t be fixed quickly, could we move to another room of the same type?'],
        ['B', '当然可以！如果师傅检查需要长时间维修，我们立刻免费为您换房。', 'Dāngrán kěyǐ! Rúguǒ shīfu jiǎnchá xūyào cháng shíjiān wéixiū, wǒmen lìkè miǎnfèi wèi nín huànfáng.', 'Chắc chắn rồi ạ! Nếu thợ báo cần sửa lâu, chúng tôi đổi phòng miễn phí ngay cho bạn.', 'Of course! If it needs major repair, we’ll switch your room immediately at no charge.']
      ]
    ],
    [
      'hotel_checkout', 'travel', '🧳', 'Trả Phòng & Gửi Hành Lý', 'Check-out & Luggage Storage',
      { A: ['👤 Khách', '👤 Guest'], B: ['🧑‍💼 Lễ tân', '🧑‍💼 Receptionist'] },
      [
        ['A', '你好，我是1208房间的客人，我现在来办理退房手续。', 'Nǐ hǎo, wǒ shì yī èr líng bā fángjiān de kèrén, wǒ xiànzài lái bànlǐ tuìfáng shǒuxù.', 'Chào bạn, tôi là khách phòng 1208, giờ tôi muốn làm thủ tục trả phòng.', 'Hi, I’m checking out of Room 1208 now.'],
        ['B', '您好！请把两张房卡给我。请问房间里的迷你吧饮料有消费吗？', 'Nín hǎo! Qǐng bǎ liǎng zhāng fángkǎ gěi wǒ. Qǐngwèn fángjiān lǐ de míníbā yǐnliào yǒu xiāofèi ma?', 'Xin chào! Cho tôi xin lại 2 thẻ phòng ạ. Bạn có dùng đồ uống trong tủ lạnh mini không?', 'Hello! May I have both keycards? Did you use anything from the minibar?'],
        ['A', '只喝了免费的矿泉水，迷你吧里的收费饮料都没动过。', 'Zhǐ hē le miǎnfèi de kuàngquánshuǐ, míníbā lǐ de shōufèi yǐnliào dōu méi dòng guo.', 'Tôi chỉ uống nước suối miễn phí thôi, đồ tính phí trong tủ mini không đụng vào.', 'Only the complimentary water—I didn’t touch any paid minibar items.'],
        ['B', '好的，我通知楼层查房确认一下，大概一分钟。这三天住得还满意吗？', 'Hǎo de, wǒ tōngzhī lóucéng cháfáng quèrèn yíxià, dàgài yì fēnzhōng. Zhè sān tiān zhù de hái mǎnyì ma?', 'Vâng, tôi báo tầng kiểm phòng xác nhận khoảng 1 phút nhé. Ba ngày qua bạn ở có hài lòng không?', 'Great, I’ll have housekeeping do a quick 1-minute check. How was your stay over these three days?'],
        ['A', '非常满意，房间很干净，早餐也丰盛！麻烦帮我开一张电子发票。', 'Fēicháng mǎnyì, fángjiān hěn gānjìng, zǎocān yě fēngshèng! Máfan bāng wǒ kāi yì zhāng diànzǐ fāpiào.', 'Rất hài lòng, phòng sạch sẽ mà bữa sáng cũng đa dạng! Xuất giúp tôi hóa đơn điện tử nhé.', 'Very satisfied—clean room and great breakfast! Could you issue an e-invoice for me?'],
        ['B', '没问题，您扫一下台面上的开票二维码，填好抬头和邮箱就会自动发送。', 'Méi wèntí, nín sǎo yíxià táimiàn shàng de kāipiào èrwéimǎ, tiánhǎo táitóu hé yóuxiāng jiù huì zìdòng fāsòng.', 'Được ạ, bạn quét mã xuất hóa đơn trên quầy, điền tên công ty và email là hệ thống tự gửi.', 'Sure, scan the invoice QR on the counter, enter your details and email, and it’ll send automatically.'],
        ['B', '查房确认没问题了！五百元押金预授权我已经帮您撤销，几天内会解除冻结。', 'Cháfáng quèrèn méi wèntí le! Wǔbǎi yuán yājīn yùshòuquán wǒ yǐjīng bāng nín chèxiāo, jǐ tiān nèi huì jiěchú dòngjié.', 'Kiểm phòng xong không có vấn đề gì! Tôi đã hủy giữ cọc 500 tệ, vài ngày tới thẻ sẽ tự mở khóa hạn mức.', 'Room check is clear! I’ve released the 500-yuan deposit hold—it’ll clear within a few days.'],
        ['A', '太好了！我的航班是晚上八点的，请问退房后可以把这两个箱子免费寄存到下午五点吗？', 'Tài hǎo le! Wǒ de hángbān shì wǎnshang bā diǎn de, qǐngwèn tuìfáng hòu kěyǐ bǎ zhè liǎng ge xiāngzi miǎnfèi jìcún dào xiàwǔ wǔ diǎn ma?', 'Tuyệt quá! Chuyến bay tôi lúc 8h tối, trả phòng xong tôi gửi nhờ 2 vali miễn phí đến 5h chiều được không?', 'Great! My flight is at 8 PM—can I store these two suitcases here for free until 5 PM?'],
        ['B', '当然可以！请把行李推到礼宾部这边，这是您的行李寄存牌，取的时候出示就行。', 'Dāngrán kěyǐ! Qǐng bǎ xíngli tuī dào lǐbīnbù zhèbiān, zhè shì nín de xíngli jìcúnpái, qǔ de shíhou chūshì jiù xíng.', 'Hoàn toàn được ạ! Mời đẩy vali qua quầy hành lý bên này, đây là thẻ gửi đồ, lúc lấy bạn đưa ra nhé.', 'Of course! Roll them over to the bell desk; here’s your claim tag to show when picking them up.'],
        ['A', '另外请问下午五点从酒店打车去机场，大概需要多久？堵车吗？', 'Lìngwài qǐngwèn xiàwǔ wǔ diǎn cóng jiǔdiàn dǎchē qù jīchǎng, dàgài xūyào duō jiǔ? Dǔchē ma?', 'Ngoài ra 5h chiều đi taxi từ khách sạn ra sân bay mất bao lâu, có hay kẹt xe không?', 'Also, how long is a taxi to the airport at 5 PM? Is there rush-hour traffic?'],
        ['B', '五点正好赶上晚高峰，大概要五十分钟。您回来取行李时我可以帮您提前叫车！', 'Wǔ diǎn zhènghǎo gǎnshàng wǎngāofēng, dàgài yào wǔshí fēnzhōng. Nín huílái qǔ xíngli shí wǒ kěyǐ bāng nín tíqián jiàochē!', '5 giờ đúng giờ cao điểm, đi khoảng 50 phút ạ. Khi quay lại lấy đồ tôi đặt xe trước giúp bạn nhé!', '5 PM hits evening rush hour, so about 50 minutes. I can call a cab for you when you return!']
      ]
    ],
    [
      'buy_tickets', 'travel', '🎟️', 'Mua Vé Điểm Tham Quan', 'Buying Attraction Tickets',
      { A: ['👤 Du khách', '👤 Tourist'], B: ['🧑‍💼 Nhân viên bán vé', '🧑‍💼 Ticket Clerk'] },
      [
        ['A', '你好，请问今天还能买到古镇景区的现场门票吗？', 'Nǐ hǎo, qǐngwèn jīntiān hái néng mǎidào Gǔzhèn jǐngqū de xiànchǎng ménpiào ma?', 'Chào bạn, hôm nay còn mua được vé vào cổng khu Phố Cổ tại quầy không?', 'Hi, can I still buy on-site tickets for the Ancient Town scenic area today?'],
        ['B', '还可以的！请问你们几位？要买单景点票还是联票？', 'Hái kěyǐ de! Qǐngwèn nǐmen jǐ wèi? Yào mǎi dān jǐngdiǎn piào háishi liánpiào?', 'Vẫn còn ạ! Đoàn mình mấy người? Bạn mua vé lẻ hay vé combo toàn khu?', 'Yes, still available! How many in your group? Single ticket or combo pass?'],
        ['A', '我们两大一小，孩子今年七岁。请问联票和单票有什么区别？', 'Wǒmen liǎng dà yì xiǎo, háizi jīnnián qī suì. Qǐngwèn liánpiào hé dānpiào yǒu shénme qūbié?', 'Nhà tôi 2 người lớn 1 trẻ em, bé 7 tuổi. Cho hỏi vé combo khác vé lẻ ở điểm nào?', 'Two adults and one 7-year-old child. What’s the difference between the combo and single ticket?'],
        ['B', '普通门票八十元只含古街区；一百二十元联票还包含五个历史展馆和一次游船！', 'Pǔtōng ménpiào bāshí yuán zhǐ hán gǔjiēqū; yìbǎi èrshí yuán liánpiào hái bāohán wǔ ge lìshǐ zhǎnguǎn hé yí cì yóuchuán!', 'Vé thường 80 tệ chỉ đi phố cổ; vé combo 120 tệ gồm thêm 5 nhà trưng bày lịch sử và 1 lượt đi thuyền!', 'Regular is 80 yuan for the streets only; the 120-yuan combo adds five historic halls and a boat ride!'],
        ['A', '听起来联票划算多了！请问七岁的儿童有半价优惠吗？', 'Tīng qǐlái liánpiào huásuàn duō le! Qǐngwèn qī suì de értóng yǒu bànjià yōuhuì ma?', 'Nghe vé combo hời hơn hẳn! Trẻ em 7 tuổi có được giảm nửa giá không bạn?', 'The combo sounds much better! Do 7-year-olds get a half-price discount?'],
        ['B', '身高一米二以下免票，超过一米二、十八岁以下享受半价优惠，联票只要六十元。', 'Shēngāo yì mǐ èr yǐxià miǎnpiào, chāoguò yì mǐ èr, shíbā suì yǐxià xiǎngshòu bànjià yōuhuì, liánpiào zhǐ yào liùshí yuán.', 'Dưới 1m2 miễn phí, trên 1m2 và dưới 18 tuổi giảm 50%, vé combo chỉ 60 tệ thôi ạ.', 'Under 1.2m is free; over 1.2m and under 18 gets half off, so just 60 yuan for the combo.'],
        ['A', '太好了，那就买两张成人联票、一张儿童联票！请问有纸质景区地图吗？', 'Tài hǎo le, nà jiù mǎi liǎng zhāng chéngrén liánpiào, yì zhāng értóng liánpiào! Qǐngwèn yǒu zhǐzhì jǐngqū dìtú ma?', 'Tốt quá, vậy cho tôi 2 vé combo người lớn và 1 vé trẻ em! Có bản đồ giấy khu du lịch không?', 'Great, two adult combos and one child combo! Do you have a paper map of the park?'],
        ['B', '有的，免费赠送一份中英文导览图。一共三百元，支持扫码支付。', 'Yǒu de, miǎnfèi zèngsòng yí fèn Zhōng-Yīngwén dǎolǎntú. Yígòng sānbǎi yuán, zhīchí sǎomǎ zhīfù.', 'Có ạ, tặng miễn phí 1 bản đồ song ngữ Trung–Anh. Tổng cộng 300 tệ, bạn quét mã nhé.', 'Yes, a free bilingual map is included. Total is 300 yuan, scan to pay.'],
        ['A', '付好了！请问联票里的游船码头在哪里？晚上几点停航？', 'Fù hǎo le! Qǐngwèn liánpiào lǐ de yóuchuán mǎtóu zài nǎlǐ? Wǎnshang jǐ diǎn tíngháng?', 'Thanh toán xong rồi! Bến thuyền trong vé combo ở đâu và mấy giờ tối thì nghỉ chạy ạ?', 'Paid! Where is the boat pier for the combo, and what time is the last boat?'],
        ['B', '进门直走过石桥就是码头，末班船是晚上八点半，建议傍晚坐船看夜景最美！', 'Jìnmén zhízǒu guò shíqiáo jiù shì mǎtóu, mòbānchuán shì wǎnshang bā diǎn bàn, jiànyì bàngwǎn zuòchuán kàn yèjǐng zuì měi!', 'Vào cổng đi thẳng qua cầu đá là tới bến, chuyến cuối 8h30 tối, đi lúc chạng vạng ngắm đèn đêm đẹp nhất!', 'Go straight past the stone bridge; last boat is 8:30 PM—dusk is the prettiest time for night lights!'],
        ['A', '好建议！对了，门票当天可以多次进出景区吗？', 'Hǎo jiànyì! Duìle, ménpiào dāngtiān kěyǐ duō cì jìnchū jǐngqū ma?', 'Gợi ý hay quá! À vé này trong ngày có ra vào cổng nhiều lần được không?', 'Great tip! By the way, does this ticket allow re-entry on the same day?']
      ]
    ],
    [
      'take_photos', 'travel', '📸', 'Du Lịch & Nhờ Chụp Ảnh', 'Travel & Asking for Photos',
      { A: ['👤 Du khách', '👤 Tourist'], B: ['🧑 Người qua đường', '🧑 Fellow Traveler'] },
      [
        ['A', '你好，不好意思打扰一下！请问能帮我们一家三口拍张合影吗？', 'Nǐ hǎo, bù hǎoyìsi dǎrǎo yíxià! Qǐngwèn néng bāng wǒmen yìjiā sānkǒu pāi zhāng héyǐng ma?', 'Chào bạn, xin lỗi làm phiền chút! Bạn chụp giúp gia đình 3 người tụi mình một tấm ảnh nhé?', 'Hi, excuse me! Could you help take a family photo of the three of us?'],
        ['B', '当然没问题！把手机给我吧，你们想把后面那座古塔一起拍进去吗？', 'Dāngrán méi wèntí! Bǎ shǒujī gěi wǒ ba, nǐmen xiǎng bǎ hòumiàn nà zuò gǔtǎ yìqǐ pāi jìnqù ma?', 'Được chứ! Đưa điện thoại đây, các bạn muốn lấy luôn tòa tháp cổ phía sau đúng không?', 'Of course! Hand me your phone—do you want that ancient pagoda in the background too?'],
        ['A', '对对，麻烦用竖屏拍，把整座塔尖和人全身都拍进去！', 'Duì duì, máfan yòng shùpíng pāi, bǎ zhěng zuò tǎjiān hé rén quánshēn dōu pāi jìnqù!', 'Đúng rồi, phiền bạn chụp dọc nhé, lấy trọn cả đỉnh tháp và toàn thân luôn!', 'Yes, please shoot vertically and fit the whole pagoda spire and our full bodies in!'],
        ['B', '好，那我稍微往后退两步，手机放低一点儿拍显得腿长。', 'Hǎo, nà wǒ shāowēi wǎng hòu tuì liǎng bù, shǒujī fàng dī yìdiǎnr pāi xiǎnde tuǐ cháng.', 'Ok, tôi lùi lại hai bước, hạ góc máy thấp chút chụp cho dáng cao ráo nhé.', 'Got it, I’ll step back a couple paces and angle slightly up to make you look taller.'],
        ['A', '哇，你太专业了！只要按屏幕下面那个白色圆圈就行，麻烦连拍几张！', 'Wa, nǐ tài zhuānyè le! Zhǐyào àn píngmù xiàmiàn nàge báisè yuánquān jiù xíng, máfan liánpāi jǐ zhāng!', 'Ồ bạn chụp có tâm quá! Cứ bấm vòng tròn trắng dưới màn hình, nháy giúp vài tấm nhé!', 'Whoa, you’re a pro! Just tap the white circle at the bottom—please take a few shots!'],
        ['B', '准备好了吗？小朋友看镜头，笑开心一点儿！三、二、一，茄子！', 'Zhǔnbèi hǎo le ma? Xiǎopéngyou kàn jìngtóu, xiào kāixīn yìdiǎnr! Sān, èr, yī, qiézi!', 'Sẵn sàng chưa nào? Bé nhìn ống kính cười tươi lên nhé! 3, 2, 1, cười nào!', 'Ready? Little one, look at the lens and give a big smile! Three, two, one, cheese!'],
        ['B', '我顺便还给你们横屏拍了两张，你过来看一下满不满意？', 'Wǒ shùnbiàn hái gěi nǐmen héngpíng pāi le liǎng zhāng, nǐ guòlái kàn yíxià mǎn bu mǎnyì?', 'Mình tiện tay chụp thêm hai tấm ngang nữa, bạn qua xem có ưng không nhé?', 'I snapped two horizontal ones too—come check if you like them!'],
        ['A', '天哪，构图太美了，光线也正好，表情一张都没闭眼！', 'Tiān na, gòutú tài měi le, guāngxiàn yě zhènghǎo, biǎoqíng yì zhāng dōu méi bìyǎn!', 'Trời ơi bố cục đẹp quá, ánh sáng chuẩn mà không tấm nào bị nhắm mắt luôn!', 'Oh wow, gorgeous framing, great lighting, and nobody blinked!'],
        ['B', '你们满意就好，这边的风景确实怎么拍都出片！', 'Nǐmen mǎnyì jiù hǎo, zhèbiān de fēngjǐng quèshí zěnme pāi dōu chūpiàn!', 'Các bạn thích là vui rồi, cảnh ở đây đúng là đứng góc nào chụp cũng đẹp!', 'Glad you like them—the scenery here looks great from every angle!'],
        ['A', '需要我也帮你和你的朋友拍几张合影吗？', 'Xūyào wǒ yě bāng nǐ hé nǐ de péngyou pāi jǐ zhāng héyǐng ma?', 'Bạn có cần mình chụp giúp bạn với bạn bè vài tấm lại không?', 'Would you like me to take a few photos of you and your friends in return?'],
        ['B', '太好啦，正好我们也缺一张合照！谢谢你们，旅途愉快！', 'Tài hǎo la, zhènghǎo wǒmen yě quē yì zhāng hézhào! Xièxie nǐmen, lǚtú yúkuài!', 'Tuyệt quá, bọn mình cũng đang thiếu một tấm chụp chung! Cảm ơn nhé, đi chơi vui vẻ!', 'That’d be awesome, we needed a group shot too! Thanks and enjoy your trip!']
      ]
    ],
    [
      'opening_hours', 'travel', '🏛️', 'Bảo Tàng & Giờ Mở Cửa', 'Museums & Opening Hours',
      { A: ['👤 Khách tham quan', '👤 Visitor'], B: ['🧑‍💼 Quầy hướng dẫn', '🧑‍💼 Info Desk'] },
      [
        ['A', '您好，请问今天历史博物馆开馆到晚上几点？', 'Nín hǎo, qǐngwèn jīntiān lìshǐ bówùguǎn kāiguǎn dào wǎnshang jǐ diǎn?', 'Chào bạn, cho hỏi hôm nay bảo tàng lịch sử mở cửa đến mấy giờ tối ạ?', 'Hello, what time does the History Museum stay open until today?'],
        ['B', '您好，我们平时下午五点闭馆，四点半停止入场；每周一例行闭馆维护。', 'Nín hǎo, wǒmen píngshí xiàwǔ wǔ diǎn bìguǎn, sì diǎn bàn tíngzhǐ rùchǎng; měi zhōuyī lìxíng bìguǎn wéihù.', 'Chào bạn, bình thường 5h chiều đóng cửa, 4h30 ngừng nhận khách; thứ Hai hằng tuần nghỉ bảo trì.', 'We close at 5:00 PM with last entry at 4:30 PM, and we’re closed every Monday.'],
        ['A', '幸好今天是周二！请问进去参观需要提前在手机上预约吗？', 'Xìnghǎo jīntiān shì zhōu’èr! Qǐngwèn jìnqù cānguān xūyào tíqián zài shǒujī shàng yùyuē ma?', 'May quá hôm nay thứ Ba! Vào tham quan có cần đặt lịch trước trên điện thoại không?', 'Good thing today’s Tuesday! Do I need an advance phone reservation to enter?'],
        ['B', '常设展馆免费开放，但需刷证件预约入场；如果您没预约，今天现场还有少量余票。', 'Chángshè zhǎnguǎn miǎnfèi kāifàng, dàn xū shuā zhèngjiàn yùyuē rùchǎng; rúguǒ nín méi yùyuē, jīntiān xiànchǎng hái yǒu shǎoliàng yúpiào.', 'Phòng trưng bày thường trực miễn phí nhưng cần đăng ký giấy tờ; nếu chưa đặt, hôm nay quầy còn ít suất.', 'Permanent halls are free with ID registration; if you didn’t book, we have a few walk-in slots today.'],
        ['A', '太棒了，请帮我登记一下！另外请问馆里可以租中文或英文的语音讲解器吗？', 'Tài bàng le, qǐng bāng wǒ dēngjì yíxià! Lìngwài qǐngwèn guǎn lǐ kěyǐ zū Zhōngwén huò Yīngwén de yǔyīn jiǎngjiěqì ma?', 'Hay quá, đăng ký giúp tôi nhé! Trong bảo tàng có cho thuê máy thuyết minh tiếng Trung hoặc Anh không?', 'Awesome, please register me! Also, can I rent a Chinese or English audio guide inside?'],
        ['B', '可以的，在右手边服务台租，一台二十元，押金一百元，还机器时退押金。', 'Kěyǐ de, zài yòushǒubiān fúwùtái zū, yì tái èrshí yuán, yājīn yìbǎi yuán, huán jīqì shí tuì yājīn.', 'Có ạ, thuê ở quầy bên phải, 20 tệ một máy, cọc 100 tệ trả lại khi trả máy.', 'Yes, at the desk on the right—20 yuan to rent with a 100-yuan refundable deposit.'],
        ['A', '请问展厅里面允许拍照吗？', 'Qǐngwèn zhǎntīng lǐmiàn yǔnxǔ pāizhào ma?', 'Cho hỏi trong phòng trưng bày có được phép chụp ảnh không ạ?', 'Is photography allowed inside the exhibition halls?'],
        ['B', '大部分展区可以拍照，但一定不要开闪光灯，也不要使用自拍杆和三脚架。', 'Dàbùfen zhǎnqū kěyǐ pāizhào, dàn yídìng búyào kāi shǎnguāngdēng, yě búyào shǐyòng zìpāigǎn hé sānjiǎojià.', 'Đa số khu vực được chụp, nhưng tuyệt đối tắt đèn flash và không dùng gậy tự sướng hay chân máy.', 'Allowed in most galleries, just no flash, selfie sticks, or tripods.'],
        ['A', '明白！请问哪个展厅的文物最值得一看？我大概有两个小时时间。', 'Míngbai! Qǐngwèn nǎge zhǎntīng de wénwù zuì zhídé yíkàn? Wǒ dàgài yǒu liǎng ge xiǎoshí shíjiān.', 'Hiểu rồi! Phòng nào có cổ vật đáng xem nhất ạ? Tôi có khoảng 2 tiếng tham quan.', 'Got it! Which gallery has the must-see artifacts? I have about two hours.'],
        ['B', '时间有限的话，强烈推荐二楼的青铜器馆和三楼的古代陶瓷特展，非常震撼！', 'Shíjiān yǒuxiàn de huà, qiángliè tuījiàn èr lóu de qīngtóngqìguǎn hé sān lóu de gǔdài táocí tèzhǎn, fēicháng zhènhàn!', 'Nếu thời gian có hạn, nhất định ghé phòng đồ đồng tầng 2 và triển lãm gốm cổ tầng 3, cực kỳ ấn tượng!', 'With limited time, definitely hit the Bronze Hall on Floor 2 and Ancient Ceramics on Floor 3!'],
        ['A', '另外馆里有免费寄存双肩包的柜子吗？背着有点儿沉。', 'Lìngwài guǎn lǐ yǒu miǎnfèi jìcún shuāngjiānbāo de guìzi ma? Bēizhe yǒudiǎnr chén.', 'À trong bảo tàng có tủ gửi balo miễn phí không? Đeo mãi hơi nặng vai.', 'Are there free lockers for backpacks? Mine is getting a bit heavy.']
      ]
    ],
    [
      'souvenirs', 'travel', '🎁', 'Mua Quà Lưu Niệm', 'Buying Souvenirs',
      { A: ['👤 Du khách', '👤 Tourist'], B: ['🧑‍💼 Chủ tiệm quà', '🧑‍💼 Gift Shop Owner'] },
      [
        ['B', '欢迎光临！我们店里都是本地特色手工艺品和伴手礼，随便挑随便看！', 'Huānyíng guānglín! Wǒmen diàn lǐ dōu shì běndì tèsè shǒugōngyìpǐn hé bànshǒulǐ, suíbiàn tiāo suíbiàn kàn!', 'Hoan nghênh! Tiệm toàn đồ thủ công đặc trưng và quà lưu niệm địa phương, cứ xem thoải mái!', 'Welcome! We carry local handicrafts and souvenirs—feel free to browse!'],
        ['A', '你好，我明天要回国了，想买点儿有当地特色的纪念品送给家人和同事。', 'Nǐ hǎo, wǒ míngtiān yào huíguó le, xiǎng mǎi diǎnr yǒu dāngdì tèsè de jìniànpǐn sònggěi jiārén hé tóngshì.', 'Chào bạn, ngày mai tôi bay về nước nên muốn mua ít quà đặc sản tặng gia đình và đồng nghiệp.', 'Hi, I’m flying home tomorrow and want local souvenirs for family and coworkers.'],
        ['B', '送同事推荐这种精装龙井茶叶礼盒和熊猫冰箱贴，轻便又体面！', 'Sòng tóngshì tuījiàn zhè zhǒng jīngzhuāng Lóngjǐng cháyè lǐhé hé xióngmāo bīngxiāngtiē, qīngbiàn yòu tǐmiàn!', 'Tặng đồng nghiệp nên chọn hộp trà Long Tỉnh nhỏ gọn và nam châm tủ lạnh gấu trúc, nhẹ mà lịch sự!', 'For coworkers, these Longjing tea gift tins and panda fridge magnets are light and classy!'],
        ['A', '冰箱贴做得好精致！请问这些冰箱贴怎么卖？买多有优惠吗？', 'Bīngxiāngtiē zuò de hǎo jīngzhì! Qǐngwèn zhèxiē bīngxiāngtiē zěnme mài? Mǎi duō yǒu yōuhuì ma?', 'Nam châm tủ lạnh làm tinh xảo quá! Bán thế nào vậy bạn, mua nhiều có giảm giá không?', 'The fridge magnets are so finely made! How much are they, any bulk discount?'],
        ['B', '单个二十五元，买五个送一个，可以随便混搭不同图案。', 'Dāngè èrshíwǔ yuán, mǎi wǔ ge sòng yí ge, kěyǐ suíbiàn hùndā bùtóng tú’àn.', 'Lẻ 25 tệ một cái, mua 5 tặng 1, bạn cứ phối lẫn các mẫu thoải mái nhé.', '25 yuan each, buy five get one free—you can mix and match any designs.'],
        ['A', '太好了，我选六个不同图案的冰箱贴！那送长辈有什么好推荐？', 'Tài hǎo le, wǒ xuǎn liù ge bùtóng tú’àn de bīngxiāngtiē! Nà sòng zhǎngbèi yǒu shénme hǎo tuījiàn?', 'Tuyệt, tôi chọn 6 mẫu khác nhau! Còn tặng người lớn tuổi trong nhà thì nên mua gì?', 'Great, I’ll pick six different designs! What do you recommend for elders in the family?'],
        ['B', '送长辈可以选这套青花瓷茶具或者手工刺绣丝巾，很有中国韵味。', 'Sòng zhǎngbèi kěyǐ xuǎn zhè tào qīnghuācí chájù huòzhě shǒugōng cìxiù sījīn, hěn yǒu Zhōngguó yùnwèi.', 'Tặng bậc lớn tuổi chọn bộ ấm chén sứ thanh hoa hoặc khăn lụa thêu tay, rất đậm nét Trung Hoa.', 'This blue-and-white porcelain tea set or hand-embroidered silk scarf are classic gifts for elders.'],
        ['A', '青花瓷茶具太漂亮了！不过我要坐飞机，放行李箱里会不会容易摔碎？', 'Qīnghuācí chájù tài piàoliang le! Búguò wǒ yào zuò fēijī, fàng xínglixiāng lǐ huì bú huì róngyì shuāisuì?', 'Bộ ấm chén sứ đẹp quá! Nhưng tôi đi máy bay, bỏ vali có dễ bị vỡ không bạn?', 'The porcelain tea set is gorgeous! I’m flying though—won’t it break easily in a suitcase?'],
        ['B', '放心，我们用加厚防震泡沫礼盒单独包裹，托运或随身带都没问题！', 'Fàngxīn, wǒmen yòng jiāhòu fángzhèn pàomò lǐhé dāndú bāoguǒ, tuōyùn huò suíshēn dài dōu méi wèntí!', 'Yên tâm ạ, quán bọc riêng từng món bằng hộp xốp chống sốc dày, ký gửi hay xách tay đều an toàn!', 'Don’t worry, we wrap each piece in thick shockproof foam—totally safe for carry-on or checked bags!'],
        ['A', '那我要一套青花瓷茶具，再拿两盒茶叶礼盒，麻烦都帮我包得好看点儿！', 'Nà wǒ yào yí tào qīnghuācí chájù, zài ná liǎng hé cháyè lǐhé, máfan dōu bāng wǒ bāo de hǎokàn diǎnr!', 'Vậy cho tôi 1 bộ ấm chén và 2 hộp trà quà tặng, gói đẹp giúp tôi nhé!', 'I’ll take one tea set and two tea gift boxes—please gift-wrap them nicely!'],
        ['B', '包好啦，每个礼盒都配了专属手提袋！祝您一路顺风，欢迎下次再来！', 'Bāo hǎo la, měi ge lǐhé dōu pèi le zhuānshǔ shǒutídài! Zhù nín yílù shùnfēng, huānyíng xià cì zài lái!', 'Gói xong hết rồi, mỗi hộp đều kèm túi xách riêng! Chúc bạn thượng lộ bình an nhé!', 'All wrapped with matching gift bags! Have a safe flight home and visit again!']
      ]
    ],
    [
      'beach_park', 'travel', '🏖️', 'Đi Biển & Công Viên', 'At the Beach & Park',
      { A: ['👤 Du khách', '👤 Visitor'], B: ['🧑‍💼 Nhân viên bãi biển', '🧑‍💼 Beach Staff'] },
      [
        ['A', '哇，今天的海水真蓝，吹着海风太舒服了！请问这里的遮阳伞和躺椅怎么租？', 'Wa, jīntiān de hǎishuǐ zhēn lán, chuīzhe hǎifēng tài shūfu le! Qǐngwèn zhèlǐ de zhēyángsǎn hé tǎngyǐ zěnme zū?', 'Ôi nước biển hôm nay xanh quá, gió biển mát rượi! Cho hỏi dù che nắng và ghế nằm ở đây thuê thế nào?', 'Wow, the ocean is so blue today and the breeze feels amazing! How much to rent an umbrella and loungers?'],
        ['B', '您好！一把遮阳伞配两张躺椅，一小时六十元，全天不限时是一百五十元。', 'Nín hǎo! Yì bǎ zhēyángsǎn pèi liǎng zhāng tǎngyǐ, yì xiǎoshí liùshí yuán, quántiān bú xiànshí shì yìbǎi wǔshí yuán.', 'Chào bạn! 1 dù kèm 2 ghế là 60 tệ/tiếng, thuê trọn ngày không giới hạn là 150 tệ ạ.', 'One umbrella with two loungers is 60 yuan per hour, or 150 yuan for the whole day.'],
        ['A', '我们打算待到傍晚看日落，租全天的更划算！请问今天浪大吗，适合下海游泳吗？', 'Wǒmen dǎsuàn dāi dào bàngwǎn kàn rìluò, zū quántiān de gèng huásuàn! Qǐngwèn jīntiān làng dà ma, shìhé xiàhǎi yóuyǒng ma?', 'Chúng tôi tính ở tới chiều ngắm hoàng hôn nên thuê cả ngày hời hơn! Hôm nay sóng có lớn không, bơi được chứ?', 'We plan to stay till sunset, so full-day is better! Are the waves strong today—is it safe to swim?'],
        ['B', '今天风平浪静，非常适合游泳！但请一定在黄色安全浮标线以内活动。', 'Jīntiān fēngpíng làngjìng, fēicháng shìhé yóuyǒng! Dàn qǐng yídìng zài huángsè ānquán fúbiāoxiàn yǐnèi huódòng.', 'Hôm nay biển êm sóng lặng, bơi cực thích! Nhưng nhất định chỉ bơi trong phạm vi phao vàng an toàn nhé.', 'Calm and gentle today, perfect for swimming! Just be sure to stay inside the yellow safety buoys.'],
        ['A', '收到！我带孩子一起玩，请问这边能租儿童救生衣和游泳圈吗？', 'Shōudào! Wǒ dài háizi yìqǐ wán, qǐngwèn zhèbiān néng zū értóng jiùshēngyī hé yóuyǒngquān ma?', 'Rõ rồi! Tôi có dẫn theo bé nhỏ, bên mình có cho thuê áo phao trẻ em và phao bơi không?', 'Got it! I have my kid with me—can we rent a child’s life jacket and swim ring here?'],
        ['B', '有的，小号救生衣二十元一次，另外小卖部还有防晒霜和玩沙子的铲子卖。', 'Yǒu de, xiǎohào jiùshēngyī èrshí yuán yí cì, lìngwài xiǎomàibù hái yǒu fángshàishuāng hé wán shāzi de chǎnzi mài.', 'Có ạ, áo phao cỡ nhỏ 20 tệ một lần, quầy tạp hóa bên cạnh có bán cả kem chống nắng và xẻng xúc cát.', 'Yes, small life jackets are 20 yuan, and the kiosk sells sunscreen and sand toys too.'],
        ['A', '太好了！对了，紫外线这么强，我们先把防晒霜涂厚一点儿再下水。', 'Tài hǎo le! Duìle, zǐwàixiàn zhème qiáng, wǒmen xiān bǎ fángshàishuāng tú hòu yìdiǎnr zài xiàshuǐ.', 'Hay quá! Tia UV nắng gắt thế này, bọn mình thoa kem chống nắng kỹ trước rồi hãy xuống nước.', 'Awesome! With UV this strong, let’s put on plenty of sunscreen before getting in.'],
        ['B', '对，海边容易晒伤。请问你们想体验香蕉船或者摩托艇项目吗？', 'Duì, hǎibiān róngyì shàishāng. Qǐngwèn nǐmen xiǎng tǐyàn xiāngjiāochuán huòzhě mótuōtǐng xiàngmù ma?', 'Đúng rồi, đi biển dễ cháy nắng lắm. Các bạn có muốn chơi thuyền chuối hay mô tô nước không?', 'Right, it’s easy to get sunburned here. Interested in trying the banana boat or jet ski?'],
        ['A', '下午太阳没那么晒的时候再看看！请问游完泳附近有淡水冲凉房和更衣室吗？', 'Xiàwǔ tàiyáng méi nàme shài de shíhou zài kànkan! Qǐngwèn yóu wán yǒng fùjìn yǒu dànshuǐ chōngliángfáng hé gēngyīshì ma?', 'Đợi chiều đỡ nắng gắt rồi tính nhé! Tắm biển xong quanh đây có phòng tắm tráng nước ngọt và thay đồ không?', 'Maybe later when the sun eases up! Are there fresh-water showers and changing rooms nearby?'],
        ['B', '有，往椰子树林后面走五十米就是淋浴间，里面也有带锁的储物柜。', 'Yǒu, wǎng yēzishùlín hòumiàn zǒu wǔshí mǐ jiù shì línyùjiān, lǐmiàn yě yǒu dàisuǒ de chǔwùguì.', 'Có ạ, đi sau rặng dừa 50 mét là nhà tắm tráng, bên trong có sẵn tủ khóa gửi đồ luôn.', 'Yes, 50 meters behind the palm trees—there are lockers inside too.'],
        ['A', '谢谢你，另外这附近有卖新鲜冰椰子的摊位吗？好想喝一口！', 'Xièxie nǐ, lìngwài zhè fùjìn yǒu mài xīnxiān bīng yēzi de tānwèi ma? Hǎo xiǎng hē yì kǒu!', 'Cảm ơn nhé, quanh đây có hàng bán dừa tươi ướp lạnh không? Thèm uống một ngụm quá!', 'Thanks! Also, is there a stand nearby selling fresh iced coconuts? I’d love one!']
      ]
    ],
    [
      'customs', 'travel', '🛂', 'Nhập Cảnh & Hải Quan', 'Immigration & Customs',
      { A: ['👤 Hành khách', '👤 Traveler'], B: ['👮 Hải quan / Xuất nhập cảnh', '👮 Immigration Officer'] },
      [
        ['B', '您好，请把护照、入境登记卡和登机牌交给我。', 'Nín hǎo, qǐng bǎ hùzhào, rùjìng dēngjìkǎ hé dēngjīpái jiāo gěi wǒ.', 'Xin chào, vui lòng đưa tôi hộ chiếu, tờ khai nhập cảnh và thẻ lên máy bay.', 'Hello, please hand me your passport, arrival card, and boarding pass.'],
        ['A', '您好，这是我的护照和刚填好的入境卡。', 'Nín hǎo, zhè shì wǒ de hùzhào hé gāng tiánhǎo de rùjìngkǎ.', 'Chào anh/chị, đây là hộ chiếu và tờ khai nhập cảnh tôi vừa điền xong.', 'Hello, here are my passport and completed arrival card.'],
        ['B', '请问您这次来中国的目的是什么？旅游还是商务出差？', 'Qǐngwèn nín zhè cì lái Zhōngguó de mùdì shì shénme? Lǚyóu háishi shāngwù chūchāi?', 'Xin hỏi mục đích chuyến đi Trung Quốc lần này của bạn là gì? Du lịch hay công tác?', 'What is the purpose of your visit to China? Tourism or business?'],
        ['A', '我是来旅游的，顺便看望一位住在上海的朋友。', 'Wǒ shì lái lǚyóu de, shùnbiàn kànwàng yí wèi zhù zài Shànghǎi de péngyou.', 'Tôi đi du lịch, tiện ghé thăm một người bạn đang sống ở Thượng Hải.', 'I’m here for tourism, and also visiting a friend living in Shanghai.'],
        ['B', '请问您计划在这里停留几天？已经买好回程机票了吗？', 'Qǐngwèn nín jìhuà zài zhèlǐ tíngliú jǐ tiān? Yǐjīng mǎihǎo huíchéng jīpiào le ma?', 'Bạn dự định lưu trú tại đây bao nhiêu ngày? Đã đặt vé máy bay khứ hồi chưa?', 'How many days do you plan to stay? Do you have your return flight ticket?'],
        ['A', '计划停留七天，下周二坐飞机回去。这是我的回程机票和酒店订单。', 'Jìhuà tíngliú qī tiān, xià zhōu’èr zuò fēijī huíqù. Zhè shì wǒ de huíchéng jīpiào hé jiǔdiàn dìngdān.', 'Dự kiến ở 7 ngày, thứ Ba tuần sau bay về. Đây là vé khứ hồi và xác nhận khách sạn của tôi.', 'Seven days—flying back next Tuesday. Here are my return ticket and hotel booking.'],
        ['B', '好的。请摘下眼镜和口罩，正对前方摄像头拍照，并按右手四个手指采集指纹。', 'Hǎo de. Qǐng zhāixià yǎnjìng hé kǒuzhào, zhèngduì qiánfāng shèxiàngtóu pāizhào, bìng àn yòushǒu sì ge shǒuzhǐ cǎijí zhǐwén.', 'Được rồi. Mời tháo kính và khẩu trang nhìn thẳng camera chụp ảnh, sau đó đặt 4 ngón tay phải lấy vân tay.', 'Okay. Please remove your glasses and mask, look at the camera, and scan four fingers of your right hand.'],
        ['A', '按好了，接下来是不是按大拇指？', 'Àn hǎo le, jiē xiàlái shì bú shì àn dàmǔzhǐ?', 'Lấy xong rồi, tiếp theo có phải đặt hai ngón cái không ạ?', 'Done—do I scan my thumbs next?'],
        ['B', '是的，双手大拇指同时按一下。好了，盖完入境章，护照还给您！', 'Shì de, shuāngshǒu dàmǔzhǐ tóngshí àn yíxià. Hǎo le, gài wán rùjìngzhāng, hùzhào huán gěi nín!', 'Đúng ạ, đặt đồng thời 2 ngón cái. Xong rồi, đã đóng dấu nhập cảnh, gửi lại hộ chiếu cho bạn!', 'Yes, both thumbs together. All set, stamped—here’s your passport back!'],
        ['B', '海关检查：您好，请问您的行李箱里有需要申报的物品、新鲜水果或者肉类吗？', 'Hǎiguān jiǎnchá: Nín hǎo, qǐngwèn nín de xínglixiāng lǐ yǒu xūyào shēnbào de wùpǐn, xīnxiān shuǐguǒ huòzhě ròulèi ma?', 'Kiểm tra hải quan: Chào bạn, trong vali có đồ cần khai báo, trái cây tươi hay thịt không?', 'Customs check: Do you have anything to declare, or any fresh fruit or meat in your luggage?'],
        ['A', '没有，箱子里全是我自己穿的换洗衣物和日常用品，没有违禁品。', 'Méiyǒu, xiāngzi lǐ quán shì wǒ zìjǐ chuān de huànxǐ yīwù hé rìcháng yòngpǐn, méiyǒu wéijìnpǐn.', 'Không có ạ, trong vali toàn quần áo cá nhân và đồ dùng sinh hoạt, không có hàng cấm.', 'Nothing to declare—just personal clothes and daily essentials, no restricted items.'],
        ['B', '请把箱子放上X光机过检。检查无误，祝您在中国旅途愉快！', 'Qǐng bǎ xiāngzi fàng shàng X-guāngjī guòjiǎn. Jiǎnchá wúwù, zhù nín zài Zhōngguó lǚtú yúkuài!', 'Mời đặt vali lên máy soi X-quang. Kiểm tra ổn rồi, chúc bạn du lịch Trung Quốc vui vẻ!', 'Place the suitcase on the X-ray belt. All clear—have a wonderful trip in China!']
      ]
    ],
    [
      'lost_item', 'travel', '🔍', 'Thất Lạc Hành Lý & Báo Mất', 'Lost Luggage & Lost & Found',
      { A: ['👤 Hành khách', '👤 Passenger'], B: ['🧑‍✈️ Quầy Hành lý thất lạc', '🧑‍✈️ Baggage Desk'] },
      [
        ['A', '你好，我刚下MU512航班，在行李转盘等了半小时，但我的托运行李箱一直没出来！', 'Nǐ hǎo, wǒ gāng xià MU wǔ yī èr hángbān, zài xíngli zhuànpán děng le bàn xiǎoshí, dàn wǒ de tuōyùn xínglixiāng yìzhí méi chūlái!', 'Chào bạn, tôi vừa xuống chuyến MU512, chờ ở băng chuyền nửa tiếng mà vali ký gửi vẫn không thấy ra!', 'Hi, I just got off flight MU512 and waited half an hour at the carousel, but my checked bag never came out!'],
        ['B', '您先别着急！请出示一下您的登机牌和背面的行李托运条，我马上在系统里帮您查。', 'Nín xiān bié zháojí! Qǐng chūshì yíxià nín de dēngjīpái hé bèimiàn de xíngli tuōyùntiáo, wǒ mǎshàng zài xìtǒng lǐ bāng nín chá.', 'Bạn bình tĩnh đừng lo! Cho tôi xem thẻ lên máy bay và cuống hành lý, tôi tra trên hệ thống ngay.', 'Don’t worry! Please show your boarding pass and baggage claim tag so I can track it right away.'],
        ['A', '都在这里！箱子里装了我明天开会要穿的西装和重要文件。', 'Dōu zài zhèlǐ! Xiāngzi lǐ zhuāng le wǒ míngtiān kāihuì yào chuān de xīzhuāng hé zhòngyào wénjiàn.', 'Đây hết ạ! Trong vali có bộ vest mặc đi họp ngày mai và tài liệu quan trọng.', 'Right here! Inside are my suit for tomorrow’s meeting and important documents.'],
        ['B', '请问您的行李箱是什么颜色、多大尺寸？上面有没有特别的贴纸或挂牌？', 'Qǐngwèn nín de xínglixiāng shì shénme yánsè, duō dà chǐcùn? Shàngmiàn yǒu méiyǒu tèbié de tiēzhǐ huò guàpái?', 'Vali của bạn màu gì, cỡ bao nhiêu? Trên vỏ có tem dán hay thẻ tên đặc biệt nào không?', 'What color and size is your suitcase? Any stickers or luggage tags on it?'],
        ['A', '是一个二十四寸的银灰色硬壳箱，提手上系着一条很显眼的红色丝带。', 'Shì yí ge èrshísì cùn de yínhuīsè yìngkéxiāng, tíshǒu shàng jìzhe yì tiáo hěn xiǎnyǎn de hóngsè sīdài.', 'Vali vỏ cứng màu xám bạc size 24 inch, trên tay cầm có buộc dải ruy băng đỏ rất dễ nhận ra.', 'A 24-inch silver-gray hardshell suitcase with a bright red ribbon tied on the handle.'],
        ['B', '查到了！您中转时间太短，箱子没赶上这班机，已经被安排搭下一班航班运过来了！', 'Chádào le! Nín zhōngzhuǎn shíjiān tài duǎn, xiāngzi méi gǎnshàng zhè bānjī, yǐjīng bèi ānpái dā xià yì bān hángbān yùn guòlái le!', 'Tìm thấy rồi ạ! Do nối chuyến quá gấp nên vali không kịp lên máy bay, hãng đã chuyển sang chuyến kế tiếp!', 'Found it! Your layover was too tight so it missed this flight, and it’s already scheduled on the next one!'],
        ['A', '谢天谢地，没丢就好！请问下一班飞机几点落地？我需要留在机场等吗？', 'Xiètiān xièdì, méi diū jiù hǎo! Qǐngwèn xià yì bān fēijī jǐ diǎn luòdì? Wǒ xūyào liú zài jīchǎng děng ma?', 'Ơn trời, không bị mất là may rồi! Chuyến sau mấy giờ hạ cánh? Tôi có phải ở lại sân bay đợi không?', 'Thank goodness it’s not lost! When does the next flight land? Do I need to wait here?'],
        ['B', '今晚十一点落地。您不用在这里干等，填好这张行李延误登记表，写上酒店地址和电话。', 'Jīnwǎn shíyī diǎn luòdì. Nín búyòng zài zhèlǐ gānděng, tiánhǎo zhè zhāng xíngli yánwù dēngjìbiǎo, xiěshàng jiǔdiàn dìzhǐ hé diànhuà.', '11h đêm nay hạ cánh. Bạn không cần đợi ở đây đâu, điền phiếu trễ hành lý ghi địa chỉ khách sạn và số điện thoại.', 'It lands at 11 PM tonight. No need to wait—just fill out this delayed baggage form with your hotel address and phone.'],
        ['B', '箱子一到，航空公司会安排专车免费直接送到您下榻的酒店前台！', 'Xiāngzi yí dào, hángkōng gōngsī huì ānpái zhuānchē miǎnfèi zhíjiē sòng dào nín xiàtà de jiǔdiàn qiántái!', 'Vali vừa tới, hãng bay sẽ cho xe giao miễn phí thẳng tới lễ tân khách sạn bạn ở!', 'As soon as it arrives, the airline will deliver it free right to your hotel front desk!'],
        ['A', '今晚来得及送到吗？我今晚连换洗衣服和洗漱用品都在箱子里。', 'Jīnwǎn lái de jí sòngdào ma? Wǒ jīnwǎn lián huànxǐ yīfu hé xǐshù yòngpǐn dōu zài xiāngzi lǐ.', 'Đêm nay có kịp giao không? Quần áo thay và đồ vệ sinh cá nhân tối nay tôi để hết trong vali rồi.', 'Will it make it tonight? All my spare clothes and toiletries for tonight are in that bag.'],
        ['B', '预计凌晨一点前送达酒店。同时这是三百元临时生活补贴和应急洗漱包，请收好！', 'Yùjì língchén yī diǎn qián sòngdá jiǔdiàn. Tóngshí zhè shì sānbǎi yuán línshí shēnghuó bǔtiē hé yìngjí xǐshùbāo, qǐng shōuhǎo!', 'Dự kiến trước 1h sáng sẽ tới khách sạn. Đồng thời gửi bạn 300 tệ hỗ trợ mua đồ thiết yếu và bộ vệ sinh khẩn cấp!', 'Expected before 1 AM. Here’s a 300-yuan essentials allowance and an emergency toiletry kit too!'],
        ['A', '处理得非常专业！请给我一个查询单号和客服电话，方便我随时跟进进度。', 'Chǔlǐ de fēicháng zhuānyè! Qǐng gěi wǒ yí ge cháxún dānhào hé kèfú diànhuà, fāngbiàn wǒ suíshí gēnjìn jìndù.', 'Xử lý rất chuyên nghiệp! Cho tôi xin mã tra cứu và số tổng đài để tiện theo dõi tiến độ nhé.', 'Very professionally handled! Please give me a tracking reference and hotline so I can follow up.']
      ]
    ]
  ];

  PACK4.forEach((tp) => {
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
