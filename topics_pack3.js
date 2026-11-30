// ===== REAL-LIFE TOPICS PACK 3 - v3.2 (10 COHESIVE DIALOGUES: TRANSPORT & GETTING AROUND - 114 TURNS) =====
(function () {
  window.LIFE_TOPICS_BANK = window.LIFE_TOPICS_BANK || [];

  // Format: [id, cat, icon, viTitle, enTitle, { A: [viRole, enRole], B: [viRole, enRole] }, [[side, zh, py, vi, en], ...]]
  const PACK3 = [
    [
      'directions', 'transport', '🗺️', 'Hỏi Đường & Chỉ Đường', 'Asking for Directions',
      { A: ['👤 Khách đi đường', '👤 Traveler'], B: ['🧑 Người địa phương', '🧑 Local'] },
      [
        ['A', '您好，不好意思打扰一下！请问去人民公园怎么走？', 'Nín hǎo, bù hǎoyìsi dǎrǎo yíxià! Qǐngwèn qù Rénmín Gōngyuán zěnme zǒu?', 'Chào anh/chị, xin lỗi làm phiền chút! Cho hỏi đi Công viên Nhân dân đường nào ạ?', 'Excuse me, sorry to bother you! How do I get to People’s Park?'],
        ['B', '人民公园离这儿不远，走路大概十来分钟就到了。', 'Rénmín Gōngyuán lí zhèr bù yuǎn, zǒulù dàgài shílái fēnzhōng jiù dào le.', 'Công viên Nhân dân cách đây không xa đâu, đi bộ khoảng mười phút là tới.', 'People’s Park isn’t far—about a ten-minute walk from here.'],
        ['A', '太好了，我手机导航在这里有点儿定位不准，麻烦您指一下路！', 'Tài hǎo le, wǒ shǒujī dǎoháng zài zhèlǐ yǒudiǎnr dìngwèi bù zhǔn, máfan nín zhǐ yíxià lù!', 'May quá, bản đồ điện thoại tôi ở đây định vị hơi lệch, phiền anh/chị chỉ đường giúp!', 'Great, my phone GPS is acting up here—could you point me in the right direction?'],
        ['B', '您顺着这条大路一直往前走，经过两个红绿灯路口。', 'Nín shùnzhe zhè tiáo dàlù yìzhí wǎng qián zǒu, jīngguò liǎng ge hónglǜdēng lùkǒu.', 'Bạn cứ đi thẳng theo con đường lớn này, đi qua hai ngã tư đèn xanh đèn đỏ.', 'Walk straight down this main road and pass two traffic light intersections.'],
        ['A', '过了第二个红绿灯以后，是左转还是右转？', 'Guò le dì-èr ge hónglǜdēng yǐhòu, shì zuǒ zhuǎn háishi yòu zhuǎn?', 'Qua đèn đỏ thứ hai xong thì rẽ trái hay rẽ phải ạ?', 'After the second traffic light, do I turn left or right?'],
        ['B', '在第二个路口往右拐，看到一家很大的书店就差不多到了。', 'Zài dì-èr ge lùkǒu wǎng yòu guǎi, kàndào yì jiā hěn dà de shūdiàn jiù chàbuduō dào le.', 'Đến ngã tư thứ hai thì rẽ phải, thấy một hiệu sách rất to là gần tới nơi.', 'Turn right at the second intersection; once you see a big bookstore, you’re almost there.'],
        ['A', '书店对面就是公园大门吗？', 'Shūdiàn duìmiàn jiù shì gōngyuán dàmén ma?', 'Đối diện hiệu sách chính là cổng công viên phải không ạ?', 'Is the park entrance right across from the bookstore?'],
        ['B', '对，过斑马线就是公园的南门，门口有非常明显的石狮子。', 'Duì, guò bānmǎxiàn jiù shì gōngyuán de nánmén, ménkǒu yǒu fēicháng míngxiǎn de shíshīzi.', 'Đúng rồi, sang vạch kẻ đường là cổng Nam công viên, trước cửa có tượng sư tử đá rất dễ thấy.', 'Yes, cross the crosswalk to the south gate—there are two obvious stone lions out front.'],
        ['A', '请问路上有便利店或者药店吗？我想顺便买瓶水。', 'Qǐngwèn lùshang yǒu biànlìdiàn huòzhě yàodiàn ma? Wǒ xiǎng shùnbiàn mǎi píng shuǐ.', 'Cho hỏi trên đường đi có cửa hàng tiện lợi hay hiệu thuốc không? Tôi muốn mua chai nước.', 'Is there a convenience store along the way? I’d like to grab a bottle of water.'],
        ['B', '往前走五十米右手边就有一家便利店，非常方便。', 'Wǎng qián zǒu wǔshí mǐ yòushǒubiān jiù yǒu yì jiā biànlìdiàn, fēicháng fāngbiàn.', 'Đi lên 50 mét bên tay phải có ngay cửa hàng tiện lợi, rất tiện ạ.', 'Just 50 meters ahead on your right there’s a convenience store, super handy.'],
        ['A', '讲得太清楚了！非常感谢您的热心帮忙！', 'Jiǎng de tài qīngchu le! Fēicháng gǎnxiè nín de rèxīn bāngmáng!', 'Anh/chị chỉ rõ ràng quá! Cảm ơn nhiều vì đã nhiệt tình giúp đỡ ạ!', 'That’s crystal clear! Thank you so much for your kind help!']
      ]
    ],
    [
      'taxi', 'transport', '🚕', 'Bắt Taxi Ngoài Đường', 'Taking a Taxi',
      { A: ['👤 Hành khách', '👤 Passenger'], B: ['🚕 Tài xế', '🚕 Driver'] },
      [
        ['A', '师傅你好！请问去国际会展中心走吗？', 'Shīfu nǐ hǎo! Qǐngwèn qù Guójì Huìzhǎn Zhōngxīn zǒu ma?', 'Chào bác tài! Cho hỏi bác có đi Trung tâm Triển lãm Quốc tế không?', 'Hi driver! Can you take me to the International Exhibition Center?'],
        ['B', '走！上车吧，请问行李箱需要放后备箱吗？', 'Zǒu! Shàngchē ba, qǐngwèn xínglixiāng xūyào fàng hòubèixiāng ma?', 'Đi chứ! Lên xe đi bạn, vali có cần bỏ cốp sau không?', 'Sure! Hop in—do you need to put your suitcase in the trunk?'],
        ['A', '麻烦师傅帮我开一下后备箱，这个箱子有点儿重。', 'Máfan shīfu bāng wǒ kāi yíxià hòubèixiāng, zhège xiāngzi yǒudiǎnr zhòng.', 'Phiền bác mở cốp sau giúp cháu, chiếc vali này hơi nặng.', 'Please pop the trunk for me, this suitcase is a bit heavy.'],
        ['B', '放好了！请坐后排系好安全带。我们现在出发。', 'Fàng hǎo le! Qǐng zuò hòupái jìhǎo ānquándài. Wǒmen xiànzài chūfā.', 'Để gọn rồi! Bạn ngồi ghế sau nhớ thắt dây an toàn nhé. Giờ mình xuất phát.', 'All loaded! Sit in the back and buckle up. Off we go.'],
        ['A', '师傅，我现在赶着开会，请问现在路上堵不堵车？大概多久能到？', 'Shīfu, wǒ xiànzài gǎnzhe kāihuì, qǐngwèn xiànzài lùshang dǔ bu dǔchē? Dàgài duō jiǔ néng dào?', 'Bác ơi cháu đang vội đi họp, giờ này đường có tắc không ạ? Khoảng bao lâu tới?', 'Driver, I’m rushing to a meeting—is traffic heavy now? About how long will it take?'],
        ['B', '市区有点儿堵，如果走高架桥会快十分钟，但是有一点儿过路费。', 'Shìqū yǒudiǎnr dǔ, rúguǒ zǒu gāojiàqiáo huì kuài shí fēnzhōng, dànshì yǒu yìdiǎnr guòlùfèi.', 'Nội thành hơi kẹt, nếu đi cầu vượt nhanh hơn 10 phút nhưng tốn chút phí qua cầu.', 'Downtown is jammed; taking the elevated highway saves 10 minutes with a small toll.'],
        ['A', '没关系，走高架桥吧，安全第一，能快一点儿就好。', 'Méi guānxi, zǒu gāojiàqiáo ba, ānquán dì-yī, néng kuài yìdiǎnr jiù hǎo.', 'Không sao ạ, bác cứ đi cầu vượt nhé, an toàn là trên hết, nhanh hơn chút là được.', 'No problem, take the highway—safety first, faster is better.'],
        ['A', '车里稍微有点儿闷，师傅能把空调开大一点儿吗？', 'Chē lǐ shāowēi yǒudiǎnr mēn, shīfu néng bǎ kōngtiáo kāi dà yìdiǎnr ma?', 'Trong xe hơi bí một chút, bác bật điều hòa mát hơn chút được không ạ?', 'It’s a bit stuffy in here, could you turn up the AC a little?'],
        ['B', '好的，马上调低两度。前面就快到会展中心了，请问停在东门还是正门？', 'Hǎo de, mǎshàng tiáodī liǎng dù. Qiánmiàn jiù kuài dào Huìzhǎn Zhōngxīn le, qǐngwèn tíng zài dōngmén háishi zhèngmén?', 'Được ngay, tôi hạ xuống 2 độ. Sắp tới Trung tâm rồi, bạn dừng cổng Đông hay cổng chính?', 'Sure, lowering it two degrees. Almost there—East Gate or Main Gate?'],
        ['A', '就在前面正门路口停一下就行，谢谢师傅！', 'Jiù zài qiánmiàn zhèngmén lùkǒu tíng yíxià jiù xíng, xièxie shīfu!', 'Bác dừng ngay lối cổng chính phía trước là được rồi ạ, cảm ơn bác!', 'Stopping right by the Main Gate entrance ahead is fine, thanks!'],
        ['B', '到了，打表一共四十二元，支持微信、支付宝或现金。需要发票吗？', 'Dào le, dǎbiǎo yígòng sìshí’èr yuán, zhīchí Wēixìn, Zhīfùbǎo huò xiànjīn. Xūyào fāpiào ma?', 'Tới nơi rồi, đồng hồ tính 42 tệ, thanh toán WeChat, Alipay hay tiền mặt đều được. Cần hóa đơn không?', 'Here we are, 42 yuan on the meter—WeChat, Alipay, or cash. Need a receipt?'],
        ['A', '要一张发票回公司报销，钱扫过去了！谢谢师傅帮忙拿行李！', 'Yào yì zhāng fāpiào huí gōngsī bàoxiāo, qián sǎo guòqù le! Xièxie shīfu bāngmáng ná xíngli!', 'Cho cháu xin hóa đơn về công ty thanh toán, cháu chuyển tiền rồi! Cảm ơn bác lấy vali giúp!', 'Yes, a receipt for work reimbursement—just paid! Thanks for helping with the luggage!']
      ]
    ],
    [
      'ridehail', 'transport', '📱', 'Đặt Xe Công Nghệ', 'Ride-Hailing App',
      { A: ['👤 Hành khách', '👤 Rider'], B: ['🚙 Tài xế công nghệ', '🚙 App Driver'] },
      [
        ['B', '喂你好，我是刚才接单的网约车司机，请问您现在在哪个位置？', 'Wéi nǐ hǎo, wǒ shì gāngcái jiēdān de wǎngyuēchē sījī, qǐngwèn nín xiànzài zài nǎge wèizhi?', 'A lô xin chào, tôi là tài xế xe công nghệ vừa nhận cuốc, bạn đang đứng chỗ nào thế?', 'Hi, I’m your ride-hailing driver who just accepted—where are you waiting?'],
        ['A', '师傅你好！我在商场北门星巴克咖啡馆门口等您。', 'Shīfu nǐ hǎo! Wǒ zài shāngchǎng běimén Xīngbākè kāfēiguǎn ménkǒu děng nín.', 'Chào bác tài! Tôi đang đứng chờ ở cổng Bắc trung tâm thương mại, ngay cửa quán Starbucks.', 'Hi driver! I’m waiting at the mall’s North Gate right outside Starbucks.'],
        ['B', '明白，北门这边不能长时间停车，您看我还有两分钟拐过来。', 'Míngbai, běimén zhèbiān bù néng cháng shíjiān tíngchē, nín kàn wǒ hái yǒu liǎng fēnzhōng guǎi guòlái.', 'Rõ rồi, cổng Bắc không đỗ lâu được, khoảng 2 phút nữa tôi rẽ qua tới ngay.', 'Got it, I can’t park long at the North Gate, I’ll swing around in two minutes.'],
        ['A', '好的，我看到地图上您的车了！车牌尾号是869的白色轿车对吗？', 'Hǎo de, wǒ kàndào dìtú shàng nín de chē le! Chēpái wěihào shì bā liù jiǔ de báisè jiàochē duì ma?', 'Vâng, tôi thấy xe anh trên bản đồ rồi! Xe sedan trắng đuôi biển số 869 đúng không?', 'Okay, I see your car on the map! White sedan ending in plate 869, right?'],
        ['B', '对，我打着双闪灯停在路边了，穿蓝衣服挥手的是您吗？', 'Duì, wǒ dǎzhe shuāngshǎndēng tíng zài lùbiān le, chuān lán yīfu huīshǒu de shì nín ma?', 'Đúng rồi, tôi đang bật đèn xi-nhan đôi đỗ bên lề, người mặc áo xanh đang vẫy tay là bạn à?', 'Yes, hazards flashing at the curb—are you the one in blue waving?'],
        ['A', '是我！我马上走过去上车。', 'Shì wǒ! Wǒ mǎshàng zǒu guòqù shàngchē.', 'Đúng tôi rồi! Tôi đi bộ qua lên xe ngay đây.', 'That’s me! Walking over to get in right now.'],
        ['B', '您好，请核对一下手机尾号四位数，确认没上错车。', 'Nín hǎo, qǐng héduì yíxià shǒujī wěihào sì wèishù, quèrèn méi shàng cuò chē.', 'Chào bạn, đọc giúp tôi 4 số cuối điện thoại để xác nhận đúng chuyến nhé.', 'Hello, please confirm the last four digits of your phone number to verify the ride.'],
        ['A', '手机尾号是5218，目的地是火车南站西广场。', 'Shǒujī wěihào shì wǔ èr yī bā, mùdìdì shì Huǒchē Nánzhàn xī guǎngchǎng.', '4 số cuối là 5218, điểm đến là Quảng trường Tây của Ga Nam.', 'Last four digits are 5218, heading to South Railway Station West Plaza.'],
        ['B', '确认无误！我按软件推荐的最快路线开，可以吗？', 'Quèrèn wúwù! Wǒ àn ruǎnjiàn tuījiàn de zuì kuài lùxiàn kāi, kěyǐ ma?', 'Chính xác rồi! Tôi chạy theo tuyến nhanh nhất trên ứng dụng nhé, được không?', 'Confirmed! I’ll follow the fastest route recommended by the app, okay?'],
        ['A', '可以的，麻烦您开稳一点儿，我稍微有点儿晕车。', 'Kěyǐ de, máfan nín kāi wěn yìdiǎnr, wǒ shāowēi yǒudiǎnr yūnchē.', 'Được ạ, phiền anh chạy êm tay chút nhé, tôi hơi dễ say xe.', 'Sure, please drive smoothly, I get slightly carsick.'],
        ['B', '没问题，到了西广场下客区！费用软件自动扣款，下车别忘拿手机，麻烦给个五星好评！', 'Méi wèntí, dào le xī guǎngchǎng xiàkèqū! Fèiyòng ruǎnjiàn zìdòng kòukuǎn, xiàchē bié wàng ná shǒujī, máfan gěi ge wǔ xīng hǎopíng!', 'Yên tâm, tới khu trả khách rồi! Cước phí app tự trừ, xuống xe đừng quên điện thoại, cho tôi xin 5 sao nhé!', 'No problem, arrived at drop-off! App auto-pays—don’t forget your phone, and a 5-star rating helps!']
      ]
    ],
    [
      'subway', 'transport', '🚇', 'Đi Tàu Điện Ngầm', 'Taking the Subway',
      { A: ['👤 Hành khách', '👤 Commuter'], B: ['👮 Nhân viên nhà ga', '👮 Station Staff'] },
      [
        ['A', '你好，请问去老街景点应该坐地铁几号线？', 'Nǐ hǎo, qǐngwèn qù Lǎojiē jǐngdiǎn yīnggāi zuò dìtiě jǐ hào xiàn?', 'Chào bạn, cho hỏi đi khu Phố Cổ thì đi tàu điện ngầm tuyến số mấy?', 'Hi, which subway line should I take to Old Street?'],
        ['B', '您从这里先坐一号线，坐三站到市中心站，然后换乘四号线。', 'Nín cóng zhèlǐ xiān zuò yī hào xiàn, zuò sān zhàn dào Shìzhōngxīn Zhàn, ránhòu huànchéng sì hào xiàn.', 'Từ đây bạn đi tuyến 1 trước, qua 3 trạm tới ga Trung Tâm rồi đổi sang tuyến 4.', 'Take Line 1 for three stops to City Center Station, then transfer to Line 4.'],
        ['A', '请问怎么买票？我可以直接用手机扫码进站吗？', 'Qǐngwèn zěnme mǎipiào? Wǒ kěyǐ zhíjiē yòng shǒujī sǎomǎ jìnzhàn ma?', 'Mua vé thế nào ạ? Tôi quét mã trực tiếp trên điện thoại vào cổng được không?', 'How do I buy a ticket? Can I just scan a QR code on my phone at the gate?'],
        ['B', '可以的，打开支付宝或微信的乘车码直接刷闸机就行；也可以在自动售票机买单程票。', 'Kěyǐ de, dǎkāi Zhīfùbǎo huò Wēixìn de chéngchēmǎ zhíjiē shuā zhájī jiù xíng; yě kěyǐ zài zìdòng shòupiàojī mǎi dānchéngpiào.', 'Được ạ, mở mã đi xe trên Alipay/WeChat quẹt thẳng qua cổng; hoặc mua vé lượt ở máy tự động.', 'Yes, open the transit QR code in Alipay or WeChat; or buy a single ticket at the machine.'],
        ['A', '太方便了！我已经刷码进来了，请问一号线往哪个方向坐？', 'Tài fāngbiàn le! Wǒ yǐjīng shuāmǎ jìnlái le, qǐngwèn yī hào xiàn wǎng nǎge fāngxiàng zuò?', 'Tiện quá! Tôi quét mã vào rồi, cho hỏi tuyến 1 đi về hướng nào ạ?', 'So convenient! I scanned in—which direction should I take on Line 1?'],
        ['B', '看头顶的指示牌，往机场方向站台下电梯，大概三分钟一趟车。', 'Kàn tóudǐng de zhǐshìpái, wǎng jīchǎng fāngxiàng zhàntái xià diàntī, dàgài sān fēnzhōng yí tàng chē.', 'Nhìn biển trên trần, xuống thang hướng đi Sân bay, khoảng 3 phút có một chuyến.', 'Follow the overhead sign toward the Airport platform—trains run every 3 minutes.'],
        ['A', '谢谢！进了车厢人挺多的，请问市中心站快到了吗？', 'Xièxie! Jìn le chēxiāng rén tǐng duō de, qǐngwèn Shìzhōngxīn Zhàn kuài dào le ma?', 'Cảm ơn! Lên toa đông người phết, cho hỏi sắp tới ga Trung Tâm chưa ạ?', 'Thanks! The train is pretty packed—are we close to City Center Station?'],
        ['B', '下一站就是市中心换乘站，下车后跟着地上的绿色箭头走。', 'Xià yí zhàn jiù shì Shìzhōngxīn huànchéngzhàn, xiàchē hòu gēnzhe dìshang de lǜsè jiàntóu zǒu.', 'Trạm kế tiếp là ga trung chuyển Trung Tâm, xuống tàu cứ đi theo mũi tên màu xanh dưới sàn.', 'Next stop is City Center transfer—follow the green floor arrows after getting off.'],
        ['A', '不好意思借过一下，下一站我要下车换乘！', 'Bù hǎoyìsi jièguò yíxià, xià yí zhàn wǒ yào xiàchē huànchéng!', 'Xin lỗi cho tôi nhờ đường một chút, trạm tới tôi xuống đổi tuyến!', 'Excuse me, coming through—I’m getting off at the next stop to transfer!'],
        ['B', '没关系，请往车门这边站一点儿。', 'Méi guānxi, qǐng wǎng chēmén zhèbiān zhàn yìdiǎnr.', 'Không sao đâu, bạn đứng xích ra phía cửa tàu một chút đi.', 'No worries, step a bit closer to the doors here.'],
        ['A', '换上四号线坐了两站到了老街！请问去老街主干道从哪个出口出最近？', 'Huàn shàng sì hào xiàn zuò le liǎng zhàn dào le Lǎojiē! Qǐngwèn qù Lǎojiē zhǔgàndào cóng nǎge chūkǒu chū zuì jìn?', 'Đổi sang tuyến 4 qua 2 trạm là tới Phố Cổ! Cho hỏi ra đường chính Phố Cổ đi cửa ra nào gần nhất?', 'Made it to Old Street on Line 4! Which exit is closest to the main street?'],
        ['B', '走C出口上去左转就是，而且C口有扶梯，不用爬楼梯！', 'Zǒu C chūkǒu shàngqù zuǒ zhuǎn jiù shì, érqiě C kǒu yǒu fútī, búyòng pá lóutī!', 'Đi cửa ra C lên rẽ trái là tới ngay, cửa C còn có thang cuốn không phải leo bộ!', 'Take Exit C and turn left—it has an escalator too, so no stairs!']
      ]
    ],
    [
      'bus', 'transport', '🚌', 'Đi Xe Buýt', 'Taking the Bus',
      { A: ['👤 Hành khách', '👤 Passenger'], B: ['🚌 Tài xế / Khách đi cùng', '🚌 Driver / Fellow Rider'] },
      [
        ['A', '你好，请问去植物园是在这个站台等车吗？', 'Nǐ hǎo, qǐngwèn qù Zhíwùyuán shì zài zhège zhàntái děngchē ma?', 'Chào bạn, cho hỏi đi Vườn Bách Thảo có phải chờ xe ở trạm này không?', 'Hi, is this the right bus stop for the Botanical Garden?'],
        ['B', '是的，302路和18路都能到，302路停的站少更快一些。', 'Shì de, sān líng èr lù hé shíbā lù dōu néng dào, sān líng èr lù tíng de zhàn shǎo gèng kuài yìxiē.', 'Đúng rồi, tuyến 302 và 18 đều tới, tuyến 302 ít trạm dừng hơn nên nhanh hơn chút.', 'Yes, both Bus 302 and 18 go there—302 has fewer stops so it’s faster.'],
        ['A', '车来了！师傅你好，请问这趟302路到植物园东门吗？', 'Chē lái le! Shīfu nǐ hǎo, qǐngwèn zhè tàng sān líng èr lù dào Zhíwùyuán dōngmén ma?', 'Xe tới rồi! Bác tài ơi cho hỏi chuyến 302 này có tới cổng Đông Vườn Bách Thảo không?', 'Here’s the bus! Driver, does this 302 go to the Botanical Garden East Gate?'],
        ['B', '到的！投币两块钱，或者前门这里直接刷公交卡、扫码都可以。', 'Dào de! Tóubì liǎng kuài qián, huòzhě qiánmén zhèlǐ zhíjiē shuā gōngjiāokǎ, sǎomǎ dōu kěyǐ.', 'Tới chứ! Bỏ xu 2 tệ, hoặc quẹt thẻ xe buýt hay quét mã ngay cửa trước đều được.', 'Yes! Two yuan in coins, or tap a transit card or QR code right here at the front.'],
        ['A', '我扫好了！请问大概还要坐几站？', 'Wǒ sǎo hǎo le! Qǐngwèn dàgài hái yào zuò jǐ zhàn?', 'Tôi quét xong rồi! Cho hỏi đi khoảng mấy trạm nữa ạ?', 'Scanned! About how many stops away is it?'],
        ['B', '还有六站，您先往里走找个座位坐好，马上起步啦！', 'Hái yǒu liù zhàn, nín xiān wǎng lǐ zǒu zhǎo ge zuòwèi zuòhǎo, mǎshàng qǐbù la!', 'Còn 6 trạm nữa, bạn đi vào trong tìm chỗ ngồi vững nhé, xe sắp chạy rồi!', 'Six more stops—move inside and grab a seat, pulling out now!'],
        ['A', '老奶奶，您快请坐这儿吧，我站一会儿没事。', 'Lǎonǎinai, nín kuài qǐng zuò zhèr ba, wǒ zhàn yíhuìr méishì.', 'Bà ơi mời bà ngồi chỗ này đi ạ, cháu đứng một lát không sao đâu.', 'Grandma, please take my seat here, I don’t mind standing for a bit.'],
        ['B', '哎哟谢谢你呀年轻人，真懂事！', 'Āiyō xièxie nǐ ya niánqīngrén, zhēn dǒngshì!', 'Ôi cảm ơn cháu nhiều nhé, cháu ngoan quá!', 'Oh thank you so much, young one, how thoughtful!'],
        ['A', '不客气！对了，快到植物园的时候，我需要提前按铃吗？', 'Bú kèqi! Duìle, kuài dào Zhíwùyuán de shíhou, wǒ xūyào tíqián ànlíng ma?', 'Không có gì ạ! À sắp tới Vườn Bách Thảo tôi có cần bấm chuông báo dừng trước không?', 'You’re welcome! By the way, do I need to press the stop button before the Botanical Garden?'],
        ['B', '这一站人多一般都会停，不过提前按一下扶手上的红色按钮更保险，而且要从后门下车。', 'Zhè yí zhàn rén duō yìbān dōu huì tíng, búguò tíqián àn yíxià fúshǒu shàng de hóngsè ànniǔ gèng bǎoxiǎn, érqiě yào cóng hòumén xiàchē.', 'Trạm này đông người xe hay dừng, nhưng cứ bấm trước nút đỏ trên tay vịn cho chắc, và xuống ở cửa sau nhé.', 'It usually stops there, but pressing the red button on the handrail is safer—and exit via the rear door.'],
        ['A', '听到语音报站了！我按铃去后门准备下车，再见！', 'Tīngdào yǔyīn bàozhàn le! Wǒ ànlíng qù hòumén zhǔnbèi xiàchē, zàijiàn!', 'Nghe loa báo trạm rồi! Tôi bấm chuông ra cửa sau chuẩn bị xuống đây, tạm biệt!', 'Just heard the stop announcement! Pressing the button and heading to the back door, bye!']
      ]
    ],
    [
      'hsr', 'transport', '🚄', 'Đi Tàu Cao Tốc & Ga Tàu', 'High-Speed Train',
      { A: ['👤 Hành khách', '👤 Traveler'], B: ['👮 Nhân viên ga tàu', '👮 Rail Staff'] },
      [
        ['A', '你好，我在网上买了一张今天上午去杭州的高铁票，还需要取纸质票吗？', 'Nǐ hǎo, wǒ zài wǎngshàng mǎi le yì zhāng jīntiān shàngwǔ qù Hángzhōu de gāotiěpiào, hái xūyào qǔ zhǐzhìpiào ma?', 'Chào bạn, tôi đặt vé tàu cao tốc đi Hàng Châu sáng nay trên mạng, có cần lấy vé giấy không?', 'Hi, I booked a morning high-speed train ticket to Hangzhou online—do I need a paper ticket?'],
        ['B', '不用取纸质票，现在全是电子客票，直接刷身份证或护照就能进站检票！', 'Búyòng qǔ zhǐzhìpiào, xiànzài quán shì diànzǐ kèpiào, zhíjiē shuā shēnfènzhèng huò hùzhào jiù néng jìnzhàn jiǎnpiào!', 'Không cần vé giấy đâu, giờ toàn vé điện tử, quét thẳng căn cước hoặc hộ chiếu để vào cửa nhé!', 'No paper ticket needed—everything is e-ticketing now, just scan your ID or passport!'],
        ['A', '太省事了！我的车次是G126次，请问在几号检票口候车？', 'Tài shěngshì le! Wǒ de chēcì shì G yī èr liù cì, qǐngwèn zài jǐ hào jiǎnpiàokǒu hòuchē?', 'Tiện quá! Chuyến tàu của tôi là G126, cho hỏi chờ ở cổng soát vé số mấy ạ?', 'So convenient! My train is G126—which boarding gate should I wait at?'],
        ['B', '请看大屏幕，G126次在二楼候车厅8A检票口，开车前十五分钟开始检票。', 'Qǐng kàn dà píngmù, G yī èr liù cì zài èr lóu hòuchētīng bā A jiǎnpiàokǒu, kāichē qián shíwǔ fēnzhōng kāishǐ jiǎnpiào.', 'Nhìn bảng điện tử lớn kìa, chuyến G126 ở sảnh chờ tầng 2 cổng 8A, soát vé trước giờ chạy 15 phút.', 'Check the big screen: G126 is at Gate 8A on Floor 2, boarding starts 15 minutes before departure.'],
        ['A', '对了，如果我临时想改签晚一班车，可以在窗口办理吗？', 'Duìle, rúguǒ wǒ línshí xiǎng gǎiqiān wǎn yì bān chē, kěyǐ zài chuāngkǒu bànlǐ ma?', 'À nếu tôi đột xuất muốn đổi sang chuyến muộn hơn thì làm ở quầy được không?', 'By the way, if I need to change to a later train last-minute, can I do it at the counter?'],
        ['B', '开车前在手机软件或改签窗口都能免费改签一次，但要看下一班有没有余票。', 'Kāichē qián zài shǒujī ruǎnjiàn huò gǎiqiān chuāngkǒu dōu néng miǎnfèi gǎiqiān yí cì, dàn yào kàn xià yì bān yǒu méiyǒu yúpiào.', 'Trước giờ tàu chạy đổi trên app hay tại quầy đều miễn phí 1 lần, miễn là chuyến sau còn chỗ.', 'Before departure you get one free change on the app or counter, subject to seat availability.'],
        ['A', '明白，那我先去8A口排队。进站台了，请问5号车厢往哪边走？', 'Míngbai, nà wǒ xiān qù bā A kǒu páiduì. Jìn zhàntái le, qǐngwèn wǔ hào chēxiāng wǎng nǎbiān zǒu?', 'Hiểu rồi, tôi lên cổng 8A xếp hàng đây. Vào sân ga rồi, toa số 5 đi phía nào ạ?', 'Got it, heading to Gate 8A. Down on the platform now—which way is Car 5?'],
        ['B', '看地上的蓝色地标，往左走大约三十米就是5号车厢候车区。', 'Kàn dìshang de lánsè dìbiāo, wǎng zuǒ zǒu dàyuē sānshí mǐ jiù shì wǔ hào chēxiāng hòuchēqū.', 'Nhìn vạch màu xanh dưới nền, đi sang trái khoảng 30 mét là khu chờ toa số 5.', 'Check the blue floor markers—walk about 30 meters left for Car 5.'],
        ['A', '上车了！不好意思同学，我看我的座位是5车08F，靠窗这个位置好像是我的。', 'Shàngchē le! Bù hǎoyìsi tóngxué, wǒ kàn wǒ de zuòwèi shì wǔ chē líng bā F, kàochuāng zhège wèizhi hǎoxiàng shì wǒ de.', 'Lên tàu rồi! Xin lỗi bạn, ghế tôi là toa 5 số 08F, chỗ sát cửa sổ này hình như là ghế tôi.', 'On board! Excuse me, my ticket says Car 5 seat 08F—I think this window seat is mine.'],
        ['B', '哎呀真不好意思，我看错排数坐成08F了，马上给您让开！', 'Āiyā zhēn bù hǎoyìsi, wǒ kàn cuò páishù zuò chéng líng bā F le, mǎshàng gěi nín ràngkāi!', 'Ôi ngại quá, tôi nhìn nhầm hàng ghế nên ngồi nhầm 08F, tôi nhường lại ngay đây!', 'Oh my bad, I misread the row and sat in 08F, moving right away!'],
        ['A', '没关系！请问乘务员，餐车在几号车厢？座位下面有充电插头吗？', 'Méi guānxi! Qǐngwèn chéngwùyuán, cānchē zài jǐ hào chēxiāng? Zuòwèi xiàmiàn yǒu chōngdiàn chātóu ma?', 'Không sao đâu! Nhân viên ơi cho hỏi toa ăn uống ở toa số mấy? Dưới ghế có ổ sạc không?', 'No worries! Attendant, which car is the dining car? Are there power outlets under the seats?'],
        ['B', '餐车在8号车厢，每排座位正下方都有电源插座，也可以扫描扶手二维码点餐送到座位！', 'Cānchē zài bā hào chēxiāng, měi pái zuòwèi zhèng xiàfāng dōu yǒu diànyuán chāzuò, yě kěyǐ sǎomiáo fúshǒu èrwéimǎ diǎncān sòng dào zuòwèi!', 'Toa ăn ở toa số 8, ngay dưới mỗi hàng ghế đều có ổ điện, bạn cũng quét mã trên tay vịn gọi đồ giao tận ghế được!', 'Dining car is Car 8, outlets are right below each row, or scan the armrest QR for seat delivery!']
      ]
    ],
    [
      'airport', 'transport', '✈️', 'Làm Thủ Tục Ở Sân Bay', 'Airport Check-in',
      { A: ['👤 Hành khách', '👤 Passenger'], B: ['👩‍✈️ Nhân viên hàng không', '👩‍✈️ Check-in Agent'] },
      [
        ['B', '您好，欢迎办理值机手续！请出示您的护照和机票行程单。', 'Nín hǎo, huānyíng bànlǐ zhíjī shǒuxù! Qǐng chūshì nín de hùzhào hé jīpiào xíngchéngdān.', 'Xin chào, mời làm thủ tục bay! Vui lòng xuất trình hộ chiếu và lịch trình vé.', 'Hello, welcome to check-in! Please show your passport and itinerary.'],
        ['A', '您好，这是我的护照。请问我这班飞往北京的航班准点吗？', 'Nín hǎo, zhè shì wǒ de hùzhào. Qǐngwèn wǒ zhè bān fēiwǎng Běijīng de hángbān zhǔndiǎn ma?', 'Chào chị, hộ chiếu tôi đây. Cho hỏi chuyến bay đi Bắc Kinh của tôi có đúng giờ không?', 'Hello, here’s my passport. Is my flight to Beijing on time?'],
        ['B', '目前显示正常准点。请问有行李需要托运吗？', 'Mùqián xiǎnshì zhèngcháng zhǔndiǎn. Qǐngwèn yǒu xíngli xūyào tuōyùn ma?', 'Hiện tại hiển thị đúng giờ bình thường. Bạn có hành lý cần ký gửi không?', 'Currently showing on schedule. Do you have any luggage to check in?'],
        ['A', '有这个大箱子需要托运，这个双肩包我想随身带上飞机。', 'Yǒu zhège dà xiāngzi xūyào tuōyùn, zhège shuāngjiānbāo wǒ xiǎng suíshēn dài shàng fēijī.', 'Có chiếc vali lớn này ký gửi, còn balo này tôi mang theo xách tay lên máy bay.', 'Just this large suitcase to check, and I’ll carry this backpack on board.'],
        ['B', '请把大箱子放上传送带称重。十八公斤，没有超重，很好！', 'Qǐng bǎ dà xiāngzi fàng shàng chuánsòngdài chēngzhòng. Shíbā gōngjīn, méiyǒu chāozhòng, hěn hǎo!', 'Mời đặt vali lên băng chuyền cân nhé. 18kg, không bị quá cân, rất tốt!', 'Please place the suitcase on the scale. 18 kg—within the limit, great!'],
        ['B', '提醒一下，托运行李里面没有放充电宝或者锂电池吧？', 'Tíxǐng yíxià, tuōyùn xíngli lǐmiàn méiyǒu fàng chōngdiànbǎo huòzhě lǐdiànchí ba?', 'Nhắc nhẹ chút, trong hành lý ký gửi không có sạc dự phòng hay pin lithium đúng không ạ?', 'Quick reminder: no power banks or lithium batteries inside the checked bag, right?'],
        ['A', '放心，充电宝和笔记本电脑我都装在随身背包里了。', 'Fàngxīn, chōngdiànbǎo hé bǐjìběn diànnǎo wǒ dōu zhuāng zài suíshēn bēibāo lǐ le.', 'Yên tâm, sạc dự phòng và laptop tôi đều để hết trong balo xách tay rồi.', 'Don’t worry, both my power bank and laptop are in my carry-on backpack.'],
        ['A', '对了，请问还能帮我选一个靠窗的座位吗？我想看看风景。', 'Duìle, qǐngwèn hái néng bāng wǒ xuǎn yí ge kàochuāng de zuòwèi ma? Wǒ xiǎng kànkan fēngjǐng.', 'À cho hỏi còn chọn được ghế cạnh cửa sổ không ạ? Tôi muốn ngắm cảnh.', 'Also, could you assign me a window seat? I’d love to see the view.'],
        ['B', '帮您安排了21A靠窗座位。这是您的护照、登机牌和行李条。', 'Bāng nín ānpái le èrshíyī A kàochuāng zuòwèi. Zhè shì nín de hùzhào, dēngjīpái hé xínglitiáo.', 'Tôi đã xếp cho bạn ghế cửa sổ 21A. Gửi lại bạn hộ chiếu, thẻ lên máy bay và cuống hành lý.', 'Assigned you window seat 21A. Here are your passport, boarding pass, and baggage tag.'],
        ['A', '请问登机口是在B15吗？安检口往哪边走？', 'Qǐngwèn dēngjīkǒu shì zài B shíwǔ ma? Ānjiǎnkǒu wǎng nǎbiān zǒu?', 'Cửa lên máy bay là cổng B15 phải không? Cổng soi chiếu an ninh đi hướng nào ạ?', 'Is the boarding gate B15? Which way is the security checkpoint?'],
        ['B', '是的，B15登机口十点二十开始登机。安检口就在前面直走左转，请预留充足时间。', 'Shì de, B shíwǔ dēngjīkǒu shí diǎn èrshí kāishǐ dēngjī. Ānjiǎnkǒu jiù zài qiánmiàn zhízǒu zuǒ zhuǎn, qǐng yùliú chōngzú shíjiān.', 'Đúng ạ, cổng B15 bắt đầu lên tàu lúc 10h20. An ninh đi thẳng rồi rẽ trái, bạn nhớ căn dư thời gian nhé.', 'Yes, Gate B15 boards at 10:20. Go straight then left for security—leave plenty of time.'],
        ['A', '好的，谢谢你的帮助！祝你工作顺利！', 'Hǎo de, xièxie nǐ de bāngzhù! Zhù nǐ gōngzuò shùnlì!', 'Vâng, cảm ơn chị hỗ trợ! Chúc chị làm việc thuận lợi!', 'Got it, thank you for your help! Have a smooth shift!']
      ]
    ],
    [
      'inflight', 'transport', '💺', 'Giao Tiếp Trên Máy Bay', 'On the Airplane',
      { A: ['👤 Hành khách', '👤 Passenger'], B: ['👩‍✈️ Tiếp viên', '👩‍✈️ Flight Attendant'] },
      [
        ['B', '欢迎登机！请问您的座位号是多少？我帮您看方向。', 'Huānyíng dēngjī! Qǐngwèn nín de zuòwèihào shì duōshao? Wǒ bāng nín kàn fāngxiàng.', 'Chào mừng lên máy bay! Ghế của bạn số mấy để tôi chỉ hướng ạ?', 'Welcome aboard! What’s your seat number so I can point the way?'],
        ['A', '您好，我是21A。麻烦帮我一起把背包放到头顶的行李架上可以吗？', 'Nín hǎo, wǒ shì èrshíyī A. Máfan bāng wǒ yìqǐ bǎ bēibāo fàng dào tóudǐng de xínglijià shàng kěyǐ ma?', 'Chào chị, tôi ngồi 21A. Phiền chị đỡ giúp tôi đặt balo lên ngăn hành lý phía trên nhé?', 'Hi, I’m in 21A. Could you help me lift my backpack into the overhead bin?'],
        ['B', '没问题，放稳了！起飞前请将手机调至飞行模式并系好安全带。', 'Méi wèntí, fàng wěn le! Qǐfēi qián qǐng jiāng shǒujī tiáo zhì fēixíng móshì bìng jìhǎo ānquándài.', 'Xong rồi, đặt chắc chắn rồi! Trước khi cất cánh vui lòng bật chế độ máy bay và thắt dây an toàn.', 'All set and secure! Please switch your phone to airplane mode and fasten your seatbelt.'],
        ['B', '先生您好，现在开始发飞机餐。今天有牛肉面和鸡肉饭两种，您要哪一种？', 'Xiānsheng nín hǎo, xiànzài kāishǐ fā fēijīcān. Jīntiān yǒu niúròumiàn hé jīròufàn liǎng zhǒng, nín yào nǎ yì zhǒng?', 'Chào anh, giờ phục vụ suất ăn ạ. Hôm nay có mì bò và cơm gà, anh chọn món nào?', 'Hello sir, meal service is starting. We have beef noodles or chicken rice—which would you like?'],
        ['A', '我要一份鸡肉饭，谢谢！请问饮料有什么？', 'Wǒ yào yí fèn jīròufàn, xièxie! Qǐngwèn yǐnliào yǒu shénme?', 'Cho tôi một phần cơm gà, cảm ơn! Đồ uống có những loại nào ạ?', 'I’ll take the chicken rice, thanks! What drinks do you have?'],
        ['B', '有矿泉水、橙汁、苹果汁、可乐、热茶和黑咖啡。', 'Yǒu kuàngquánshuǐ, chéngzhī, píngguǒzhī, kělè, rè chá hé hēi kāfēi.', 'Có nước suối, nước cam, nước táo, Coca, trà nóng và cà phê đen ạ.', 'Mineral water, orange juice, apple juice, cola, hot tea, and black coffee.'],
        ['A', '给我一杯温水和一杯苹果汁吧，不要加冰。', 'Gěi wǒ yì bēi wēnshuǐ hé yì bēi píngguǒzhī ba, búyào jiā bīng.', 'Cho tôi một ly nước ấm và một ly nước táo nhé, không bỏ đá.', 'A glass of warm water and an apple juice please, no ice.'],
        ['A', '对了，机舱空调稍微有点儿冷，请问可以给我一条毛毯吗？', 'Duìle, jīcāng kōngtiáo shāowēi yǒudiǎnr lěng, qǐngwèn kěyǐ gěi wǒ yì tiáo máotǎn ma?', 'À điều hòa trong khoang hơi lạnh một chút, cho tôi xin một chiếc chăn mỏng được không?', 'Also, the cabin AC is a bit chilly—could I have a blanket please?'],
        ['B', '好的，马上给您拿过来！请问您还需要耳塞或者眼罩吗？', 'Hǎo de, mǎshàng gěi nín ná guòlái! Qǐngwèn nín hái xūyào ěrsāi huòzhě yǎnzhào ma?', 'Vâng, tôi mang tới ngay! Bạn có cần thêm nút bịt tai hay bịt mắt ngủ không?', 'Of course, bringing one right over! Would you also like earplugs or an eye mask?'],
        ['A', '不用了，毛毯就够了！请问我们大概还有多久降落？', 'Búyòng le, máotǎn jiù gòu le! Qǐngwèn wǒmen dàgài hái yǒu duō jiǔ jiàngluò?', 'Không cần đâu, chăn là đủ rồi! Cho hỏi khoảng bao lâu nữa máy bay hạ cánh ạ?', 'No need, a blanket is enough! About how much longer until we land?'],
        ['B', '还有四十分钟左右开始下降，届时请把小桌板收起并调直座椅靠背。', 'Hái yǒu sìshí fēnzhōng zuǒyòu kāishǐ xiàjiàng, jièshí qǐng bǎ xiǎozhuōbǎn shōuqǐ bìng tiáozhí zuòyǐ kàobèi.', 'Khoảng 40 phút nữa bắt đầu hạ độ cao, lúc đó bạn nhớ gập bàn ăn và dựng thẳng lưng ghế nhé.', 'About 40 minutes until descent—please stow your tray table and raise your seatback then.']
      ]
    ],
    [
      'car_rental', 'transport', '🚗', 'Thuê Xe & Đổ Xăng', 'Car Rental & Gas Station',
      { A: ['👤 Khách thuê xe', '👤 Renter'], B: ['🧑‍💼 Nhân viên thuê xe', '🧑‍💼 Rental Agent'] },
      [
        ['A', '你好，我在网上预订了一辆紧凑型自动挡轿车，想租三天自驾游。', 'Nǐ hǎo, wǒ zài wǎngshàng yùdìng le yí liàng jǐncòuxíng zìdòngdǎng jiàochē, xiǎng zū sān tiān zìjiàyóu.', 'Chào bạn, tôi đã đặt trước 1 xe sedan số tự động cỡ nhỏ, thuê 3 ngày đi tự lái.', 'Hi, I booked a compact automatic sedan online for a three-day road trip.'],
        ['B', '您好！请出示您的驾照、身份证和用于刷预授权的信用卡。', 'Nín hǎo! Qǐng chūshì nín de jiàzhào, shēnfènzhèng hé yòngyú shuā yùshòuquán de xìnyòngkǎ.', 'Xin chào! Vui lòng xuất trình bằng lái, căn cước và thẻ tín dụng để giữ cọc ạ.', 'Hello! Please show your driver’s license, ID, and a credit card for the deposit hold.'],
        ['A', '都在这儿。请问租金里面包含全险吗？如果刮蹭了怎么赔？', 'Dōu zài zhèr. Qǐngwèn zūjīn lǐmiàn bāohán quánxiǎn ma? Rúguǒ guācèng le zěnme péi?', 'Đủ hết đây. Tiền thuê có bao gồm bảo hiểm toàn diện không? Lỡ trầy xước thì đền thế nào?', 'Here they are. Does the rental include full insurance? What if there’s a scratch?'],
        ['B', '基础租金只含基本险，每天加五十元升级无忧全险，小刮蹭免赔，开起来更安心。', 'Jīchǔ zūjīn zhǐ hán jīběnxiǎn, měitiān jiā wǔshí yuán shēngjí wúyōu quánxiǎn, xiǎo guācèng miǎnpéi, kāi qǐlái gèng ānxīn.', 'Giá gốc chỉ gồm bảo hiểm cơ bản, thêm 50 tệ/ngày lên bảo hiểm toàn diện miễn bồi thường vết xước nhỏ.', 'Base rate includes basic coverage; 50 yuan/day upgrades to full coverage waiving minor scratches.'],
        ['A', '为了省心，帮我加上全险吧！请问这辆车加几号汽油？', 'Wèile shěngxīn, bāng wǒ jiā shàng quánxiǎn ba! Qǐngwèn zhè liàng chē jiā jǐ hào qìyóu?', 'Cho yên tâm thì thêm bảo hiểm toàn diện giúp tôi! Xe này đổ xăng loại mấy vậy?', 'Add the full coverage for peace of mind! What octane gas does this car take?'],
        ['B', '加92号汽油就行。我们是满油取车、满油还车，还车前在旁边加油站加满即可。', 'Jiā jiǔshí’èr hào qìyóu jiù xíng. Wǒmen shì mǎnyóu qǔchē, mǎnyóu huánchē, huánchē qián zài pángbiān jiāyóuzhàn jiāmǎn jíkě.', 'Đổ xăng 92 là được. Nhận xe đầy bình và trả đầy bình, trước khi trả ghé trạm xăng bên cạnh đổ đầy là xong.', 'Regular 92 octane is fine. Full-to-full policy—just top it off at the gas station next door.'],
        ['A', '好的，取车前我们一起绕车检查一下外观并拍个视频留证吧。', 'Hǎo de, qǔchē qián wǒmen yìqǐ ràochē jiǎnchá yíxià wàiguān bìng pāi ge shìpín liúzhèng ba.', 'Ok, trước khi nhận xe mình đi một vòng kiểm tra ngoại thất và quay video làm bằng chứng nhé.', 'Okay, let’s walk around the car to inspect the exterior and take a quick video first.'],
        ['B', '非常规范！右后门这里原本有一道小划痕，我已经在验车单上标注出来了。', 'Fēicháng guīfàn! Yòuhòumén zhèlǐ yuánběn yǒu yí dào xiǎo huáhén, wǒ yǐjīng zài yànchēdān shàng biāozhù chūlái le.', 'Rất chuẩn quy trình! Cửa sau bên phải vốn có vết xước nhỏ, tôi đã đánh dấu sẵn lên biên bản.', 'Very thorough! There’s a small existing scratch on the rear right door—already marked on the sheet.'],
        ['A', '检查好了没问题！请问还车时停在地下车库哪个区域？', 'Jiǎnchá hǎo le méi wèntí! Qǐngwèn huánchē shí tíng zài dìxià chēkù nǎge qūyù?', 'Kiểm tra xong ổn rồi! Lúc trả xe tôi đỗ ở khu nào trong hầm gửi xe?', 'All looks good! Which zone in the underground garage should I park in when returning it?'],
        ['B', '停在负一楼B区租车专用位，把钥匙交回前台就行。车里配了手机支架和充电线。', 'Tíng zài fù yī lóu B qū zūchē zhuānyòngwèi, bǎ yàoshi jiāohuí qiántái jiù xíng. Chē lǐ pèi le shǒujī zhījià hé chōngdiànxiàn.', 'Đỗ ở tầng hầm B1 khu B chỗ dành riêng cho xe thuê rồi gửi chìa khóa lại quầy. Trong xe có sẵn giá đỡ điện thoại và dây sạc.', 'Park in B1 Zone B rental spots and drop keys at the desk. Phone mount and cable are inside.'],
        ['A', '装备真齐全！三天后下午五点前准时还车，谢谢你！', 'Zhuāngbèi zhēn qíquán! Sān tiān hòu xiàwǔ wǔ diǎn qián zhǔnshí huánchē, xièxie nǐ!', 'Đầy đủ đồ ghê! Ba ngày nữa trước 5h chiều tôi trả xe đúng hẹn, cảm ơn bạn!', 'Well equipped! I’ll return it on time before 5 PM in three days, thanks!']
      ]
    ],
    [
      'bike_share', 'transport', '🚲', 'Quét Xe Đạp Công Cộng', 'Shared Bikes & Cycling',
      { A: ['👤 Du khách', '👤 Visitor'], B: ['🧑 Người qua đường', '🧑 Passerby'] },
      [
        ['A', '你好，请问路边这些黄色和蓝色的共享单车怎么骑呀？', 'Nǐ hǎo, qǐngwèn lùbiān zhèxiē huángsè hé lánsè de gòngxiǎng dānchē zěnme qí ya?', 'Chào bạn, cho hỏi mấy chiếc xe đạp công cộng màu vàng và xanh bên đường dùng thế nào vậy?', 'Hi, how do I unlock and ride these yellow and blue shared bikes?'],
        ['B', '特别简单！打开支付宝或者美团，扫一下车把上的二维码，锁就会“咔哒”自动打开。', 'Tèbié jiǎndān! Dǎkāi Zhīfùbǎo huòzhě Měituán, sǎo yíxià chēbǎ shàng de èrwéimǎ, suǒ jiù huì kādā zìdòng dǎkāi.', 'Đơn giản lắm! Mở Alipay hoặc Meituan quét mã QR trên ghi-đông là khóa tự kêu "cạch" mở ra ngay.', 'Super easy! Open Alipay or Meituan, scan the QR on the handlebar, and the lock clicks open.'],
        ['A', '哇，真的弹开了！请问骑一次大概怎么收费？', 'Wa, zhēn de tán kāi le! Qǐngwèn qí yí cì dàgài zěnme shōufèi?', 'Ồ, bật mở khóa thật rồi! Đạp một lần tính phí thế nào vậy bạn?', 'Whoa, it unlocked! About how much does a ride cost?'],
        ['B', '一般前十五分钟一块五，非常适合去两三公里以内、坐地铁又要绕路的地方。', 'Yìbān qián shíwǔ fēnzhōng yí kuài wǔ, fēicháng shìhé qù liǎng sān gōnglǐ yǐnèi, zuò dìtiě yòu yào ràolù de dìfang.', 'Thường 15 phút đầu là 1,5 tệ, cực hợp đi quãng 2–3 km mà tàu điện phải đi vòng.', 'Usually 1.5 yuan for the first 15 minutes—perfect for 2–3 km trips where the subway detours.'],
        ['A', '这辆车车座有点儿低，我可以自己调高一点儿吗？', 'Zhè liàng chē chēzuò yǒudiǎnr dī, wǒ kěyǐ zìjǐ tiáogāo yìdiǎnr ma?', 'Yên chiếc xe này hơi thấp, tôi tự chỉnh cao lên chút được không?', 'This saddle is a bit low, can I raise it myself?'],
        ['B', '可以的，把坐垫下面的卡扣掰开，拉到合适高度再扣紧就行。顺便捏一下刹车灵不灵！', 'Kěyǐ de, bǎ zuòdiàn xiàmiàn de kǎkòu bāikāi, lā dào héshì gāodù zài kòujǐn jiù xíng. Shùnbiàn niē yíxià shāchē líng bu líng!', 'Được chứ, gạt chốt dưới yên ra kéo lên rồi kẹp chặt lại là xong. Tiện bóp thử phanh xem ăn không nhé!', 'Yes, flip the clamp under the seat, lift it, and lock it back. Also test the brakes!'],
        ['A', '刹车很灵，轮胎气也很足！对了，骑完以后可以在任何地方随便停吗？', 'Shāchē hěn líng, lúntāi qì yě hěn zú! Duìle, qí wán yǐhòu kěyǐ zài rènhé dìfang suíbiàn tíng ma?', 'Phanh ăn lắm, lốp cũng căng hơi! À đạp xong để đại ở đâu cũng được à?', 'Brakes are sharp and tires are firm! Can I park it anywhere when I’m done?'],
        ['B', '千万别乱停哦！必须停在路边画着白线的“单车停放区”里，不然系统会收调度费。', 'Qiānwàn bié luàntíng o! Bìxū tíng zài lùbiān huàzhe báixiàn de dānchē tíngfàngqū lǐ, bùrán xìtǒng huì shōu diàodùfèi.', 'Tuyệt đối đừng đỗ bừa nhé! Phải để đúng ô vạch trắng "khu đỗ xe đạp", không là app phạt phí di chuyển đấy.', 'Definitely don’t park randomly! Put it inside the white-lined bike parking zone or you’ll get fined.'],
        ['A', '幸好问了你！那锁车的时候要手动拉锁，还是在手机上点结束？', 'Xìnghǎo wèn le nǐ! Nà suǒchē de shíhou yào shǒudòng lāsuǒ, háishi zài shǒujī shàng diǎn jiéshù?', 'May mà hỏi bạn! Lúc khóa xe mình gạt khóa bằng tay hay bấm kết thúc trên điện thoại?', 'Glad I asked! Do I lock it manually or tap end-ride on the phone?'],
        ['B', '新款车直接在手机点“我要还车”就会自动落锁，一定要听到锁车提示音再离开。', 'Xīnkuǎn chē zhíjiē zài shǒujī diǎn wǒ yào huánchē jiù huì zìdòng luòsuǒ, yídìng yào tīngdào suǒchē tíshìyīn zài líkāi.', 'Xe đời mới bấm "Trả xe" trên app là tự khóa, nhớ nghe thấy tiếng bíp báo khóa xong hãy đi nhé.', 'On newer bikes just tap "Return Bike" in the app to auto-lock—wait for the lock beep before leaving.'],
        ['A', '太实用了，这下在城市里逛街方便多了！谢谢你的耐心科普！', 'Tài shíyòng le, zhèxià zài chéngshì lǐ guàngjiē fāngbiàn duō le! Xièxie nǐ de nàixīn kēpǔ!', 'Hữu ích quá, giờ đi dạo quanh thành phố tiện hơn hẳn! Cảm ơn bạn giải thích nhiệt tình nhé!', 'Super useful, getting around the city is way easier now! Thanks for the patient tips!']
      ]
    ]
  ];

  PACK3.forEach((tp) => {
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
