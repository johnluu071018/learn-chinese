// ===== LEARN CHINESE HSK 2 - UPDATE 3.0 (150 OFFICIAL HSK 2 WORDS + 150 CONTEXT SENTENCES) =====
(function () {
  // Format mỗi từ: [id, hanzi, pinyin, vi, en, icon, exZh, exPy, exVi, exEn]
  const RAW_STAGES = [
    {
      order: 1,
      title: { vi: 'Thời gian & Trạng thái', en: 'Time & States' },
      words: [
        ['h2_001', '早上', 'zǎoshang', 'Buổi sáng sớm', 'Early morning', '🌅', '我每天早上七点起床。', 'Wǒ měitiān zǎoshang qī diǎn qǐchuáng.', 'Mỗi sáng tôi thức dậy lúc 7 giờ.', 'I wake up at 7 every morning.'],
        ['h2_002', '晚上', 'wǎnshang', 'Buổi tối', 'Evening / Night', '🌙', '你晚上在家做什么？', 'Nǐ wǎnshang zài jiā zuò shénme?', 'Buổi tối bạn làm gì ở nhà?', 'What do you do at home in the evening?'],
        ['h2_003', '小时', 'xiǎoshí', 'Tiếng đồng hồ (giờ)', 'Hour', '⏳', '我每天学一个小时汉语。', 'Wǒ měitiān xué yí ge xiǎoshí Hànyǔ.', 'Mỗi ngày tôi học tiếng Trung một tiếng.', 'I study Chinese for an hour every day.'],
        ['h2_004', '时间', 'shíjiān', 'Thời gian', 'Time', '⏰', '你明天上午有时间吗？', 'Nǐ míngtiān shàngwǔ yǒu shíjiān ma?', 'Sáng mai bạn có thời gian không?', 'Do you have time tomorrow morning?'],
        ['h2_005', '去年', 'qùnián', 'Năm ngoái', 'Last year', '📆', '我去年八月去过北京。', 'Wǒ qùnián bā yuè qù guo Běijīng.', 'Tháng 8 năm ngoái tôi đã đến Bắc Kinh.', 'I went to Beijing last August.'],
        ['h2_006', '已经', 'yǐjīng', 'Đã (rồi)', 'Already', '✅', '现在已经晚上十点了。', 'Xiànzài yǐjīng wǎnshang shí diǎn le.', 'Bây giờ đã 10 giờ tối rồi.', 'It is already 10 PM now.'],
        ['h2_007', '正在', 'zhèngzài', 'Đang (làm gì)', 'In the middle of', '🔄', '妈妈正在厨房做饭呢。', 'Māma zhèngzài chúfáng zuòfàn ne.', 'Mẹ đang nấu cơm trong bếp.', 'Mom is cooking right now.'],
        ['h2_008', '准备', 'zhǔnbèi', 'Chuẩn bị', 'To prepare / Plan', '🎒', '我准备下个月去旅游。', 'Wǒ zhǔnbèi xià ge yuè qù lǚyóu.', 'Tôi chuẩn bị tháng sau đi du lịch.', 'I plan to travel next month.'],
        ['h2_009', '开始', 'kāishǐ', 'Bắt đầu', 'To begin / Start', '▶️', '电影下午三点开始。', 'Diànyǐng xiàwǔ sān diǎn kāishǐ.', 'Bộ phim bắt đầu lúc 3 giờ chiều.', 'The movie starts at 3 PM.'],
        ['h2_010', '完', 'wán', 'Xong / Hết', 'To finish', '🏁', '今天的作业我写完了。', 'Jīntiān de zuòyè wǒ xiě wán le.', 'Bài tập hôm nay tôi viết xong rồi.', 'I finished today’s homework.']
      ]
    },
    {
      order: 2,
      title: { vi: 'Gia đình & Con người', en: 'Family & People' },
      words: [
        ['h2_011', '哥哥', 'gēge', 'Anh trai', 'Older brother', '👦', '我哥哥比我高一点儿。', 'Wǒ gēge bǐ wǒ gāo yìdiǎnr.', 'Anh trai tôi cao hơn tôi một chút.', 'My older brother is a bit taller than me.'],
        ['h2_012', '姐姐', 'jiějie', 'Chị gái', 'Older sister', '👧', '我姐姐在医院工作。', 'Wǒ jiějie zài yīyuàn gōngzuò.', 'Chị gái tôi làm việc ở bệnh viện.', 'My older sister works at a hospital.'],
        ['h2_013', '弟弟', 'dìdi', 'Em trai', 'Younger brother', '🧒', '弟弟非常喜欢踢足球。', 'Dìdi fēicháng xǐhuan tī zúqiú.', 'Em trai rất thích đá bóng.', 'My younger brother loves playing soccer.'],
        ['h2_014', '妹妹', 'mèimei', 'Em gái', 'Younger sister', '🎀', '妹妹今年刚上小学。', 'Mèimei jīnnián gāng shàng xiǎoxué.', 'Em gái năm nay mới vào tiểu học.', 'My younger sister just started primary school.'],
        ['h2_015', '丈夫', 'zhàngfu', 'Chồng', 'Husband', '👨', '她丈夫是一个好医生。', 'Tā zhàngfu shì yí ge hǎo yīshēng.', 'Chồng cô ấy là một bác sĩ giỏi.', 'Her husband is a good doctor.'],
        ['h2_016', '妻子', 'qīzi', 'Vợ', 'Wife', '👩', '他每天给妻子做晚饭。', 'Tā měitiān gěi qīzi zuò wǎnfàn.', 'Anh ấy mỗi ngày nấu bữa tối cho vợ.', 'He cooks dinner for his wife every day.'],
        ['h2_017', '孩子', 'háizi', 'Trẻ em / Con cái', 'Child / Kid', '👶', '这个孩子非常聪明。', 'Zhège háizi fēicháng cōngming.', 'Đứa trẻ này rất thông minh.', 'This child is very smart.'],
        ['h2_018', '男人', 'nánrén', 'Người đàn ông', 'Man', '🧔', '那个男人是我的老师。', 'Nàge nánrén shì wǒ de lǎoshī.', 'Người đàn ông kia là thầy giáo tôi.', 'That man is my teacher.'],
        ['h2_019', '女人', 'nǚrén', 'Người phụ nữ', 'Woman', '👩‍🦰', '穿红衣服的女人是我阿姨。', 'Chuān hóng yīfu de nǚrén shì wǒ āyí.', 'Người phụ nữ mặc áo đỏ là dì tôi.', 'The woman in red is my aunt.'],
        ['h2_020', '服务员', 'fúwùyuán', 'Nhân viên phục vụ', 'Waiter / Attendant', '🧑‍🍳', '服务员，请给我一杯水。', 'Fúwùyuán, qǐng gěi wǒ yì bēi shuǐ.', 'Phục vụ ơi, cho tôi một cốc nước nhé.', 'Waiter, please give me a glass of water.']
      ]
    },
    {
      order: 3,
      title: { vi: 'Ăn uống & Sức khỏe', en: 'Food & Health' },
      words: [
        ['h2_021', '牛奶', 'niúnǎi', 'Sữa bò', 'Milk', '🥛', '我每天早上都喝牛奶。', 'Wǒ měitiān zǎoshang dōu hē niúnǎi.', 'Mỗi sáng tôi đều uống sữa.', 'I drink milk every morning.'],
        ['h2_022', '鸡蛋', 'jīdàn', 'Trứng gà', 'Egg', '🥚', '早饭我吃了一个鸡蛋。', 'Zǎofàn wǒ chī le yí ge jīdàn.', 'Bữa sáng tôi ăn một quả trứng gà.', 'I ate an egg for breakfast.'],
        ['h2_023', '西瓜', 'xīguā', 'Dưa hấu', 'Watermelon', '🍉', '夏天的西瓜又甜又好吃。', 'Xiàtiān de xīguā yòu tián yòu hǎochī.', 'Dưa hấu mùa hè vừa ngọt vừa ngon.', 'Summer watermelon is sweet and delicious.'],
        ['h2_024', '面条', 'miàntiáo', 'Mì sợi', 'Noodles', '🍜', '妈妈做的面条最好吃。', 'Māma zuò de miàntiáo zuì hǎochī.', 'Mì mẹ nấu là ngon nhất.', 'The noodles Mom makes are the best.'],
        ['h2_025', '咖啡', 'kāfēi', 'Cà phê', 'Coffee', '☕', '晚上喝咖啡会睡不着。', 'Wǎnshang hē kāfēi huì shuì bu zháo.', 'Tối uống cà phê sẽ không ngủ được.', 'Drinking coffee at night keeps you awake.'],
        ['h2_026', '羊肉', 'yángròu', 'Thịt cừu / dê', 'Mutton / Lamb', '🍖', '这家饭馆的羊肉很有名。', 'Zhè jiā fànguǎn de yángròu hěn yǒumíng.', 'Thịt cừu ở quán này rất nổi tiếng.', 'This restaurant’s lamb is famous.'],
        ['h2_027', '鱼', 'yú', 'Cá', 'Fish', '🐟', '小猫最喜欢吃鱼了。', 'Xiǎo māo zuì xǐhuan chī yú le.', 'Mèo con thích ăn cá nhất.', 'The kitten loves eating fish the most.'],
        ['h2_028', '药', 'yào', 'Thuốc', 'Medicine', '💊', '医生让我每天吃两次药。', 'Yīshēng ràng wǒ měitiān chī liǎng cì yào.', 'Bác sĩ bảo tôi mỗi ngày uống thuốc 2 lần.', 'The doctor told me to take medicine twice a day.'],
        ['h2_029', '身体', 'shēntǐ', 'Cơ thể / Sức khỏe', 'Body / Health', '💪', '多运动对身体非常好。', 'Duō yùndòng duì shēntǐ fēicháng hǎo.', 'Tập thể dục nhiều rất tốt cho sức khỏe.', 'More exercise is great for your health.'],
        ['h2_030', '生病', 'shēngbìng', 'Bị ốm / Bị bệnh', 'To get sick', '🤒', '他生病了，今天没来上课。', 'Tā shēngbìng le, jīntiān méi lái shàngkè.', 'Cậu ấy bị ốm nên hôm nay không đi học.', 'He is sick and did not come to class today.']
      ]
    },
    {
      order: 4,
      title: { vi: 'Thể thao & Sinh hoạt', en: 'Sports & Activities' },
      words: [
        ['h2_031', '起床', 'qǐchuáng', 'Thức dậy', 'To get up', '🛏️', '星期天我九点才起床。', 'Xīngqītiān wǒ jiǔ diǎn cái qǐchuáng.', 'Chủ nhật 9 giờ tôi mới thức dậy.', 'On Sunday I don’t get up until 9.'],
        ['h2_032', '休息', 'xiūxi', 'Nghỉ ngơi', 'To rest', '🛋️', '你太累了，快休息一下吧。', 'Nǐ tài lèi le, kuài xiūxi yíxià ba.', 'Bạn mệt quá rồi, mau nghỉ ngơi chút đi.', 'You are too tired, take a short rest.'],
        ['h2_033', '跑步', 'pǎobù', 'Chạy bộ', 'To run / Jog', '🏃', '爸爸每天早上出去跑步。', 'Bàba měitiān zǎoshang chūqù pǎobù.', 'Mỗi sáng bố đều ra ngoài chạy bộ.', 'Dad goes jogging every morning.'],
        ['h2_034', '游泳', 'yóuyǒng', 'Bơi lội', 'To swim', '🏊', '天很热，我们去游泳吧！', 'Tiān hěn rè, wǒmen qù yóuyǒng ba!', 'Trời nóng quá, chúng ta đi bơi đi!', 'It is hot, let’s go swimming!'],
        ['h2_035', '踢足球', 'tī zúqiú', 'Đá bóng', 'To play soccer', '⚽', '周末我和朋友一起踢足球。', 'Zhōumò wǒ hé péngyou yìqǐ tī zúqiú.', 'Cuối tuần tôi đá bóng cùng bạn bè.', 'I play soccer with friends on weekends.'],
        ['h2_036', '打篮球', 'dǎ lánqiú', 'Chơi bóng rổ', 'To play basketball', '🏀', '哥哥打篮球打得非常好。', 'Gēge dǎ lánqiú dǎ de fēicháng hǎo.', 'Anh trai chơi bóng rổ rất giỏi.', 'My older brother plays basketball very well.'],
        ['h2_037', '跳舞', 'tiàowǔ', 'Nhảy múa / Khiêu vũ', 'To dance', '💃', '妹妹喜欢一边唱歌一边跳舞。', 'Mèimei xǐhuan yìbiān chànggē yìbiān tiàowǔ.', 'Em gái thích vừa hát vừa nhảy.', 'My sister likes singing while dancing.'],
        ['h2_038', '唱歌', 'chànggē', 'Ca hát', 'To sing', '🎤', '她唱歌的声音非常好听。', 'Tā chànggē de shēngyīn fēicháng hǎotīng.', 'Giọng hát của cô ấy rất hay.', 'Her singing voice sounds wonderful.'],
        ['h2_039', '旅游', 'lǚyóu', 'Du lịch', 'To travel', '🧳', '今年夏天我们想去中国旅游。', 'Jīnnián xiàtiān wǒmen xiǎng qù Zhōngguó lǚyóu.', 'Hè năm nay chúng tôi muốn đi du lịch Trung Quốc.', 'We want to travel to China this summer.'],
        ['h2_040', '运动', 'yùndòng', 'Thể thao / Vận động', 'Exercise / Sports', '🏅', '你最喜欢什么运动？', 'Nǐ zuì xǐhuan shénme yùndòng?', 'Bạn thích môn thể thao nào nhất?', 'What sport do you like best?']
      ]
    },
    {
      order: 5,
      title: { vi: 'Học tập & Công việc', en: 'Study & Work' },
      words: [
        ['h2_041', '考试', 'kǎoshì', 'Kỳ thi / Thi cử', 'Exam / Test', '📝', '明天的汉语考试我不怕。', 'Míngtiān de Hànyǔ kǎoshì wǒ bú pà.', 'Kỳ thi tiếng Trung ngày mai tôi không sợ.', 'I am not afraid of tomorrow’s Chinese exam.'],
        ['h2_042', '题', 'tí', 'Câu hỏi / Đề bài', 'Question / Problem', '❓', '这道考试题有点儿难。', 'Zhè dào kǎoshì tí yǒudiǎnr nán.', 'Câu đề thi này hơi khó một chút.', 'This exam question is a bit hard.'],
        ['h2_043', '课', 'kè', 'Tiết học / Bài học', 'Class / Lesson', '📘', '我们上午有三节汉语课。', 'Wǒmen shàngwǔ yǒu sān jié Hànyǔ kè.', 'Buổi sáng chúng tôi có 3 tiết tiếng Trung.', 'We have three Chinese classes in the morning.'],
        ['h2_044', '教室', 'jiàoshì', 'Phòng học', 'Classroom', '🏫', '学生们都在教室里看书。', 'Xuéshengmen dōu zài jiàoshì lǐ kànshū.', 'Các học sinh đều đang đọc sách trong lớp.', 'The students are reading in the classroom.'],
        ['h2_045', '铅笔', 'qiānbǐ', 'Bút chì', 'Pencil', '✏️', '你能借给我一支铅笔吗？', 'Nǐ néng jiè gěi wǒ yì zhī qiānbǐ ma?', 'Bạn cho tôi mượn một cây bút chì được không?', 'Can you lend me a pencil?'],
        ['h2_046', '报纸', 'bàozhǐ', 'Tờ báo', 'Newspaper', '📰', '爷爷每天早上都看报纸。', 'Yéye měitiān zǎoshang dōu kàn bàozhǐ.', 'Ông nội mỗi sáng đều đọc báo.', 'Grandpa reads the newspaper every morning.'],
        ['h2_047', '公司', 'gōngsī', 'Công ty', 'Company', '🏢', '他在这家公司工作五年了。', 'Tā zài zhè jiā gōngsī gōngzuò wǔ nián le.', 'Anh ấy làm ở công ty này 5 năm rồi.', 'He has worked at this company for 5 years.'],
        ['h2_048', '上班', 'shàngbān', 'Đi làm', 'To go to work', '💼', '妈妈每天坐地铁去上班。', 'Māma měitiān zuò dìtiě qù shàngbān.', 'Mẹ mỗi ngày đi tàu điện ngầm đi làm.', 'Mom takes the subway to work every day.'],
        ['h2_049', '事情', 'shìqing', 'Công việc / Sự việc', 'Matter / Affair', '📋', '今天我有很重要的事情。', 'Jīntiān wǒ yǒu hěn zhòngyào de shìqing.', 'Hôm nay tôi có việc rất quan trọng.', 'I have something very important today.'],
        ['h2_050', '问题', 'wèntí', 'Vấn đề / Câu hỏi', 'Question / Problem', '💡', '老师，我有一个问题想问您。', 'Lǎoshī, wǒ yǒu yí ge wèntí xiǎng wèn nín.', 'Thưa thầy, em có một câu hỏi muốn hỏi ạ.', 'Teacher, I have a question to ask you.']
      ]
    },
    {
      order: 6,
      title: { vi: 'Giao tiếp & Nhận thức', en: 'Talk & Understanding' },
      words: [
        ['h2_051', '告诉', 'gàosu', 'Nói cho biết / Kể lại', 'To tell', '🗣️', '请告诉我你的电话号码。', 'Qǐng gàosu wǒ nǐ de diànhuà hàomǎ.', 'Hãy cho tôi biết số điện thoại của bạn.', 'Please tell me your phone number.'],
        ['h2_052', '问', 'wèn', 'Hỏi', 'To ask', '🙋', '不懂的地方可以问老师。', 'Bù dǒng de dìfang kěyǐ wèn lǎoshī.', 'Chỗ nào không hiểu có thể hỏi thầy cô.', 'You can ask the teacher what you don’t understand.'],
        ['h2_053', '回答', 'huídá', 'Trả lời', 'To answer / Reply', '💬', '谁能回答这个问题？', 'Shéi néng huídá zhège wèntí?', 'Ai có thể trả lời câu hỏi này?', 'Who can answer this question?'],
        ['h2_054', '说话', 'shuōhuà', 'Nói chuyện', 'To speak / Talk', '🗨️', '上课的时候不要说话。', 'Shàngkè de shíhou búyào shuōhuà.', 'Trong giờ học đừng nói chuyện riêng.', 'Do not talk during class.'],
        ['h2_055', '意思', 'yìsi', 'Ý nghĩa', 'Meaning', '📖', '请问这个词是什么意思？', 'Qǐngwèn zhège cí shì shénme yìsi?', 'Xin hỏi từ này có nghĩa là gì?', 'Excuse me, what does this word mean?'],
        ['h2_056', '介绍', 'jièshào', 'Giới thiệu', 'To introduce', '🤝', '我来介绍一下我的新朋友。', 'Wǒ lái jièshào yíxià wǒ de xīn péngyou.', 'Để tôi giới thiệu bạn mới của tôi nhé.', 'Let me introduce my new friend.'],
        ['h2_057', '帮助', 'bāngzhù', 'Giúp đỡ', 'To help', '🤲', '谢谢你一直帮助我学汉语。', 'Xièxie nǐ yìzhí bāngzhù wǒ xué Hànyǔ.', 'Cảm ơn bạn luôn giúp tôi học tiếng Trung.', 'Thank you for always helping me learn Chinese.'],
        ['h2_058', '希望', 'xīwàng', 'Hy vọng', 'To hope / Wish', '🌟', '我希望今年能通过HSK二级。', 'Wǒ xīwàng jīnnián néng tōngguò HSK èr jí.', 'Tôi hy vọng năm nay đỗ HSK 2.', 'I hope to pass HSK 2 this year.'],
        ['h2_059', '觉得', 'juéde', 'Cảm thấy / Cho rằng', 'To feel / Think', '🤔', '我觉得学汉字很有意思。', 'Wǒ juéde xué Hànzì hěn yǒu yìsi.', 'Tôi thấy học chữ Hán rất thú vị.', 'I think learning Hanzi is very interesting.'],
        ['h2_060', '懂', 'dǒng', 'Hiểu', 'To understand', '🧠', '老师说得很慢，我都听懂了。', 'Lǎoshī shuō de hěn màn, wǒ dōu tīng dǒng le.', 'Cô nói rất chậm nên tôi đều nghe hiểu hết.', 'The teacher spoke slowly, I understood everything.']
      ]
    },
    {
      order: 7,
      title: { vi: 'Giao thông & Địa điểm', en: 'Transport & Places' },
      words: [
        ['h2_061', '公共汽车', 'gōnggòng qìchē', 'Xe buýt', 'Bus', '🚌', '我坐公共汽车去学校。', 'Wǒ zuò gōnggòng qìchē qù xuéxiào.', 'Tôi đi xe buýt đến trường.', 'I take the bus to school.'],
        ['h2_062', '地铁', 'dìtiě', 'Tàu điện ngầm', 'Subway / Metro', '🚇', '坐地铁上班又快又便宜。', 'Zuò dìtiě shàngbān yòu kuài yòu piányi.', 'Đi tàu điện ngầm đi làm vừa nhanh vừa rẻ.', 'Taking the subway to work is fast and cheap.'],
        ['h2_063', '船', 'chuán', 'Thuyền / Tàu thủy', 'Boat / Ship', '⛵', '我们明天坐船去那个小岛。', 'Wǒmen míngtiān zuò chuán qù nàge xiǎo dǎo.', 'Ngày mai chúng ta đi thuyền ra hòn đảo nhỏ kia.', 'Tomorrow we take a boat to that small island.'],
        ['h2_064', '自行车', 'zìxíngchē', 'Xe đạp', 'Bicycle', '🚲', '我喜欢骑自行车去公园。', 'Wǒ xǐhuan qí zìxíngchē qù gōngyuán.', 'Tôi thích đạp xe đi công viên.', 'I like riding a bike to the park.'],
        ['h2_065', '机场', 'jīchǎng', 'Sân bay', 'Airport', '🛫', '爸爸去机场接他的朋友。', 'Bàba qù jīchǎng jiē tā de péngyou.', 'Bố ra sân bay đón bạn của bố.', 'Dad went to the airport to pick up his friend.'],
        ['h2_066', '宾馆', 'bīnguǎn', 'Khách sạn', 'Hotel', '🏨', '这家宾馆的房间很干净。', 'Zhè jiā bīnguǎn de fángjiān hěn gānjìng.', 'Phòng của khách sạn này rất sạch sẽ.', 'The rooms in this hotel are very clean.'],
        ['h2_067', '房间', 'fángjiān', 'Căn phòng', 'Room', '🚪', '我的房间里有一张大桌子。', 'Wǒ de fángjiān lǐ yǒu yì zhāng dà zhuōzi.', 'Trong phòng tôi có một cái bàn lớn.', 'There is a big desk in my room.'],
        ['h2_068', '门', 'mén', 'Cửa', 'Door / Gate', '🚪', '外面很冷，请把门关上。', 'Wàimiàn hěn lěng, qǐng bǎ mén guān shàng.', 'Ngoài trời lạnh lắm, làm ơn đóng cửa lại.', 'It is cold outside, please close the door.'],
        ['h2_069', '路', 'lù', 'Con đường', 'Road / Path', '🛣️', '这条路前面就是火车站。', 'Zhè tiáo lù qiánmiàn jiù shì huǒchēzhàn.', 'Phía trước con đường này chính là ga tàu.', 'The train station is right ahead on this road.'],
        ['h2_070', '票', 'piào', 'Vé (tàu, xe, phim)', 'Ticket', '🎫', '我已经买了两张电影票。', 'Wǒ yǐjīng mǎi le liǎng zhāng diànyǐng piào.', 'Tôi đã mua hai vé xem phim rồi.', 'I already bought two movie tickets.']
      ]
    },
    {
      order: 8,
      title: { vi: 'Vị trí & Phương hướng', en: 'Direction & Movement' },
      words: [
        ['h2_071', '左边', 'zuǒbiān', 'Bên trái', 'Left side', '⬅️', '学校在商店的左边。', 'Xuéxiào zài shāngdiàn de zuǒbiān.', 'Trường học ở bên trái cửa hàng.', 'The school is to the left of the store.'],
        ['h2_072', '右边', 'yòubiān', 'Bên phải', 'Right side', '➡️', '我的右边坐着新同学。', 'Wǒ de yòubiān zuò zhe xīn tóngxué.', 'Bên phải tôi là bạn học mới ngồi.', 'A new classmate sits on my right.'],
        ['h2_073', '旁边', 'pángbiān', 'Bên cạnh', 'Beside / Next to', '↔️', '医院旁边有一个大公园。', 'Yīyuàn pángbiān yǒu yí ge dà gōngyuán.', 'Bên cạnh bệnh viện có một công viên lớn.', 'There is a big park next to the hospital.'],
        ['h2_074', '外', 'wài', 'Bên ngoài', 'Outside', '🏞️', '教室外有很多人在说话。', 'Jiàoshì wài yǒu hěn duō rén zài shuōhuà.', 'Ngoài phòng học có nhiều người đang nói chuyện.', 'Many people are talking outside the classroom.'],
        ['h2_075', '远', 'yuǎn', 'Xa', 'Far', '🔭', '机场离我家非常远。', 'Jīchǎng lí wǒ jiā fēicháng yuǎn.', 'Sân bay cách nhà tôi rất xa.', 'The airport is very far from my home.'],
        ['h2_076', '近', 'jìn', 'Gần', 'Near / Close', '📍', '这家商店离学校很近。', 'Zhè jiā shāngdiàn lí xuéxiào hěn jìn.', 'Cửa hàng này rất gần trường học.', 'This store is very close to the school.'],
        ['h2_077', '进', 'jìn', 'Bước vào', 'To enter', '🚶', '门开着，请进房间坐吧。', 'Mén kāi zhe, qǐng jìn fángjiān zuò ba.', 'Cửa đang mở, mời vào phòng ngồi nhé.', 'The door is open, please come in and sit.'],
        ['h2_078', '出', 'chū', 'Đi ra', 'To go out', '🚪', '雨停了，我们可以出去玩了。', 'Yǔ tíng le, wǒmen kěyǐ chūqù wán le.', 'Tạnh mưa rồi, chúng ta ra ngoài chơi được rồi.', 'The rain stopped, we can go out to play.'],
        ['h2_079', '到', 'dào', 'Đến / Tới nơi', 'To arrive / Reach', '🎯', '我们下午五点到北京。', 'Wǒmen xiàwǔ wǔ diǎn dào Běijīng.', '5 giờ chiều chúng tôi đến Bắc Kinh.', 'We arrive in Beijing at 5 PM.'],
        ['h2_080', '走', 'zǒu', 'Đi bộ / Rời đi', 'To walk / Leave', '👣', '往前走五分钟就到了。', 'Wǎng qián zǒu wǔ fēnzhōng jiù dào le.', 'Đi thẳng phía trước 5 phút là tới.', 'Walk straight ahead for 5 minutes to arrive.']
      ]
    },
    {
      order: 9,
      title: { vi: 'Đồ dùng & Mua sắm', en: 'Items & Shopping' },
      words: [
        ['h2_081', '手机', 'shǒujī', 'Điện thoại di động', 'Mobile phone', '📱', '你的新手机真漂亮！', 'Nǐ de xīn shǒujī zhēn piàoliang!', 'Chiếc điện thoại mới của bạn đẹp thật!', 'Your new mobile phone is really nice!'],
        ['h2_082', '手表', 'shǒubiǎo', 'Đồng hồ đeo tay', 'Wristwatch', '⌚', '这块手表是爸爸送我的。', 'Zhè kuài shǒubiǎo shì bàba sòng wǒ de.', 'Chiếc đồng hồ này là bố tặng tôi.', 'This watch was a gift from Dad.'],
        ['h2_083', '颜色', 'yánsè', 'Màu sắc', 'Color', '🎨', '你最喜欢哪种颜色？', 'Nǐ zuì xǐhuan nǎ zhǒng yánsè?', 'Bạn thích màu sắc nào nhất?', 'Which color do you like best?'],
        ['h2_084', '黑', 'hēi', 'Màu đen / Tối', 'Black / Dark', '⬛', '天黑了，快回家吃饭吧。', 'Tiān hēi le, kuài huí jiā chīfàn ba.', 'Trời tối rồi, mau về nhà ăn cơm đi.', 'It is getting dark, hurry home for dinner.'],
        ['h2_085', '白', 'bái', 'Màu trắng', 'White', '⬜', '我有一只白色的小猫。', 'Wǒ yǒu yì zhī báisè de xiǎo māo.', 'Tôi có một chú mèo nhỏ màu trắng.', 'I have a little white cat.'],
        ['h2_086', '红', 'hóng', 'Màu đỏ', 'Red', '🟥', '桌子上放着两个红苹果。', 'Zhuōzi shàng fàng zhe liǎng ge hóng píngguǒ.', 'Trên bàn đặt hai quả táo đỏ.', 'There are two red apples on the desk.'],
        ['h2_087', '穿', 'chuān', 'Mặc / Đeo (giày, áo)', 'To wear', '👕', '今天很冷，多穿一件衣服。', 'Jīntiān hěn lěng, duō chuān yí jiàn yīfu.', 'Hôm nay lạnh lắm, mặc thêm một chiếc áo nhé.', 'It is cold today, wear one more jacket.'],
        ['h2_088', '卖', 'mài', 'Bán', 'To sell', '🏷️', '这家商店卖各种水果。', 'Zhè jiā shāngdiàn mài gè zhǒng shuǐguǒ.', 'Cửa hàng này bán đủ loại trái cây.', 'This store sells all kinds of fruit.'],
        ['h2_089', '便宜', 'piányi', 'Rẻ', 'Cheap / Inexpensive', '🪙', '这里的西瓜又大又便宜。', 'Zhèlǐ de xīguā yòu dà yòu piányi.', 'Dưa hấu ở đây vừa to vừa rẻ.', 'The watermelons here are big and cheap.'],
        ['h2_090', '贵', 'guì', 'Đắt tiền', 'Expensive', '💎', '那块手表太贵了，我不买。', 'Nà kuài shǒubiǎo tài guì le, wǒ bù mǎi.', 'Cái đồng hồ kia đắt quá, tôi không mua.', 'That watch is too expensive, I won’t buy it.']
      ]
    },
    {
      order: 10,
      title: { vi: 'Tính từ mô tả (Phần 1)', en: 'Descriptive Adjectives 1' },
      words: [
        ['h2_091', '新', 'xīn', 'Mới', 'New', '✨', '妈妈给我买了一本新书。', 'Māma gěi wǒ mǎi le yì běn xīn shū.', 'Mẹ mua cho tôi một quyển sách mới.', 'Mom bought me a new book.'],
        ['h2_092', '长', 'cháng', 'Dài', 'Long', '📏', '姐姐的头发非常长。', 'Jiějie de tóufa fēicháng cháng.', 'Tóc của chị gái rất dài.', 'My older sister’s hair is very long.'],
        ['h2_093', '高', 'gāo', 'Cao', 'Tall / High', '🦒', '他今年比去年高多了。', 'Tā jīnnián bǐ qùnián gāo duō le.', 'Năm nay cậu ấy cao hơn năm ngoái nhiều.', 'He is much taller this year than last year.'],
        ['h2_094', '快', 'kuài', 'Nhanh', 'Fast / Quick', '⚡', '坐飞机比坐火车快得多。', 'Zuò fēijī bǐ zuò huǒchē kuài de duō.', 'Đi máy bay nhanh hơn đi tàu hỏa nhiều.', 'Flying is much faster than taking the train.'],
        ['h2_095', '慢', 'màn', 'Chậm', 'Slow', '🐢', '请说慢一点儿，我听不清。', 'Qǐng shuō màn yìdiǎnr, wǒ tīng bu qīng.', 'Làm ơn nói chậm chút, tôi nghe không rõ.', 'Please speak slower, I cannot hear clearly.'],
        ['h2_096', '忙', 'máng', 'Bận rộn', 'Busy', '🏃‍♂️', '爸爸最近工作非常忙。', 'Bàba zuìjìn gōngzuò fēicháng máng.', 'Gần đây công việc của bố rất bận.', 'Dad has been very busy with work lately.'],
        ['h2_097', '累', 'lèi', 'Mệt mỏi', 'Tired', '😮‍💨', '跑完步我觉得有点儿累。', 'Pǎo wán bù wǒ juéde yǒudiǎnr lèi.', 'Chạy bộ xong tôi thấy hơi mệt một chút.', 'After running I feel a bit tired.'],
        ['h2_098', '错', 'cuò', 'Sai / Nhầm', 'Wrong / Mistake', '❌', '对不起，我打错电话了。', 'Duìbuqǐ, wǒ dǎ cuò diànhuà le.', 'Xin lỗi, tôi gọi nhầm số rồi.', 'Sorry, I dialed the wrong number.'],
        ['h2_099', '对', 'duì', 'Đúng / Đối với', 'Correct / Toward', '✔️', '你回答得非常对！', 'Nǐ huídá de fēicháng duì!', 'Bạn trả lời vô cùng chính xác!', 'Your answer is completely right!'],
        ['h2_100', '晴', 'qíng', 'Nắng / Quang đãng', 'Sunny / Clear', '☀️', '明天是晴天，我们去玩吧。', 'Míngtiān shì qíngtiān, wǒmen qù wán ba.', 'Ngày mai trời nắng đẹp, chúng ta đi chơi nhé.', 'Tomorrow is sunny, let’s go play.']
      ]
    },
    {
      order: 11,
      title: { vi: 'Thời tiết, Cảm xúc & Xưng hô', en: 'Weather, Mood & Politeness' },
      words: [
        ['h2_101', '阴', 'yīn', 'Âm u / Nhiều mây', 'Cloudy / Overcast', '☁️', '今天是阴天，可能会下雨。', 'Jīntiān shì yīntiān, kěnéng huì xiàyǔ.', 'Hôm nay trời âm u, có thể sẽ mưa.', 'Today is cloudy, it might rain.'],
        ['h2_102', '雪', 'xuě', 'Tuyết', 'Snow', '❄️', '北京的冬天常常下雪。', 'Běijīng de dōngtiān chángcháng xiàxuě.', 'Mùa đông Bắc Kinh thường xuyên có tuyết rơi.', 'It often snows in Beijing in winter.'],
        ['h2_103', '快乐', 'kuàilè', 'Vui vẻ / Hạnh phúc', 'Happy / Joyful', '🎉', '祝你生日快乐！', 'Zhù nǐ shēngrì kuàilè!', 'Chúc bạn sinh nhật vui vẻ!', 'Happy birthday to you!'],
        ['h2_104', '笑', 'xiào', 'Cười', 'To smile / Laugh', '😄', '听了他的话，大家都笑了。', 'Tīng le tā de huà, dàjiā dōu xiào le.', 'Nghe anh ấy nói xong, mọi người đều bật cười.', 'Everyone laughed after hearing what he said.'],
        ['h2_105', '眼睛', 'yǎnjing', 'Đôi mắt', 'Eyes', '👀', '小猫的眼睛又大又圆。', 'Xiǎo māo de yǎnjing yòu dà yòu yuán.', 'Đôi mắt mèo con vừa to vừa tròn.', 'The kitten’s eyes are big and round.'],
        ['h2_106', '生日', 'shēngrì', 'Sinh nhật', 'Birthday', '🎂', '你的生日是几月几号？', 'Nǐ de shēngrì shì jǐ yuè jǐ hào?', 'Sinh nhật của bạn là ngày mấy tháng mấy?', 'What date is your birthday?'],
        ['h2_107', '大家', 'dàjiā', 'Mọi người', 'Everyone', '👨‍👩‍👧‍👦', '大家好，很高兴认识你们！', 'Dàjiā hǎo, hěn gāoxìng rènshi nǐmen!', 'Chào mọi người, rất vui được quen các bạn!', 'Hello everyone, nice to meet you all!'],
        ['h2_108', '您', 'nín', 'Ngài / Ông / Bà (kính trọng)', 'You (polite)', '🙇', '老师，请问您贵姓？', 'Lǎoshī, qǐngwèn nín guìxìng?', 'Thưa thầy, xin hỏi thầy họ gì ạ?', 'Teacher, may I ask your surname?'],
        ['h2_109', '姓', 'xìng', 'Họ (tên họ)', 'Surname', '🪪', '我姓王，叫王小明。', 'Wǒ xìng Wáng, jiào Wáng Xiǎomíng.', 'Tôi họ Vương, tên là Vương Tiểu Minh.', 'My surname is Wang, full name Wang Xiaoming.'],
        ['h2_110', '欢迎', 'huānyíng', 'Hoan nghênh / Chào đón', 'Welcome', '🎊', '欢迎你们来我家做客！', 'Huānyíng nǐmen lái wǒ jiā zuòkè!', 'Chào đón các bạn đến nhà tôi chơi!', 'Welcome to visit my home!']
      ]
    },
    {
      order: 12,
      title: { vi: 'Động từ thường dùng', en: 'Everyday Action Verbs' },
      words: [
        ['h2_111', '给', 'gěi', 'Cho / Đưa cho', 'To give / For', '🎁', '我昨天给妈妈打了电话。', 'Wǒ zuótiān gěi māma dǎ le diànhuà.', 'Hôm qua tôi đã gọi điện cho mẹ.', 'Yesterday I called Mom.'],
        ['h2_112', '找', 'zhǎo', 'Tìm kiếm', 'To look for', '🔍', '你在教室里找什么呢？', 'Nǐ zài jiàoshì lǐ zhǎo shénme ne?', 'Bạn đang tìm gì trong lớp học thế?', 'What are you looking for in the classroom?'],
        ['h2_113', '送', 'sòng', 'Tặng / Tiễn đưa', 'To gift / See off', '🎀', '朋友送了我一块新手表。', 'Péngyou sòng le wǒ yí kuài xīn shǒubiǎo.', 'Bạn tặng tôi một chiếc đồng hồ mới.', 'My friend gave me a new watch.'],
        ['h2_114', '等', 'děng', 'Chờ đợi', 'To wait', '⏱️', '请等我五分钟，马上就来。', 'Qǐng děng wǒ wǔ fēnzhōng, mǎshàng jiù lái.', 'Làm ơn đợi tôi 5 phút, tới ngay đây.', 'Please wait 5 minutes, I’ll be right there.'],
        ['h2_115', '洗', 'xǐ', 'Rửa / Giặt', 'To wash', '🧼', '吃饭以前一定要先洗手。', 'Chīfàn yǐqián yídìng yào xiān xǐshǒu.', 'Trước khi ăn nhất định phải rửa tay trước.', 'Always wash your hands before eating.'],
        ['h2_116', '玩', 'wán', 'Chơi đùa', 'To play / Have fun', '🎢', '孩子们在公园里玩得很高兴。', 'Háizimen zài gōngyuán lǐ wán de hěn gāoxìng.', 'Lũ trẻ chơi rất vui ở công viên.', 'The kids had great fun playing in the park.'],
        ['h2_117', '离', 'lí', 'Cách (khoảng cách)', 'Away from', '📐', '我家离地铁站只有五百米。', 'Wǒ jiā lí dìtiězhàn zhǐ yǒu wǔbǎi mǐ.', 'Nhà tôi cách ga tàu điện ngầm chỉ 500m.', 'My home is only 500 meters from the subway.'],
        ['h2_118', '过', 'guo', 'Đã từng (trải nghiệm)', 'Have ever (experience)', '🧭', '你吃过北京烤鸭吗？', 'Nǐ chī guo Běijīng kǎoyā ma?', 'Bạn đã từng ăn vịt quay Bắc Kinh chưa?', 'Have you ever eaten Peking duck?'],
        ['h2_119', '让', 'ràng', 'Bảo / Để / Nhường', 'To let / Ask someone to', '👉', '老师让我回答第一个问题。', 'Lǎoshī ràng wǒ huídá dì-yī ge wèntí.', 'Cô giáo bảo tôi trả lời câu hỏi đầu tiên.', 'The teacher asked me to answer the first question.'],
        ['h2_120', '教', 'jiāo', 'Dạy học', 'To teach', '👨‍🏫', '李老师教我们写汉字。', 'Lǐ lǎoshī jiāo wǒmen xiě Hànzì.', 'Cô Lý dạy chúng tôi viết chữ Hán.', 'Teacher Li teaches us to write Hanzi.']
      ]
    },
    {
      order: 13,
      title: { vi: 'Phó từ & So sánh cốt lõi', en: 'Core Adverbs & Comparison' },
      words: [
        ['h2_121', '知道', 'zhīdào', 'Biết (thông tin)', 'To know', '💡', '你知道火车站在哪儿吗？', 'Nǐ zhīdào huǒchēzhàn zài nǎr ma?', 'Bạn có biết ga tàu hỏa ở đâu không?', 'Do you know where the train station is?'],
        ['h2_122', '可能', 'kěnéng', 'Có thể / Có lẽ', 'Maybe / Possible', '🌦️', '天阴了，下午可能会下雨。', 'Tiān yīn le, xiàwǔ kěnéng huì xiàyǔ.', 'Trời âm u rồi, chiều nay có thể mưa.', 'It is cloudy, it might rain this afternoon.'],
        ['h2_123', '可以', 'kěyǐ', 'Có thể / Được phép', 'Can / May', '👍', '请问，我可以坐这里吗？', 'Qǐngwèn, wǒ kěyǐ zuò zhèlǐ ma?', 'Xin hỏi tôi có thể ngồi đây không?', 'Excuse me, may I sit here?'],
        ['h2_124', '别', 'bié', 'Đừng (khuyên ngăn)', 'Don’t', '🚫', '太晚了，别看电视了！', 'Tài wǎn le, bié kàn diànshì le!', 'Muộn quá rồi, đừng xem tivi nữa!', 'It is too late, don’t watch TV anymore!'],
        ['h2_125', '非常', 'fēicháng', 'Vô cùng / Rất', 'Extremely / Very', '🔥', '今天我考了一百分，非常高兴。', 'Jīntiān wǒ kǎo le yìbǎi fēn, fēicháng gāoxìng.', 'Hôm nay tôi thi được 100 điểm, vô cùng vui.', 'I scored 100 today and am super happy.'],
        ['h2_126', '最', 'zuì', 'Nhất (so sánh nhất)', 'Most', '🏆', '西瓜是我最喜欢的水果。', 'Xīguā shì wǒ zuì xǐhuan de shuǐguǒ.', 'Dưa hấu là loại quả tôi thích nhất.', 'Watermelon is my favorite fruit.'],
        ['h2_127', '比', 'bǐ', 'So với (so sánh hơn)', 'Than (comparison)', '⚖️', '今天的天气比昨天冷。', 'Jīntiān de tiānqì bǐ zuótiān lěng.', 'Thời tiết hôm nay lạnh hơn hôm qua.', 'Today’s weather is colder than yesterday’s.'],
        ['h2_128', '真', 'zhēn', 'Thật là / Quả thực', 'Really / Truly', '😍', '这件白衣服真好看！', 'Zhè jiàn bái yīfu zhēn hǎokàn!', 'Chiếc áo trắng này thật sự rất đẹp!', 'This white shirt really looks great!'],
        ['h2_129', '就', 'jiù', 'Liền / Ngay / Chính là', 'Right away / Just', '⚡', '我吃完早饭就去学校。', 'Wǒ chī wán zǎofàn jiù qù xuéxiào.', 'Tôi ăn sáng xong liền đi học ngay.', 'I go to school right after breakfast.'],
        ['h2_130', '再', 'zài', 'Lại / Thêm lần nữa', 'Again (future)', '🔁', '这道题你再看一遍吧。', 'Zhè dào tí nǐ zài kàn yí biàn ba.', 'Câu này bạn xem lại thêm một lần nữa đi.', 'Look at this question one more time.']
      ]
    },
    {
      order: 14,
      title: { vi: 'Liên từ & Cấu trúc câu dài', en: 'Connectors & Grammar' },
      words: [
        ['h2_131', '因为', 'yīnwèi', 'Bởi vì', 'Because', '🔗', '因为下雨了，所以我们没去游泳。', 'Yīnwèi xiàyǔ le, suǒyǐ wǒmen méi qù yóuyǒng.', 'Bởi vì trời mưa nên chúng tôi không đi bơi.', 'Because it rained, we didn’t go swimming.'],
        ['h2_132', '所以', 'suǒyǐ', 'Cho nên', 'Therefore / So', '➡️', '他生病了，所以今天在家休息。', 'Tā shēngbìng le, suǒyǐ jīntiān zài jiā xiūxi.', 'Anh ấy bị ốm nên hôm nay nghỉ ở nhà.', 'He is sick, so he is resting at home today.'],
        ['h2_133', '但是', 'dànshì', 'Nhưng mà', 'But / However', '🔀', '汉字很难，但是我非常喜欢学。', 'Hànzì hěn nán, dànshì wǒ fēicháng xǐhuan xué.', 'Chữ Hán rất khó, nhưng tôi rất thích học.', 'Hanzi is hard, but I really enjoy learning it.'],
        ['h2_134', '虽然', 'suīrán', 'Tuy rằng / Mặc dù', 'Although', '🌗', '虽然今天很忙，但是我很开心。', 'Suīrán jīntiān hěn máng, dànshì wǒ hěn kāixīn.', 'Tuy hôm nay rất bận, nhưng tôi rất vui.', 'Although today is busy, I am happy.'],
        ['h2_135', '还', 'hái', 'Vẫn còn / Còn nữa', 'Still / Also', '➕', '除了英语，我还会说一点汉语。', 'Chúle Yīngyǔ, wǒ hái huì shuō yìdiǎn Hànyǔ.', 'Ngoài tiếng Anh, tôi còn biết nói chút tiếng Trung.', 'Besides English, I also speak a bit of Chinese.'],
        ['h2_136', '一起', 'yìqǐ', 'Cùng nhau', 'Together', '👯', '下课后我们一起去打篮球吧。', 'Xiàkè hòu wǒmen yìqǐ qù dǎ lánqiú ba.', 'Tan học chúng ta cùng đi chơi bóng rổ nhé.', 'Let’s play basketball together after class.'],
        ['h2_137', '一下', 'yíxià', 'Một chút / Thử xem', 'A bit / Briefly', '⏱️', '请你帮我看一下这个句子。', 'Qǐng nǐ bāng wǒ kàn yíxià zhège jùzi.', 'Bạn xem giúp tôi câu này một chút nhé.', 'Please take a quick look at this sentence.'],
        ['h2_138', '每', 'měi', 'Mỗi / Hằng', 'Every / Each', '📅', '我每天晚上都听汉语播客。', 'Wǒ měitiān wǎnshang dōu tīng Hànyǔ bōkè.', 'Mỗi tối tôi đều nghe Podcast tiếng Trung.', 'I listen to Chinese podcasts every night.'],
        ['h2_139', '为什么', 'wèishénme', 'Tại sao', 'Why', '❔', '你今天为什么没骑自行车？', 'Nǐ jīntiān wèishénme méi qí zìxíngchē?', 'Hôm nay tại sao bạn không đi xe đạp?', 'Why didn’t you ride your bike today?'],
        ['h2_140', '从', 'cóng', 'Từ (nơi chốn / thời gian)', 'From', '🚦', '从我家到学校要二十分钟。', 'Cóng wǒ jiā dào xuéxiào yào èrshí fēnzhōng.', 'Từ nhà tôi đến trường mất 20 phút.', 'It takes 20 minutes from my home to school.']
      ]
    },
    {
      order: 15,
      title: { vi: 'Số lớn, Lượng từ & Trợ từ', en: 'Numbers, Classifiers & Particles' },
      words: [
        ['h2_141', '百', 'bǎi', 'Trăm (100)', 'Hundred', '💯', '这件新衣服要两百块钱。', 'Zhè jiàn xīn yīfu yào liǎngbǎi kuài qián.', 'Chiếc áo mới này giá 200 tệ.', 'This new shirt costs 200 yuan.'],
        ['h2_142', '千', 'qiān', 'Nghìn (1.000)', 'Thousand', '🔢', '这个学校有一千多名学生。', 'Zhège xuéxiào yǒu yìqiān duō míng xuésheng.', 'Ngôi trường này có hơn một nghìn học sinh.', 'This school has over a thousand students.'],
        ['h2_143', '第一', 'dì-yī', 'Thứ nhất / Đầu tiên', 'First', '🥇', '这是我第一次坐飞机。', 'Zhè shì wǒ dì-yī cì zuò fēijī.', 'Đây là lần đầu tiên tôi đi máy bay.', 'This is my first time flying on a plane.'],
        ['h2_144', '次', 'cì', 'Lần (lượt)', 'Time (occurrence)', '🔄', '这个电影我已经看过三次了。', 'Zhège diànyǐng wǒ yǐjīng kàn guo sān cì le.', 'Bộ phim này tôi đã xem 3 lần rồi.', 'I have already watched this movie three times.'],
        ['h2_145', '件', 'jiàn', 'Chiếc / Việc (lượng từ)', 'Piece / Item (clothes, matters)', '🧥', '我有一件非常重要的事情。', 'Wǒ yǒu yí jiàn fēicháng zhòngyào de shìqing.', 'Tôi có một việc vô cùng quan trọng.', 'I have a very important matter.'],
        ['h2_146', '张', 'zhāng', 'Tờ / Chiếc (vé, bàn, giấy)', 'Sheet / Ticket / Table', '📄', '桌子上放着三张报纸。', 'Zhuōzi shàng fàng zhe sān zhāng bàozhǐ.', 'Trên bàn đang đặt ba tờ báo.', 'Three newspapers are on the desk.'],
        ['h2_147', '吧', 'ba', 'Nhé / Đi / Nhỉ (trợ từ)', 'Suggestion particle', '💬', '时间不早了，我们走吧！', 'Shíjiān bù zǎo le, wǒmen zǒu ba!', 'Không còn sớm nữa, chúng ta đi thôi nhé!', 'It’s getting late, let’s go!'],
        ['h2_148', '得', 'de', 'Trợ từ trình độ (làm... thế nào)', 'Complement particle', '⭐', '她汉语说得非常流利。', 'Tā Hànyǔ shuō de fēicháng liúlì.', 'Cô ấy nói tiếng Trung rất trôi chảy.', 'She speaks Chinese very fluently.'],
        ['h2_149', '着', 'zhe', 'Đang (trạng thái duy trì)', 'Ongoing state particle', '📌', '教室的门一直开着呢。', 'Jiàoshì de mén yìzhí kāi zhe ne.', 'Cửa lớp học vẫn luôn mở sẵn đấy.', 'The classroom door is kept open.'],
        ['h2_150', '往', 'wǎng', 'Hướng về / Đi về phía', 'Toward / In the direction of', '🧭', '往右边走就是地铁站。', 'Wǎng yòubiān zǒu jiù shì dìtiězhàn.', 'Đi về phía bên phải chính là ga tàu điện ngầm.', 'Walk to the right and you’ll reach the subway.']
      ]
    }
  ];

  window.HSK2_ISLANDS = RAW_STAGES.map((st) => ({
    order: st.order,
    title: st.title,
    words: st.words.map((w) => ({
      id: w[0],
      hanzi: w[1],
      pinyin: w[2],
      meaning: { vi: w[3], en: w[4] },
      icon: w[5],
      ex: { zh: w[6], py: w[7], vi: w[8], en: w[9] }
    }))
  }));
})();
