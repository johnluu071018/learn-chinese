// ===== LEARN CHINESE HSK 2 - UPDATE 3.3 (120 DAILY SENTENCES + 25 HSK 2 EXAM DIALOGUES) =====
(function () {
  // 10 chủ đề × 12 câu = 120 câu giao tiếp chuẩn ngữ pháp HSK 2
  // Format mỗi câu: [zh, py, vi, en]
  const RAW_H2_TALK = [
    {
      id: 'h2t_time',
      icon: '⏰',
      title: { vi: 'Thời gian & Lịch trình', en: 'Time & Schedule' },
      items: [
        ['你每天早上几点起床？', 'Nǐ měitiān zǎoshang jǐ diǎn qǐchuáng?', 'Mỗi sáng bạn thức dậy lúc mấy giờ?', 'What time do you get up every morning?'],
        ['我已经学了两个小时汉语了。', 'Wǒ yǐjīng xué le liǎng ge xiǎoshí Hànyǔ le.', 'Tôi đã học tiếng Trung hai tiếng đồng hồ rồi.', 'I have already studied Chinese for two hours.'],
        ['明天上午九点你有时间吗？', 'Míngtiān shàngwǔ jiǔ diǎn nǐ yǒu shíjiān ma?', '9 giờ sáng mai bạn có thời gian không?', 'Do you have time at 9 AM tomorrow?'],
        ['电影下午三点半准时开始。', 'Diànyǐng xiàwǔ sān diǎn bàn zhǔnshí kāishǐ.', 'Bộ phim bắt đầu đúng 3 giờ rưỡi chiều.', 'The movie starts right at 3:30 PM.'],
        ['我正在准备明天的汉语考试呢。', 'Wǒ zhèngzài zhǔnbèi míngtiān de Hànyǔ kǎoshì ne.', 'Tôi đang chuẩn bị cho kỳ thi tiếng Trung ngày mai.', 'I am preparing for tomorrow’s Chinese exam.'],
        ['去年的这个时候我们在北京旅游。', 'Qùnián de zhège shíhou wǒmen zài Běijīng lǚyóu.', 'Tầm này năm ngoái chúng tôi đang du lịch Bắc Kinh.', 'At this time last year we were traveling in Beijing.'],
        ['等我写完作业就和你一起玩。', 'Děng wǒ xiěwán zuòyè jiù hé nǐ yìqǐ wán.', 'Đợi tôi viết xong bài tập liền chơi cùng bạn ngay.', 'As soon as I finish homework, I’ll play with you.'],
        ['现在已经晚上十一点了，快睡觉吧！', 'Xiànzài yǐjīng wǎnshang shíyī diǎn le, kuài shuìjiào ba!', 'Bây giờ đã 11 giờ đêm rồi, mau đi ngủ đi!', 'It is already 11 PM now, hurry to bed!'],
        ['从我家到公司坐地铁要四十分钟。', 'Cóng wǒ jiā dào gōngsī zuò dìtiě yào sìshí fēnzhōng.', 'Từ nhà tôi đến công ty đi tàu điện mất 40 phút.', 'Taking the subway from home to work takes 40 minutes.'],
        ['请等我五分钟，我马上就下楼！', 'Qǐng děng wǒ wǔ fēnzhōng, wǒ mǎshàng jiù xiàlóu!', 'Đợi tôi 5 phút nhé, tôi xuống lầu ngay đây!', 'Please wait five minutes, I’ll be right downstairs!'],
        ['星期天我常常九点半才起床。', 'Xīngqītiān wǒ chángcháng jiǔ diǎn bàn cái qǐchuáng.', 'Chủ nhật tôi thường 9 giờ rưỡi mới thức dậy.', 'On Sundays I often don’t wake up until 9:30.'],
        ['时间过得真快，转眼又到周末了！', 'Shíjiān guò de zhēn kuài, zhuǎnyǎn yòu dào zhōumò le!', 'Thời gian trôi nhanh thật, thoắt cái lại tới cuối tuần!', 'Time flies so fast—it’s the weekend again already!']
      ]
    },
    {
      id: 'h2t_family',
      icon: '👨‍👩‍👧‍👦',
      title: { vi: 'Gia đình & Xưng hô', en: 'Family & Politeness' },
      items: [
        ['大家好，我来介绍一下我的家人。', 'Dàjiā hǎo, wǒ lái jièshào yíxià wǒ de jiārén.', 'Chào mọi người, để tôi giới thiệu gia đình tôi nhé.', 'Hello everyone, let me introduce my family.'],
        ['请问您贵姓？我是新来的同事。', 'Qǐngwèn nín guìxìng? Wǒ shì xīn lái de tóngshì.', 'Xin hỏi quý danh của ngài? Tôi là đồng nghiệp mới.', 'May I ask your surname? I am the new colleague.'],
        ['我哥哥比我大三岁，已经上班了。', 'Wǒ gēge bǐ wǒ dà sān suì, yǐjīng shàngbān le.', 'Anh trai lớn hơn tôi 3 tuổi, đã đi làm rồi.', 'My older brother is three years older and already works.'],
        ['我姐姐在市医院工作，非常忙。', 'Wǒ jiějie zài shì yīyuàn gōngzuò, fēicháng máng.', 'Chị gái tôi làm việc ở bệnh viện thành phố, rất bận.', 'My older sister works at the city hospital and is very busy.'],
        ['弟弟和妹妹正在公园里高兴地玩呢。', 'Dìdi hé mèimei zhèngzài gōngyuán lǐ gāoxìng de wán ne.', 'Em trai và em gái đang chơi đùa vui vẻ ở công viên.', 'My younger brother and sister are playing happily in the park.'],
        ['她丈夫每天晚上都帮她做晚饭。', 'Tā zhàngfu měitiān wǎnshang dōu bāng tā zuò wǎnfàn.', 'Chồng cô ấy tối nào cũng phụ cô ấy nấu bữa tối.', 'Her husband helps her cook dinner every evening.'],
        ['他妻子非常喜欢唱歌和跳舞。', 'Tā qīzi fēicháng xǐhuan chànggē hé tiàowǔ.', 'Vợ anh ấy rất thích ca hát và khiêu vũ.', 'His wife loves singing and dancing very much.'],
        ['这个孩子眼睛又大又亮，真可爱！', 'Zhège háizi yǎnjing yòu dà yòu liàng, zhēn kě’ài!', 'Đứa bé này mắt vừa to vừa sáng, đáng yêu quá!', 'This child has big bright eyes, so adorable!'],
        ['那个穿白衣服的男人是我们的老师。', 'Nàge chuān bái yīfu de nánrén shì wǒmen de lǎoshī.', 'Người đàn ông mặc áo trắng kia là thầy giáo chúng tôi.', 'That man in white is our teacher.'],
        ['欢迎你们周末来我家一起吃饭！', 'Huānyíng nǐmen zhōumò lái wǒ jiā yìqǐ chīfàn!', 'Hoan nghênh các bạn cuối tuần qua nhà tôi ăn cơm!', 'Welcome to come eat at my home this weekend!'],
        ['祝妈妈生日快乐，天天笑口常开！', 'Zhù māma shēngrì kuàilè, tiāntiān xiàokǒu chángkāi!', 'Chúc mẹ sinh nhật vui vẻ, ngày nào cũng tươi cười!', 'Happy birthday Mom, may you smile every day!'],
        ['谢谢您一直耐心地帮助我！', 'Xièxie nín yìzhí nàixīn de bāngzhù wǒ!', 'Cảm ơn ngài luôn kiên nhẫn giúp đỡ tôi!', 'Thank you for always patiently helping me!']
      ]
    },
    {
      id: 'h2t_food',
      icon: '🍜',
      title: { vi: 'Ăn uống & Sức khỏe', en: 'Food & Health' },
      items: [
        ['每天早上我都要喝一杯热牛奶。', 'Měitiān zǎoshang wǒ dōu yào hē yì bēi rè niúnǎi.', 'Mỗi sáng tôi đều uống một cốc sữa nóng.', 'I drink a glass of warm milk every morning.'],
        ['今天早饭我吃了两个鸡蛋和一碗面条。', 'Jīntiān zǎofàn wǒ chī le liǎng ge jīdàn hé yì wǎn miàntiáo.', 'Sáng nay tôi ăn hai quả trứng gà và một bát mì.', 'I had two eggs and a bowl of noodles for breakfast.'],
        ['服务员，请给我来一杯不加糖的黑咖啡。', 'Fúwùyuán, qǐng gěi wǒ lái yì bēi bù jiā táng de hēi kāfēi.', 'Phục vụ ơi, cho tôi một ly cà phê đen không đường.', 'Waiter, please bring me a black coffee with no sugar.'],
        ['这家饭馆的羊肉和清蒸鱼都非常好吃。', 'Zhè jiā fànguǎn de yángròu hé qīngzhēngyú dōu fēicháng hǎochī.', 'Thịt cừu và cá hấp của quán này đều rất ngon.', 'Both the lamb and steamed fish here are delicious.'],
        ['夏天的西瓜又甜又便宜，我最喜欢吃。', 'Xiàtiān de xīguā yòu tián yòu piányi, wǒ zuì xǐhuan chī.', 'Dưa hấu mùa hè vừa ngọt vừa rẻ, tôi thích ăn nhất.', 'Summer watermelon is sweet and cheap, my favorite.'],
        ['吃饭以前大家一定要先把双手洗干净！', 'Chīfàn yǐqián dàjiā yídìng yào xiān bǎ shuāngshǒu xǐ gānjìng!', 'Trước khi ăn mọi người nhất định phải rửa sạch tay!', 'Everyone must wash their hands clean before eating!'],
        ['他生病了，昨天去医院拿了一些药。', 'Tā shēngbìng le, zuótiān qù yīyuàn ná le yìxiē yào.', 'Anh ấy bị ốm, hôm qua đi bệnh viện lấy ít thuốc.', 'He got sick and went to the hospital for medicine yesterday.'],
        ['医生说这个药每天饭后吃三次。', 'Yīshēng shuō zhège yào měitiān fànhòu chī sān cì.', 'Bác sĩ bảo thuốc này uống 3 lần mỗi ngày sau ăn.', 'The doctor said to take this medicine three times daily after meals.'],
        ['多喝水、早点儿休息对身体最好。', 'Duō hēshuǐ, zǎodiǎnr xiūxi duì shēntǐ zuì hǎo.', 'Uống nhiều nước, nghỉ ngơi sớm là tốt nhất cho sức khỏe.', 'Drinking water and resting early are best for your health.'],
        ['晚上别喝太多咖啡，不然会睡不着。', 'Wǎnshang bié hē tài duō kāfēi, bùrán huì shuì bu zháo.', 'Buổi tối đừng uống nhiều cà phê kẻo mất ngủ đấy.', 'Don’t drink too much coffee at night or you won’t sleep.'],
        ['你吃过北京烤鸭和四川火锅吗？', 'Nǐ chī guo Běijīng kǎoyā hé Sìchuān huǒguō ma?', 'Bạn đã từng ăn vịt quay Bắc Kinh và lẩu Tứ Xuyên chưa?', 'Have you ever eaten Peking duck or Sichuan hotpot?'],
        ['我跑完步有点儿累，想先喝杯水休息一下。', 'Wǒ pǎowán bù yǒudiǎnr lèi, xiǎng xiān hē bēi shuǐ xiūxi yíxià.', 'Chạy bộ xong tôi hơi mệt, muốn uống nước nghỉ chút.', 'I’m a bit tired after running and want water and a rest.']
      ]
    },
    {
      id: 'h2t_sports',
      icon: '⚽',
      title: { vi: 'Thể thao & Sở thích', en: 'Sports & Hobbies' },
      items: [
        ['你平时最喜欢做什么运动？', 'Nǐ píngshí zuì xǐhuan zuò shénme yùndòng?', 'Bình thường bạn thích môn thể thao nào nhất?', 'What sport do you like doing the most?'],
        ['爸爸每天早上都去公园跑步半小时。', 'Bàba měitiān zǎoshang dōu qù gōngyuán pǎobù bàn xiǎoshí.', 'Mỗi sáng bố đều ra công viên chạy bộ nửa tiếng.', 'Dad jogs in the park for half an hour every morning.'],
        ['哥哥打篮球打得非常好，全校第一！', 'Gēge dǎ lánqiú dǎ de fēicháng hǎo, quánxiào dì-yī!', 'Anh trai chơi bóng rổ rất giỏi, đứng nhất toàn trường!', 'My older brother plays basketball best in the whole school!'],
        ['周末我们一起去体育场踢足球吧！', 'Zhōumò wǒmen yìqǐ qù tǐyùchǎng tī zúqiú ba!', 'Cuối tuần chúng ta cùng ra sân vận động đá bóng nhé!', 'Let’s go play soccer at the stadium this weekend!'],
        ['天气太热了，下午我想去游泳馆游泳。', 'Tiānqì tài rè le, xiàwǔ wǒ xiǎng qù yóuyǒngguǎn yóuyǒng.', 'Trời nóng quá, chiều nay tôi muốn đi bể bơi bơi lội.', 'It’s too hot, I want to go swimming this afternoon.'],
        ['她唱歌的声音真好听，大家都笑了。', 'Tā chànggē de shēngyīn zhēn hǎotīng, dàjiā dōu xiào le.', 'Giọng hát cô ấy hay quá, ai cũng cười vui vẻ.', 'Her singing sounds lovely and made everyone smile.'],
        ['妹妹一边听音乐一边高兴地跳舞。', 'Mèimei yìbiān tīng yīnyuè yìbiān gāoxìng de tiàowǔ.', 'Em gái vừa nghe nhạc vừa nhảy múa vui vẻ.', 'My little sister dances happily while listening to music.'],
        ['爷爷喜欢每天早上喝着茶看报纸。', 'Yéye xǐhuan měitiān zǎoshang hēzhe chá kàn bàozhǐ.', 'Ông nội thích mỗi sáng vừa uống trà vừa đọc báo.', 'Grandpa likes reading the newspaper while drinking tea.'],
        ['这部新电影我已经看过两次了！', 'Zhè bù xīn diànyǐng wǒ yǐjīng kàn guo liǎng cì le!', 'Bộ phim mới này tôi đã xem hai lần rồi!', 'I have already watched this new movie twice!'],
        ['今年夏天我们全家准备去海边旅游。', 'Jīnnián xiàtiān wǒmen quánjiā zhǔnbèi qù hǎibiān lǚyóu.', 'Hè năm nay cả nhà tôi chuẩn bị đi du lịch biển.', 'Our whole family plans to travel to the beach this summer.'],
        ['我骑自行车比走路快得多！', 'Wǒ qí zìxíngchē bǐ zǒulù kuài de duō!', 'Tôi đi xe đạp nhanh hơn đi bộ rất nhiều!', 'Riding a bicycle is much faster than walking!'],
        ['别总在房间里看手机了，出去运动一下吧！', 'Bié zǒng zài fángjiān lǐ kàn shǒujī le, chūqù yùndòng yíxià ba!', 'Đừng suốt ngày xem điện thoại trong phòng, ra ngoài tập thể dục chút đi!', 'Stop staring at your phone indoors, go out and exercise!']
      ]
    },
    {
      id: 'h2t_work',
      icon: '💼',
      title: { vi: 'Học tập & Công việc', en: 'Study & Work' },
      items: [
        ['我们上午有三节汉语课，在二楼教室。', 'Wǒmen shàngwǔ yǒu sān jié Hànyǔ kè, zài èr lóu jiàoshì.', 'Sáng nay chúng tôi có 3 tiết tiếng Trung ở phòng tầng 2.', 'We have three Chinese classes this morning in a 2nd-floor room.'],
        ['李老师教我们怎么记住汉字的笔顺。', 'Lǐ lǎoshī jiāo wǒmen zěnme jìzhù Hànzì de bǐshùn.', 'Cô Lý dạy chúng tôi cách nhớ thứ tự nét chữ Hán.', 'Teacher Li teaches us how to remember Hanzi stroke order.'],
        ['请问这道考试题是什么意思？我没听懂。', 'Qǐngwèn zhè dào kǎoshìtí shì shénme yìsi? Wǒ méi tīngdǒng.', 'Xin hỏi câu đề thi này nghĩa là gì? Em nghe chưa hiểu.', 'What does this exam question mean? I didn’t catch it.'],
        ['谁能用中文回答老师刚才问的问题？', 'Shéi néng yòng Zhōngwén huídá lǎoshī gāngcái wèn de wèntí?', 'Ai có thể trả lời câu hỏi cô vừa nêu bằng tiếng Trung?', 'Who can answer the teacher’s question in Chinese?'],
        ['你回答得非常对，这道题没有做错！', 'Nǐ huídá de fēicháng duì, zhè dào tí méiyǒu zuòcuò!', 'Bạn trả lời vô cùng đúng, câu này không làm sai chút nào!', 'Your answer is completely right, no mistake on this one!'],
        ['我的铅笔找不到了，能借我用一下吗？', 'Wǒ de qiānbǐ zhǎo bu dào le, néng jiè wǒ yòng yíxià ma?', 'Bút chì của tôi tìm không thấy rồi, cho mượn chút được không?', 'I can’t find my pencil, may I borrow yours briefly?'],
        ['上课的时候请大家认真听讲，别说话。', 'Shàngkè de shíhou qǐng dàjiā rènzhēn tīngjiǎng, bié shuōhuà.', 'Trong giờ học mọi người chú ý nghe giảng, đừng nói chuyện.', 'Please listen carefully in class and don’t chat.'],
        ['他在那家大公司上班已经三年多了。', 'Tā zài nà jiā dà gōngsī shàngbān yǐjīng sān nián duō le.', 'Anh ấy làm ở công ty lớn đó hơn 3 năm rồi.', 'He has worked at that big company for over three years.'],
        ['今天公司有很多重要的事情要处理。', 'Jīntiān gōngsī yǒu hěn duō zhòngyào de shìqing yào chǔlǐ.', 'Hôm nay công ty có rất nhiều việc quan trọng cần xử lý.', 'There are many important matters to handle at work today.'],
        ['请告诉我明天开会的具体时间。', 'Qǐng gàosu wǒ míngtiān kāihuì de jùtǐ shíjiān.', 'Hãy cho tôi biết thời gian họp cụ thể ngày mai.', 'Please tell me the exact time of tomorrow’s meeting.'],
        ['我觉得每天坚持复习十五分钟很有用。', 'Wǒ juéde měitiān jiānchí fùxí shíwǔ fēnzhōng hěn yǒuyòng.', 'Tôi thấy mỗi ngày kiên trì ôn 15 phút rất hiệu quả.', 'I think reviewing 15 minutes every day is very effective.'],
        ['我希望今年能顺利通过HSK二级考试！', 'Wǒ xīwàng jīnnián néng shùnlì tōngguò HSK èr jí kǎoshì!', 'Tôi hy vọng năm nay thi đỗ HSK 2 thật suôn sẻ!', 'I hope to pass the HSK 2 exam smoothly this year!']
      ]
    },
    {
      id: 'h2t_transport',
      icon: '🚇',
      title: { vi: 'Giao thông & Vị trí', en: 'Transport & Directions' },
      items: [
        ['请问最近的地铁站离这里远不远？', 'Qǐngwèn zuì jìn de dìtiězhàn lí zhèlǐ yuǎn bu yuǎn?', 'Xin hỏi ga tàu điện ngầm gần nhất cách đây có xa không?', 'Is the nearest subway station far from here?'],
        ['不远，往前走五分钟，在银行右边就是。', 'Bù yuǎn, wǎng qián zǒu wǔ fēnzhōng, zài yínháng yòubiān jiù shì.', 'Không xa đâu, đi thẳng 5 phút, ngay bên phải ngân hàng.', 'Not far—walk straight 5 minutes, right next to the bank.'],
        ['学校左边是一家书店，旁边还有个公园。', 'Xuéxiào zuǒbiān shì yì jiā shūdiàn, pángbiān hái yǒu ge gōngyuán.', 'Bên trái trường học là hiệu sách, kế bên có công viên.', 'To the left of the school is a bookstore, with a park beside it.'],
        ['每天坐公共汽车上班比打车便宜多了。', 'Měitiān zuò gōnggòng qìchē shàngbān bǐ dǎchē piányi duō le.', 'Mỗi ngày đi xe buýt đi làm rẻ hơn taxi nhiều.', 'Taking the bus to work is much cheaper than a taxi.'],
        ['爸爸去机场接刚下飞机的老朋友了。', 'Bàba qù jīchǎng jiē gāng xià fēijī de lǎo péngyou le.', 'Bố ra sân bay đón người bạn cũ vừa xuống máy bay.', 'Dad went to the airport to pick up an old friend.'],
        ['这是我第一次坐船去海岛旅游！', 'Zhè shì wǒ dì-yī cì zuò chuán qù hǎidǎo lǚyóu!', 'Đây là lần đầu tiên tôi đi thuyền du lịch ngoài đảo!', 'This is my first time taking a boat to an island!'],
        ['我已经买了两张明天去上海的火车票。', 'Wǒ yǐjīng mǎi le liǎng zhāng míngtiān qù Shànghǎi de huǒchēpiào.', 'Tôi đã mua hai vé tàu ngày mai đi Thượng Hải rồi.', 'I already bought two train tickets to Shanghai for tomorrow.'],
        ['我们下午五点左右就能到宾馆。', 'Wǒmen xiàwǔ wǔ diǎn zuǒyòu jiù néng dào bīnguǎn.', 'Khoảng 5 giờ chiều là chúng ta tới khách sạn.', 'We will arrive at the hotel around 5 PM.'],
        ['请走快一点儿，公共汽车马上要开了！', 'Qǐng zǒu kuài yìdiǎnr, gōnggòng qìchē mǎshàng yào kāi le!', 'Đi nhanh chút đi, xe buýt sắp chạy rồi kìa!', 'Walk a bit faster, the bus is about to leave!'],
        ['教室外有很多人在排队买票。', 'Jiàoshì wài yǒu hěn duō rén zài páiduì mǎipiào.', 'Bên ngoài phòng có rất nhiều người đang xếp hàng mua vé.', 'Many people are lining up outside to buy tickets.'],
        ['门一直开着呢，请进房间坐吧！', 'Mén yìzhí kāi zhe ne, qǐng jìn fángjiān zuò ba!', 'Cửa vẫn đang mở sẵn đấy, mời vào phòng ngồi đi!', 'The door is open, please come into the room and sit!'],
        ['走这条新修的路去火车站最近。', 'Zǒu zhè tiáo xīn xiū de lù qù huǒchēzhàn zuì jìn.', 'Đi con đường mới làm này ra ga tàu là gần nhất.', 'Taking this newly built road to the train station is shortest.']
      ]
    },
    {
      id: 'h2t_shop',
      icon: '🛍️',
      title: { vi: 'Mua sắm & So sánh', en: 'Shopping & Comparisons' },
      items: [
        ['这件红衣服真好看，我可以试穿一下吗？', 'Zhè jiàn hóng yīfu zhēn hǎokàn, wǒ kěyǐ shìchuān yíxià ma?', 'Chiếc áo đỏ này đẹp thật, tôi mặc thử chút được không?', 'This red jacket looks great, may I try it on?'],
        ['请问这块新手表卖多少钱？', 'Qǐngwèn zhè kuài xīn shǒubiǎo mài duōshao qián?', 'Xin hỏi chiếc đồng hồ đeo tay mới này bán bao nhiêu?', 'How much is this new wristwatch?'],
        ['那部新手机太贵了，要三千多块钱！', 'Nà bù xīn shǒujī tài guì le, yào sānqiān duō kuài qián!', 'Chiếc điện thoại mới kia đắt quá, hơn 3.000 tệ lận!', 'That new phone is too expensive—over 3,000 yuan!'],
        ['这家商店卖的东西比那家便宜两百块。', 'Zhè jiā shāngdiàn mài de dōngxi bǐ nà jiā piányi liǎngbǎi kuài.', 'Đồ ở cửa hàng này bán rẻ hơn tiệm kia 200 tệ.', 'Things sold in this store are 200 yuan cheaper than that one.'],
        ['你最喜欢黑色、白色还是红色？', 'Nǐ zuì xǐhuan hēisè, báisè háishi hóngsè?', 'Bạn thích màu đen, trắng hay đỏ nhất?', 'Which color do you like best: black, white, or red?'],
        ['今天外面很冷，出门多穿一件厚衣服。', 'Jīntiān wàimiàn hěn lěng, chūmén duō chuān yí jiàn hòu yīfu.', 'Hôm nay bên ngoài lạnh lắm, ra đường mặc thêm áo dày nhé.', 'It’s cold outside today, wear an extra thick jacket.'],
        ['桌子上放着三张报纸和两张电影票。', 'Zhuōzi shàng fàng zhe sān zhāng bàozhǐ hé liǎng zhāng diànyǐngpiào.', 'Trên bàn đặt ba tờ báo và hai tấm vé xem phim.', 'Three newspapers and two movie tickets are on the table.'],
        ['朋友昨天送了我一本很有意思的新书。', 'Péngyou zuótiān sòng le wǒ yì běn hěn yǒu yìsi de xīnshū.', 'Hôm qua bạn tặng tôi một cuốn sách mới rất thú vị.', 'A friend gifted me a very interesting new book yesterday.'],
        ['这家宾馆的房间比我想的还要大。', 'Zhè jiā bīnguǎn de fángjiān bǐ wǒ xiǎng de hái yào dà.', 'Phòng của khách sạn này còn rộng hơn tôi nghĩ.', 'This hotel room is even bigger than I expected.'],
        ['姐姐的头发比去年长多了！', 'Jiějie de tóufa bǐ qùnián cháng duō le!', 'Tóc của chị gái dài hơn năm ngoái nhiều rồi!', 'My sister’s hair is much longer than last year!'],
        ['这棵树比旁边那座房子还要高。', 'Zhè kē shù bǐ pángbiān nà zuò fángzi hái yào gāo.', 'Cái cây này còn cao hơn cả ngôi nhà bên cạnh.', 'This tree is even taller than the house next to it.'],
        ['我找了半天，终于找到了最便宜的票！', 'Wǒ zhǎo le bàntiān, zhōngyú zhǎodào le zuì piányi de piào!', 'Tôi tìm mãi cuối cùng cũng thấy tấm vé rẻ nhất!', 'I searched forever and finally found the cheapest ticket!']
      ]
    },
    {
      id: 'h2t_weather',
      icon: '🌤️',
      title: { vi: 'Thời tiết & Cảm xúc', en: 'Weather & Feelings' },
      items: [
        ['今天是晴天，天气比昨天暖和多了！', 'Jīntiān shì qíngtiān, tiānqì bǐ zuótiān nuǎnhuo duō le!', 'Hôm nay trời nắng đẹp, ấm hơn hôm qua nhiều!', 'Today is sunny and much warmer than yesterday!'],
        ['天突然阴了，下午可能会下大雨。', 'Tiān tūrán yīn le, xiàwǔ kěnéng huì xià dàyǔ.', 'Trời bỗng âm u rồi, chiều có thể mưa to đấy.', 'It suddenly turned overcast; it might pour this afternoon.'],
        ['北京冬天常常下雪，外面一片白色！', 'Běijīng dōngtiān chángcháng xiàxuě, wàimiàn yípiàn báisè!', 'Mùa đông Bắc Kinh hay có tuyết rơi, bên ngoài trắng xóa!', 'It often snows in Beijing winters, turning everything white!'],
        ['天黑了，快点儿回家吃饭吧！', 'Tiān hēi le, kuài diǎnr huí jiā chīfàn ba!', 'Trời tối rồi, mau về nhà ăn cơm đi thôi!', 'It’s getting dark, hurry home for dinner!'],
        ['今天考试拿了第一名，我非常快乐！', 'Jīntiān kǎoshì ná le dì-yī míng, wǒ fēicháng kuàilè!', 'Hôm nay thi đứng hạng nhất, tôi vui quá trời!', 'I got first place on today’s test and feel super happy!'],
        ['听到这个好消息，大家都开心地笑了。', 'Tīngdào zhège hǎo xiāoxi, dàjiā dōu kāixīn de xiào le.', 'Nghe tin tốt này, ai nấy đều bật cười hạnh phúc.', 'Everyone smiled happily upon hearing the good news.'],
        ['最近工作太忙了，我真想放假去旅游。', 'Zuìjìn gōngzuò tài máng le, wǒ zhēn xiǎng fàngjià qù lǚyóu.', 'Dạo này công việc bận quá, tôi thật muốn nghỉ phép đi du lịch.', 'Work is so busy lately, I really want a vacation trip.'],
        ['虽然今天走了很远的路，但是我很开心。', 'Suīrán jīntiān zǒu le hěn yuǎn de lù, dànshì wǒ hěn kāixīn.', 'Tuy hôm nay đi bộ rất xa nhưng tôi rất vui.', 'Although I walked a long way today, I feel happy.'],
        ['请问今天外面风大吗？冷不冷？', 'Qǐngwèn jīntiān wàimiàn fēng dà ma? Lěng bu lěng?', 'Cho hỏi hôm nay ngoài trời gió có to không, lạnh không?', 'Is it windy outside today? Is it cold?'],
        ['雨停了，我们可以出去散步啦！', 'Yǔ tíng le, wǒmen kěyǐ chūqù sànbù la!', 'Tạnh mưa rồi, chúng ta ra ngoài đi dạo được rồi!', 'The rain stopped, we can go out for a walk now!'],
        ['明天天气预报说是个大晴天。', 'Míngtiān tiānqì yùbào shuō shì ge dà qíngtiān.', 'Dự báo thời tiết bảo ngày mai nắng đẹp.', 'The forecast says tomorrow will be bright and sunny.'],
        ['这里一年四季的风景都非常漂亮！', 'Zhèlǐ yìnián sìjì de fēngjǐng dōu fēicháng piàoliang!', 'Phong cảnh bốn mùa ở đây mùa nào cũng rất đẹp!', 'The scenery here is gorgeous all four seasons!']
      ]
    },
    {
      id: 'h2t_help',
      icon: '💬',
      title: { vi: 'Hỏi đáp & Nhờ giúp đỡ', en: 'Requests & Helping' },
      items: [
        ['请问，我可以坐在这里看书吗？', 'Qǐngwèn, wǒ kěyǐ zuò zài zhèlǐ kànshū ma?', 'Xin hỏi tôi có thể ngồi đây đọc sách không?', 'Excuse me, may I sit here and read?'],
        ['对不起，刚才是我打错电话了！', 'Duìbuqǐ, gāngcái shì wǒ dǎcuò diànhuà le!', 'Xin lỗi nhé, lúc nãy tôi gọi nhầm số rồi!', 'Sorry, I dialed the wrong number earlier!'],
        ['麻烦你帮我把教室的门关一下，谢谢！', 'Máfan nǐ bāng wǒ bǎ jiàoshì de mén guān yíxià, xièxie!', 'Phiền bạn đóng giúp cửa phòng học chút nhé, cảm ơn!', 'Please help me close the classroom door, thanks!'],
        ['请说慢一点儿，刚才那句话我没听清楚。', 'Qǐng shuō màn yìdiǎnr, gāngcái nà jù huà wǒ méi tīng qīngchu.', 'Làm ơn nói chậm chút, câu vừa nãy tôi nghe chưa rõ.', 'Please speak slower, I didn’t catch that last sentence.'],
        ['请你再读一遍这个新词给我听吧！', 'Qǐng nǐ zài dú yíbiàn zhège xīncí gěi wǒ tīng ba!', 'Bạn đọc lại từ mới này thêm một lần cho tôi nghe nhé!', 'Please read this new word once more for me!'],
        ['你知道去火车站的公共汽车在哪儿坐吗？', 'Nǐ zhīdào qù huǒchēzhàn de gōnggòng qìchē zài nǎr zuò ma?', 'Bạn có biết đón xe buýt ra ga tàu hỏa ở đâu không?', 'Do you know where to catch the bus to the train station?'],
        ['我昨天给爸爸打了一个很长的电话。', 'Wǒ zuótiān gěi bàba dǎ le yí ge hěn cháng de diànhuà.', 'Hôm qua tôi gọi một cuộc điện thoại rất dài cho bố.', 'Yesterday I had a very long phone call with Dad.'],
        ['老师让我帮新同学找一下教室。', 'Lǎoshī ràng wǒ bāng xīn tóngxué zhǎo yíxià jiàoshì.', 'Cô giáo bảo tôi giúp bạn học mới tìm phòng học.', 'The teacher asked me to help the new classmate find the room.'],
        ['没问题，有需要帮忙的地方随时告诉我！', 'Méi wèntí, yǒu xūyào bāngmáng de dìfang suíshí gàosu wǒ!', 'Không vấn đề, cần giúp gì cứ nói tôi bất cứ lúc nào!', 'No problem, tell me anytime you need help!'],
        ['你为什么今天这么早就回家了？', 'Nǐ wèishénme jīntiān zhème zǎo jiù huí jiā le?', 'Tại sao hôm nay bạn về nhà sớm thế?', 'Why did you go home so early today?'],
        ['请问这张报纸我可以拿走看吗？', 'Qǐngwèn zhè zhāng bàozhǐ wǒ kěyǐ názǒu kàn ma?', 'Cho hỏi tờ báo này tôi mang đi đọc được không?', 'May I take this newspaper with me to read?'],
        ['非常感谢，没有你的帮助我肯定做不完！', 'Fēicháng gǎnxiè, méiyǒu nǐ de bāngzhù wǒ kěndìng zuò bu wán!', 'Cảm ơn nhiều lắm, không có bạn giúp tôi chắc chắn không làm kịp!', 'Thank you so much—without your help I couldn’t have finished!']
      ]
    },
    {
      id: 'h2t_grammar',
      icon: '🔗',
      title: { vi: 'Câu ghép & Cấu trúc HSK 2', en: 'HSK 2 Core Grammar' },
      items: [
        ['因为外面下雪了，所以我们决定在家休息。', 'Yīnwèi wàimiàn xiàxuě le, suǒyǐ wǒmen juédìng zài jiā xiūxi.', 'Bởi vì bên ngoài có tuyết rơi nên chúng tôi quyết định nghỉ ở nhà.', 'Because it’s snowing outside, we decided to rest at home.'],
        ['虽然汉字有点儿难，但是我非常喜欢写。', 'Suīrán Hànzì yǒudiǎnr nán, dànshì wǒ fēicháng xǐhuan xiě.', 'Tuy chữ Hán hơi khó nhưng tôi rất thích viết.', 'Although Hanzi is a bit hard, I really like writing it.'],
        ['除了英语以外，我还会说一点儿汉语。', 'Chúle Yīngyǔ yǐwài, wǒ hái huì shuō yìdiǎnr Hànyǔ.', 'Ngoài tiếng Anh ra, tôi còn biết nói một chút tiếng Trung.', 'Besides English, I can also speak a little Chinese.'],
        ['她汉语说得又快又标准！', 'Tā Hànyǔ shuō de yòu kuài yòu biāozhǔn!', 'Cô ấy nói tiếng Trung vừa nhanh vừa chuẩn!', 'She speaks Chinese both fast and accurately!'],
        ['我吃完晚饭就马上开始复习生词。', 'Wǒ chīwán wǎnfàn jiù mǎshàng kāishǐ fùxí shēngcí.', 'Tôi ăn tối xong liền bắt đầu ôn từ mới ngay.', 'Right after dinner I immediately start reviewing vocabulary.'],
        ['他已经去过三次中国旅游了。', 'Tā yǐjīng qù guo sān cì Zhōngguó lǚyóu le.', 'Anh ấy đã từng đi du lịch Trung Quốc ba lần rồi.', 'He has already traveled to China three times.'],
        ['这件新衣服虽然贵，但是质量真的很好。', 'Zhè jiàn xīn yīfu suīrán guì, dànshì zhìliàng zhēn de hěn hǎo.', 'Chiếc áo mới này tuy đắt nhưng chất lượng thật sự rất tốt.', 'Although this new jacket is pricey, its quality is truly great.'],
        ['今天的气温比昨天低了五度！', 'Jīntiān de qìwēn bǐ zuótiān dī le wǔ dù!', 'Nhiệt độ hôm nay thấp hơn hôm qua 5 độ!', 'Today’s temperature is five degrees lower than yesterday’s!'],
        ['从我家往左边走三百米就是地铁口。', 'Cóng wǒ jiā wǎng zuǒbiān zǒu sānbǎi mǐ jiù shì dìtiěkǒu.', 'Từ nhà tôi đi về bên trái 300m là cửa tàu điện ngầm.', 'Walk 300 meters left from my home to reach the subway entrance.'],
        ['桌子上放着一杯热茶和几本中文书。', 'Zhuōzi shàng fàng zhe yì bēi rè chá hé jǐ běn Zhōngwénshū.', 'Trên bàn đang đặt một ly trà nóng và vài quyển sách tiếng Trung.', 'A cup of hot tea and several Chinese books are sitting on the desk.'],
        ['因为昨晚睡太晚，所以他今天非常累。', 'Yīnwèi zuówǎn shuì tài wǎn, suǒyǐ tā jīntiān fēicháng lèi.', 'Bởi vì tối qua ngủ muộn quá nên hôm nay cậu ấy rất mệt.', 'Because he slept too late last night, he is very tired today.'],
        ['只要每天努力一点儿，汉语就会越说越好！', 'Zhǐyào měitiān nǔlì yìdiǎnr, Hànyǔ jiù huì yuè shuō yuè hǎo!', 'Chỉ cần mỗi ngày cố gắng một chút, tiếng Trung sẽ nói càng ngày càng giỏi!', 'Just try a little each day, and your Chinese will get better and better!']
      ]
    }
  ];

  window.HSK2_DAILY_TALK = RAW_H2_TALK.map((tp) => ({
    id: tp.id,
    icon: tp.icon,
    title: tp.title,
    sentences: tp.items.map((it, idx) => ({
      id: `${tp.id}_${idx + 1}`,
      zh: it[0],
      py: it[1],
      vi: it[2],
      en: it[3]
    }))
  }));

  // 25 Hội thoại chuẩn HSK 2 phục vụ Đề Thi Thử (Listening Part 3/4 + Reading Comprehension)
  // Format: [id, lineA, lineB, qZh, qVi, qEn, ansIdx, [opt0Vi, opt1Vi, opt2Vi], [opt0En, opt1En, opt2En], stmtZh, stmtTrue]
  const RAW_DIALOGUES = [
    ['d01', '明天上午九点你有时间吗？我们一起去买书吧。', '上午我要去医院看病，下午两点以后才有空。', '男的上午要做什么？', 'Người nam làm gì buổi sáng?', 'What is the man doing in the morning?', 1, ['Đi mua sách', 'Đi bệnh viện khám bệnh', 'Đi học tiếng Trung'], ['Buy books', 'Go to the hospital', 'Study Chinese'], '他上午要去医院。', true],
    ['d02', '服务员，我要一碗牛肉面条和一杯冰水。', '不好意思，牛肉面卖完了，羊肉面条也很好吃。', '这里现在没有哪种面？', 'Quán hiện hết món mì nào?', 'Which noodles are sold out?', 0, ['Mì thịt bò', 'Mì thịt cừu', 'Mì hải sản'], ['Beef noodles', 'Lamb noodles', 'Seafood noodles'], '饭馆的羊肉面条卖完了。', false],
    ['d03', '你每天怎么去公司上班？坐公共汽车吗？', '以前坐公交，现在家旁边开了新地铁站，坐地铁快多了。', '他现在怎么去上班？', 'Bây giờ anh ấy đi làm bằng gì?', 'How does he commute now?', 2, ['Đi xe buýt', 'Đi xe đạp', 'Đi tàu điện ngầm'], ['By bus', 'By bicycle', 'By subway'], '他现在坐地铁上班。', true],
    ['d04', '这件白衣服真漂亮，多少钱？', '三百块。不过那件红的今天打折，只要两百块。', '红衣服比白衣服便宜多少？', 'Áo đỏ rẻ hơn áo trắng bao nhiêu?', 'How much cheaper is the red shirt?', 1, ['50 tệ', '100 tệ', '200 tệ'], ['50 yuan', '100 yuan', '200 yuan'], '白衣服比红衣服便宜。', false],
    ['d05', '已经晚上十点了，你怎么还在看报纸？', '明天要考试，但我刚学完两小时汉语，看会儿报纸休息一下。', '他为什么在看报纸？', 'Tại sao anh ấy đang đọc báo?', 'Why is he reading the newspaper?', 0, ['Để nghỉ ngơi sau khi học', 'Vì không có việc làm', 'Vì tìm vé xem phim'], ['To rest after studying', 'Because he is bored', 'Looking for movie tickets'], '他已经学了两个小时汉语。', true],
    ['d06', '请问机场离这家宾馆远吗？', '不算远，坐出租车往右边走二十分钟就到了。', '去机场坐出租车要多久？', 'Đi taxi ra sân bay mất bao lâu?', 'How long is a taxi to the airport?', 1, ['10 phút', '20 phút', '50 phút'], ['10 minutes', '20 minutes', '50 minutes'], '宾馆离机场非常远，要两小时。', false],
    ['d07', '你吃过这家店的西瓜吗？', '吃过！又大又甜，昨天我买了两个，一共才花了三十块。', '昨天一个西瓜多少钱？', 'Hôm qua một quả dưa hấu bao nhiêu tiền?', 'How much was one watermelon yesterday?', 0, ['15 tệ', '30 tệ', '60 tệ'], ['15 yuan', '30 yuan', '60 yuan'], '他觉得这里的西瓜很甜。', true],
    ['d08', '下周六是妈妈的生日，你准备送她什么礼物？', '我打算送她一块新手表，哥哥准备买一件黑外套。', '说话人准备送妈妈什么？', 'Người nói định tặng mẹ gì?', 'What will the speaker give Mom?', 2, ['Áo khoác đen', 'Điện thoại mới', 'Đồng hồ đeo tay mới'], ['Black jacket', 'New phone', 'New wristwatch'], '哥哥准备送妈妈手表。', false],
    ['d09', '外面天阴了，今天下午可能会下雨。', '真的吗？那我们别去公园跑步了，去体育馆打篮球吧！', '他们下午决定做什么？', 'Chiều nay họ quyết định làm gì?', 'What do they decide to do this afternoon?', 1, ['Ra công viên chạy bộ', 'Đi nhà thi đấu chơi bóng rổ', 'Đi biển bơi lội'], ['Jog in the park', 'Play basketball indoors', 'Swim at the beach'], '今天下午他们要去打篮球。', true],
    ['d10', '请问教室外面那个高高的男人是谁？', '他姓王，是新来教我们写汉字的王老师。', '王老师教什么？', 'Thầy Vương dạy môn gì?', 'What does Teacher Wang teach?', 0, ['Viết chữ Hán', 'Hát và nhảy múa', 'Bơi lội'], ['Writing Hanzi', 'Singing and dancing', 'Swimming'], '王老师是教跳舞的老师。', false],
    ['d11', '你怎么今天走路这么慢？是不是生病了？', '没生病，就是昨天踢足球踢了三个小时，今天腿太累了。', '他为什么走得慢？', 'Tại sao anh ấy đi chậm?', 'Why is he walking slowly?', 2, ['Vì bị ốm sốt', 'Vì mang nhiều sách', 'Vì hôm qua đá bóng mệt chân'], ['He has a fever', 'Carrying heavy books', 'Legs tired from soccer yesterday'], '他昨天踢足球踢得很累。', true],
    ['d12', '这个药每天吃几次？饭前还是饭后？', '每天两次，早上和晚上饭后各吃两片，多喝温水。', '一天一共要吃几片药？', 'Một ngày uống tổng cộng mấy viên?', 'How many pills total per day?', 1, ['2 viên', '4 viên', '6 viên'], ['2 pills', '4 pills', '6 pills'], '这个药必须在饭前吃。', false],
    ['d13', '你去过北京吗？北京冬天冷不冷？', '去年十二月我去过一次，非常冷，还下了好几场大雪！', '他什么时候去过北京？', 'Anh ấy đi Bắc Kinh khi nào?', 'When did he visit Beijing?', 0, ['Tháng 12 năm ngoái', 'Mùa hè năm nay', 'Tháng 5 năm ngoái'], ['Last December', 'This summer', 'Last May'], '他去北京的时候下雪了。', true],
    ['d14', '我的铅笔找不到了，你的能借我用一下吗？', '桌子上放着两支红铅笔，你随便拿一支吧。', '铅笔放在哪里？', 'Bút chì đặt ở đâu?', 'Where are the pencils?', 1, ['Trong cặp sách', 'Trên mặt bàn', 'Dưới cái ghế'], ['In the bag', 'On the desk', 'Under the chair'], '桌子上没有铅笔。', false],
    ['d15', '你觉得昨天那部新电影怎么样？', '虽然票价有点儿贵，但是故事非常有意思，大家看了都笑了。', '他对这部电影的看法是什么？', 'Anh ấy nhận xét phim thế nào?', 'What does he think of the movie?', 2, ['Vé rẻ nhưng phim chán', 'Không hiểu nội dung', 'Vé hơi đắt nhưng rất hay'], ['Cheap but boring', 'Confusing plot', 'A bit pricey but very fun'], '他非常喜欢昨天那部电影。', true],
    ['d16', '请问从火车站怎么去你们学校？', '坐302路公共汽车，或者骑自行车往左边走十分钟就到。', '骑自行车去学校要多久？', 'Đạp xe đến trường mất bao lâu?', 'How long by bike to the school?', 0, ['10 phút', '30 phút', '1 tiếng'], ['10 minutes', '30 minutes', '1 hour'], '去学校要往右边走一小时。', false],
    ['d17', '姐姐，你早上喝咖啡还是喝牛奶？', '我喝一杯热牛奶和一个鸡蛋就行，晚上才偶尔喝咖啡。', '姐姐早上想喝什么？', 'Chị gái muốn uống gì buổi sáng?', 'What does the sister want this morning?', 1, ['Cà phê đen', 'Sữa bò nóng', 'Trà xanh'], ['Black coffee', 'Warm milk', 'Green tea'], '姐姐早上准备喝热牛奶。', true],
    ['d18', '这道考试题你做对了吗？', '第一遍我算错了，后来再仔细看了一遍，终于改对了！', '他最后把题做对了吗？', 'Cuối cùng cậu ấy làm đúng câu đó không?', 'Did he get it right in the end?', 0, ['Đã sửa lại đúng', 'Vẫn làm sai', 'Bỏ qua không làm'], ['Fixed it and got it right', 'Still got it wrong', 'Skipped it'], '他第一遍就把题做对了。', false],
    ['d19', '周末你妻子准备带你和孩子去哪儿玩？', '她说周六带孩子去游泳，周日去爷爷家吃鱼和面条。', '他们周六去做什么？', 'Thứ Bảy họ đi làm gì?', 'What are they doing Saturday?', 2, ['Thăm ông nội', 'Đi siêu thị', 'Đưa con đi bơi'], ['Visit Grandpa', 'Go shopping', 'Take the kid swimming'], '他们周日要去爷爷家吃饭。', true],
    ['d20', '喂，请问是张先生吗？您的新手机已经到店了。', '对不起，我姓刘，您可能打错电话了！', '为什么打错了？', 'Tại sao gọi nhầm?', 'Why was it a wrong number?', 1, ['Cửa hàng đóng cửa', 'Người nghe họ Lưu không phải họ Trương', 'Điện thoại hết pin'], ['Store is closed', 'Receiver’s surname is Liu, not Zhang', 'Phone battery died'], '接电话的人姓张。', false],
    ['d21', '你姐姐唱歌和跳舞都很厉害吗？', '她跳舞跳得非常棒，唱歌一般般，但弟弟唱歌最好听。', '谁唱歌最好听？', 'Ai hát hay nhất?', 'Who sings the best?', 2, ['Chị gái', 'Anh trai', 'Em trai'], ['Older sister', 'Older brother', 'Younger brother'], '姐姐非常擅长跳舞。', true],
    ['d22', '这间房间很干净，离地铁也很近，就是租金有点儿高。', '虽然贵了一点儿，但是每天能少走半小时路，非常值得！', '房间最大的优点是什么？', 'Ưu điểm lớn nhất của phòng là gì?', 'What is the room’s biggest advantage?', 0, ['Sạch sẽ và gần tàu điện ngầm', 'Tiền thuê siêu rẻ', 'Có hồ bơi riêng'], ['Clean and close to the subway', 'Super cheap rent', 'Private pool'], '说话人觉得租这间房间很值得。', true],
    ['d23', '明天早上七点就要坐船去小岛，你行李准备好了吗？', '衣服和药都放好了，就差买两张船票和一些水果了。', '还有什么没准备好？', 'Còn thứ gì chưa chuẩn bị?', 'What is still not ready?', 1, ['Quần áo và thuốc', 'Vé tàu thủy và trái cây', 'Hộ chiếu và tiền'], ['Clothes and medicine', 'Boat tickets and fruit', 'Passport and cash'], '他已经买好船票了。', false],
    ['d24', '老师，您说得太快了，这句话我没听懂。', '不好意思，那我放慢速度再读一遍，大家仔细听！', '学生请老师做什么？', 'Học sinh nhờ cô giáo làm gì?', 'What did the student ask the teacher to do?', 0, ['Đọc chậm lại thêm một lần', 'Cho nghỉ giải lao', 'Đổi bài học khác'], ['Read it again more slowly', 'Take a break', 'Switch lessons'], '老师答应慢一点儿再读一遍。', true],
    ['d25', '今年冬天你打算去哪里旅游？', '因为南方天气比北方暖和得多，所以我准备坐飞机去南方看海。', '他为什么想去南方？', 'Tại sao anh ấy muốn đi miền Nam?', 'Why does he want to go south?', 2, ['Vì vé máy bay rẻ', 'Vì thích xem tuyết', 'Vì thời tiết miền Nam ấm hơn nhiều'], ['Cheap flights', 'Loves snow', 'Weather is much warmer south'], '他准备坐火车去北方。', false]
  ];

  window.HSK2_EXAM_DIALOGUES = RAW_DIALOGUES.map((d) => ({
    id: d[0],
    a: d[1],
    b: d[2],
    qZh: d[3],
    qVi: d[4],
    qEn: d[5],
    ans: d[6],
    optsVi: d[7],
    optsEn: d[8],
    stmtZh: d[9],
    stmtTrue: d[10]
  }));
})();
