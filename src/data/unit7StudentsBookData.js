// Unit 7: Changes — Grammar Theory, Vocabulary & Student's Book Interactive Exercises (pp. 67-76)

export const unit7Meta = {
  unit: 7,
  title: 'Changes',
  subtitle: 'Những thay đổi trong cuộc sống, sức khỏe & thói quen quá khứ, đi khám bác sĩ và viết blog về thành tựu',
  cefr: 'B1 Pre-intermediate / Intermediate',
  source: "Cambridge Empower B1 — Unit 7 (Student's Book pp. 67–76 & Workbook pp. 40–45)",
  canDoObjectives: [
    'Talk about life-changing events (Kể về những cột mốc thay đổi cuộc đời)',
    'Describe health and lifestyle changes (Mô tả sự thay đổi sức khỏe & lối sống)',
    'Talk to the doctor (Giao tiếp khi đi khám bác sĩ, mô tả triệu chứng)',
    'Write a blog about an achievement (Viết bài blog kể về quá trình thay đổi thành công)'
  ]
};

export const unit7GrammarTheory = [
  {
    id: 'gt_7a',
    lesson: '7A (pp. 68, 156)',
    title: '1. Comparatives, Superlatives & as ... as (So sánh hơn, So sánh nhất & So sánh ngang bằng)',
    audioId: 'sb_07_01',
    formula: 'So sánh hơn: adj-er / more + adj/adv + than | So sánh nhất: the + adj-est / the most + adj/adv | Ngang bằng: (not) as + adj/adv + as',
    summary: 'Dùng để so sánh người, vật, mức độ thay đổi theo thời gian (quá khứ so với hiện tại) hoặc nêu mức độ cao nhất từng trải nghiệm (thường đi với Present Perfect + ever).',
    rules: [
      'Tính từ ngắn (1 âm tiết, VD: tall, large, brave, loud): thêm -er / -est (taller, the largest, braver, the loudest). Nếu kết thúc bằng nguyên âm + phụ âm (big, hot, fit): gấp đôi phụ âm cuối -> bigger / the biggest, hotter / the hottest, fitter / the fittest.',
      'Tính từ 2 âm tiết kết thúc bằng -y (tidy, happy, busy, crazy, funny): đổi y -> i rồi thêm -er / -est (tidier, the craziest, the happiest).',
      'Tính từ dài (2 âm tiết trở lên không kết thúc bằng -y, VD: anxious, confident, entertaining, expensive): dùng more / less + adj và the most / the least + adj.',
      'Trạng từ có quy tắc (thêm -ly như slowly, carefully, quickly): dùng more / less + adv và the most / the least + adv. Trạng từ ngắn (hard, fast): harder, faster.',
      'So sánh ngang bằng & kém hơn: dùng as + adj/adv + as (bằng nhau) và not as + adj/adv + as (không bằng — nghĩa tương đương less ... than). Chú ý: trong cấu trúc as ... as, tính từ/trạng từ giữ nguyên dạng gốc!',
      'Nhấn mạnh mức độ so sánh hơn: thêm much / a lot trước hình thức so sánh hơn (much better, a lot more confident, a lot quieter).'
    ],
    exceptions: [
      'good / well -> better -> the best (tốt hơn / tốt nhất)',
      'bad / badly -> worse -> the worst (tệ hơn / tệ nhất)',
      'far -> further / farther -> the furthest / the farthest (xa hơn / xa nhất)',
      'Cụm đi kèm so sánh nhất với thì Hiện tại hoàn thành: the + superlative + S + have/has + ever + V3 (VD: I am the happiest I have ever been).'
    ],
    commonMistakes: [
      { wrong: 'This exercise is more easier than the last one.', right: 'This exercise is easier than the last one.', reason: 'Không dùng đồng thời cả "more" và đuôi "-er" cho cùng một tính từ ngắn.' },
      { wrong: 'Sydney is the expensivest city.', right: 'Sydney is the most expensive city.', reason: '"expensive" có 3 âm tiết nên bắt buộc dùng "the most expensive".' },
      { wrong: 'I am not as busier as last year.', right: 'I am not as busy as last year.', reason: 'Giữa "as ... as" phải dùng tính từ nguyên mẫu (busy), không chia so sánh hơn.' },
      { wrong: 'She works harder as me.', right: 'She works harder than me.', reason: 'Sau so sánh hơn luôn dùng "than", chỉ dùng "as" trong cấu trúc "as ... as".' }
    ],
    examples: [
      { en: 'My life is much better than it was five years ago.', vi: 'Cuộc sống của tôi tốt hơn rất nhiều so với 5 năm trước.', note: 'Bất quy tắc: good -> better + nhấn mạnh "much"' },
      { en: "I'm the most confident I've ever been.", vi: 'Tôi đang tự tin nhất từ trước tới nay.', note: 'So sánh nhất tính từ dài + Present Perfect + ever' },
      { en: 'She drives more carefully than all my friends.', vi: 'Cô ấy lái xe cẩn thận hơn tất cả bạn bè tôi.', note: 'So sánh hơn với trạng từ dài (-ly)' },
      { en: "I'm not as fit as I was when I was younger.", vi: 'Tôi không còn khỏe bằng hồi còn trẻ.', note: 'So sánh không ngang bằng: not as + adj + as' },
      { en: 'It was the least interesting meeting ever!', vi: 'Đó là cuộc họp ít thú vị nhất từ trước đến giờ!', note: 'So sánh kém nhất: the least + adj' }
    ]
  },
  {
    id: 'gt_7b',
    lesson: '7B (pp. 71, 156)',
    title: '2. used to / didn’t use to / Did ... use to? (Thói quen & trạng thái trong quá khứ)',
    audioId: 'sb_07_09',
    formula: '(+) S + used to + V-inf | (-) S + didn\'t use to + V-inf | (?) Did + S + use to + V-inf?',
    summary: 'Dùng để nói về thói quen lặp đi lặp lại hoặc trạng thái từng đúng trong quá khứ nhưng HIỆN TẠI ĐÃ THAY ĐỔI (không còn nữa).',
    rules: [
      'Khẳng định (+): S + used to + V nguyên mẫu (dùng chung cho mọi ngôi I/you/he/she/we/they).',
      'Phủ định (-): S + didn’t use to + V nguyên mẫu. ĐẶC BIỆT LƯU Ý: bỏ chữ "d" ở "use" vì đã có trợ động từ "didn\'t"!',
      'Nghi vấn (?): Did + S + use to + V nguyên mẫu? Trả lời ngắn: Yes, S + did. / No, S + didn’t.',
      'Phát âm (Audio 07.08): "used to" và "didn\'t use to" đều đọc âm /s/ nối liền là /juːstə/ (phát âm không đổi giữa khẳng định và phủ định!).',
      'Phân biệt với Past Simple: Dùng Past Simple (KHÔNG dùng used to) cho hành động chỉ xảy ra 1 lần duy nhất tại thời điểm cụ thể (VD: I went to London in 2019 — KHÔNG nói I used to go to London in 2019).',
      'Phân biệt với Hiện tại: Không có dạng "use to" cho thói quen hiện tại; nói thói quen hiện tại phải dùng Present Simple + usually (VD: I usually cycle to work).'
    ],
    exceptions: [
      'There used to be ... (Ngày xưa từng có...) / There didn\'t use to be ... (Ngày xưa từng không có...).',
      'Không nhầm "used to + V-inf" (đã từng làm gì) với "be/get used to + V-ing/N" (quen với việc gì).'
    ],
    commonMistakes: [
      { wrong: "People didn't used to worry about fast food.", right: "People didn't use to worry about fast food.", reason: 'Sau trợ động từ "didn\'t" bắt buộc phải dùng "use to" (không có "d").' },
      { wrong: 'Used you to live in a big house?', right: 'Did you use to live in a big house?', reason: 'Câu hỏi với used to phải mượn trợ động từ "Did + S + use to + V".' },
      { wrong: 'My brother not used to like coffee.', right: "My brother didn't use to like coffee.", reason: 'Phủ định phải dùng "didn\'t use to", không dùng "not used to".' }
    ],
    examples: [
      { en: 'People used to eat a lot more red meat in the 1970s.', vi: 'Vào thập niên 1970, mọi người từng ăn nhiều thịt đỏ hơn nhiều.', note: 'Thói quen quá khứ nay đã giảm' },
      { en: "I didn't use to be allergic to seafood, but now I am.", vi: 'Trước đây tôi không bị dị ứng hải sản, nhưng giờ thì bị.', note: 'Trạng thái phủ định quá khứ (bỏ d)' },
      { en: 'Did you use to play with dolls when you were little?', vi: 'Hồi nhỏ bạn có hay chơi búp bê không?', note: 'Câu hỏi Did + S + use to + V' },
      { en: "There didn't use to be any big supermarkets in my town.", vi: 'Ngày xưa thị trấn tôi không có siêu thị lớn nào.', note: 'Cấu trúc There didn\'t use to be' }
    ]
  },
  {
    id: 'gt_7c',
    lesson: '7C (pp. 72–73)',
    title: '3. Everyday English: At the Doctor’s, Concern/Relief & Question Intonation',
    audioId: 'sb_07_16',
    formula: 'Symptoms: My [body part] hurts / It hurts + time/clause / I feel + adj | Relief: Phew! / What a relief! | Intonation: Unknown (Wh-) ↘ vs Known/Yes-No ↗',
    summary: 'Mẫu câu chuẩn để mô tả triệu chứng bệnh, hiểu câu hỏi của bác sĩ, bày tỏ sự nhẹ nhõm/lo lắng và dùng đúng ngữ điệu câu hỏi.',
    rules: [
      'Mô tả triệu chứng: My + bộ phận + hurts (My back/arm hurts); It’s very + adj (painful, uncomfortable, itchy); I can’t + V (get to sleep, run, concentrate); It hurts + all the time / when I walk; I feel + adj (exhausted, sick, terrible).',
      'Bày tỏ sự nhẹ nhõm (Relief — khi nghe tin tốt): "Phew. That’s good to hear." / "What a relief!"',
      'Bày tỏ sự lo lắng (Concern — khi nghe tin chưa ổn): "Oh dear. Really?"',
      'Ngữ điệu câu hỏi (Pronunciation 7C): Khi người hỏi CHƯA BIẾT câu trả lời (câu hỏi Wh- lấy thông tin: What’s the problem? When did it start? Where does it hurt?) giọng thường ĐI XUỐNG (↘) ở cuối câu.',
      'Khi câu hỏi dạng Yes/No hoặc câu hỏi xin phép lịch sự (Can I have a look? Do you do any exercise? Are you taking anything for the pain?) giọng thường ĐI LÊN (↗) ở cuối câu.'
    ],
    exceptions: [
      'Chú ý chia số ít/nhiều của "hurt": My back hurts (số ít) vs My legs hurt (số nhiều).',
      '"Phew!" phát âm /fjuː/, thể hiện thở phào nhẹ nhõm sau khi hết lo lắng.'
    ],
    commonMistakes: [
      { wrong: 'My back is hurt all the time.', right: 'My back hurts all the time.', reason: '"hurt" ở đây là động từ thường (đau), chia thì hiện tại đơn: hurts.' },
      { wrong: 'I have very painful.', right: "It's very painful.", reason: '"painful" là tính từ mô tả cơn đau/vị trí đau, dùng với "It is".' }
    ],
    examples: [
      { en: "My back hurts and I can't get to sleep.", vi: 'Lưng tôi đau và tôi không thể ngủ được.', note: 'Mô tả triệu chứng + ảnh hưởng' },
      { en: "Phew! That's good to hear. What a relief!", vi: 'Phù! Nghe vậy thật mừng. Nhẹ cả người!', note: 'Thể hiện sự nhẹ nhõm' },
      { en: "So, what's the problem? (↘)", vi: 'Vậy có vấn đề gì thế?', note: 'Câu hỏi Wh- -> xuống giọng' },
      { en: 'Can I have a look? (↗)', vi: 'Tôi xem qua được không?', note: 'Câu hỏi Yes/No xin phép -> lên giọng' }
    ]
  },
  {
    id: 'gt_7d',
    lesson: '7D (pp. 74–75)',
    title: '4. Writing Skills — Linking: Ordering Events (Từ nối trình tự thời gian)',
    audioId: 'sb_07_17',
    formula: 'Bắt đầu: To begin with / At first -> Tiếp theo: After that / Then / Soon / After a while -> Kết thúc: In the end',
    summary: 'Giúp bài blog/câu chuyện kể về một quá trình thay đổi mạch lạc, có mở đầu, diễn tiến theo thời gian và kết quả cuối cùng.',
    rules: [
      'Sự việc ĐẦU TIÊN: "To begin with," hoặc "At first," (thường đứng đầu câu, có dấu phẩy phía sau).',
      'Sự việc TIẾP THEO (Next): "After that,", "Then", "Soon" (sau một thời gian ngắn), "After a while," (sau một khoảng thời gian dài hơn).',
      'Sự việc / Kết quả CUỐI CÙNG: "In the end," (cuối cùng thì, sau mọi nỗ lực).',
      'Phân biệt sắc thái: "Soon" = chỉ một thời gian ngắn sau đó (a short time later); "After a while" = sau một khoảng thời gian tương đối dài hơn (a longer period of time).',
      'Lưu ý dấu câu: "To begin with,", "At first,", "After that,", "After a while," thường có dấu phẩy theo sau; "Then" và "Soon" có thể không cần dấu phẩy.'
    ],
    exceptions: [
      'Không nhầm "In the end" (cuối cùng thì — độc lập, không có "of") với "At the end of + N" (vào cuối của sự kiện/khoảng thời gian nào đó).'
    ],
    commonMistakes: [
      { wrong: 'In the end of the course, I learned to swim.', right: 'In the end, I learned to swim. / At the end of the course, I learned to swim.', reason: '"In the end" đứng độc lập với dấu phẩy; có danh từ đi sau phải dùng "At the end of".' },
      { wrong: 'After a while means immediately.', right: 'Soon = after a short time; After a while = after a longer period.', reason: 'Cần phân biệt rõ độ dài khoảng thời gian giữa "soon" và "after a while".' }
    ],
    examples: [
      { en: 'To begin with, I had to give up smoking.', vi: 'Ban đầu, tôi phải bỏ hút thuốc lá.', note: 'Bước đầu tiên' },
      { en: 'After that, I started going for short walks every day.', vi: 'Sau đó, tôi bắt đầu đi bộ ngắn mỗi ngày.', note: 'Hành động tiếp theo' },
      { en: 'Soon, the headaches stopped completely.', vi: 'Chẳng bao lâu sau, cơn đau đầu biến mất hoàn toàn.', note: 'Sau một thời gian ngắn' },
      { en: 'After a while, I found it easy to run five kilometres.', vi: 'Sau một thời gian, tôi thấy chạy 5 km thật dễ dàng.', note: 'Sau một giai đoạn dài hơn' },
      { en: 'In the end, I completed my first 10 km race!', vi: 'Cuối cùng, tôi đã hoàn thành giải chạy 10 km đầu tiên!', note: 'Kết quả cuối cùng' }
    ]
  },
  {
    id: 'gt_wp',
    lesson: 'Review & Extension (p. 76)',
    title: '5. Wordpower: change (Động từ & Danh từ với nhiều sắc thái nghĩa)',
    audioId: 'sb_07_06',
    formula: 'Verb: change into / change trains / change money / change one\'s mind | Noun: keep some change / the right change / for a change',
    summary: 'Từ "change" vừa là Động từ (V) vừa là Danh từ (N) với 7 nét nghĩa rất hay gặp trong giao tiếp hằng ngày và bài thi B1.',
    rules: [
      'change into + clothes (V): thay sang bộ đồ khác (VD: change into comfortable clothes).',
      'change trains / buses / planes (V): chuyển tàu / đổi tuyến xe buýt / đổi chuyến bay.',
      'change + money (V): đổi ngoại tệ (VD: change euros into pesos).',
      'change one’s mind (V): thay đổi quyết định / đổi ý.',
      'change / some change (N — không đếm được): tiền lẻ / tiền xu (keep some change in your pocket).',
      'the right / wrong change (N): tiền thối lại đúng / sai khi mua hàng.',
      'for a change (N — cụm thành ngữ): để đổi gió, để có trải nghiệm mới lạ.'
    ],
    exceptions: [
      'Khi mang nghĩa "tiền lẻ / tiền thối lại", "change" là danh từ KHÔNG đếm được (không thêm "s": some change, NOT some changes).'
    ],
    commonMistakes: [
      { wrong: 'I always keep some changes in my car.', right: 'I always keep some change in my car.', reason: '"change" nghĩa là tiền xu/tiền lẻ là danh từ không đếm được.' },
      { wrong: 'We went to the beach for change.', right: 'We went to the beach for a change.', reason: 'Thành ngữ "để đổi gió" bắt buộc có mạo từ "a": for a change.' }
    ],
    examples: [
      { en: 'I usually change into comfortable clothes when I get home.', vi: 'Tôi thường thay đồ thoải mái khi về nhà.', note: 'Verb: thay quần áo' },
      { en: 'I have to change trains twice on my way to work.', vi: 'Tôi phải đổi tàu hai lần trên đường đi làm.', note: 'Verb: chuyển phương tiện' },
      { en: "I've changed my mind – I'm going to stay in tonight.", vi: 'Tôi đổi ý rồi – tối nay tôi sẽ ở nhà.', note: 'Verb: thay đổi quyết định' },
      { en: "You've given me the wrong change – I gave you $10, not $5.", vi: 'Bạn thối nhầm tiền rồi – tôi đưa 10 đô chứ không phải 5 đô.', note: 'Noun: tiền thối lại' },
      { en: "We usually go shopping on Saturdays, but we're playing football for a change.", vi: 'Thứ Bảy chúng tôi hay đi mua sắm, nhưng hôm nay đá bóng để đổi gió.', note: 'Noun idiom: để đổi gió' }
    ]
  }
];

export const unit7Vocabulary = [
  { id: 'u7v_1', word: 'get divorced', ipa: '/ɡet dɪˈvɔːst/', meaning: 'Ly hôn', category: '7A: get collocations', example: 'Her parents got divorced when she was five years old.', bookRef: 'SB p. 69 & WB p. 40' },
  { id: 'u7v_2', word: 'get support', ipa: '/ɡet səˈpɔːt/', meaning: 'Nhận được sự ủng hộ, giúp đỡ', category: '7A: get collocations', example: 'She got strong support from her mother at the start of her career.', bookRef: 'SB p. 69' },
  { id: 'u7v_3', word: 'get an offer', ipa: '/ɡet ən ˈɒf.ər/', meaning: 'Nhận được lời mời (học tập / công việc)', category: '7A: get collocations', example: 'He got an offer of a place from a college basketball team.', bookRef: 'SB p. 69 & WB p. 40' },
  { id: 'u7v_4', word: 'get paid', ipa: '/ɡet peɪd/', meaning: 'Được trả lương', category: '7A: get collocations', example: 'In my company, we normally get paid on the last day of the month.', bookRef: 'SB p. 69 & WB p. 40' },
  { id: 'u7v_5', word: 'get on well with', ipa: '/ɡet ɒn wel wɪð/', meaning: 'Hòa hợp, có quan hệ tốt với ai', category: '7A: get collocations', example: 'I get on well with both of my sisters.', bookRef: 'SB p. 139 & WB p. 40' },
  { id: 'u7v_6', word: 'get in touch with', ipa: '/ɡet ɪn tʌtʃ wɪð/', meaning: 'Liên lạc lại với ai', category: '7A: get collocations', example: "I'm going to get in touch with an old friend next week.", bookRef: 'SB p. 139 & WB p. 40' },
  { id: 'u7v_7', word: 'get to know', ipa: '/ɡet tə nəʊ/', meaning: 'Làm quen, hiểu rõ ai hơn', category: '7A: get collocations', example: 'She got to know her neighbours very quickly.', bookRef: 'SB p. 139 & WB p. 40' },
  { id: 'u7v_8', word: 'get engaged / get married', ipa: '/ɡet ɪnˈɡeɪdʒd/', meaning: 'Đính hôn / Kết hôn', category: '7A: get collocations', example: 'They got engaged last month and plan to get married next year.', bookRef: 'SB p. 69 & WB p. 40' },
  { id: 'u7v_9', word: 'keep in shape / get fit', ipa: '/kiːp ɪn ʃeɪp/', meaning: 'Giữ dáng / Tập luyện để khỏe mạnh', category: '7B: Health collocations', example: 'I walk to work each day to keep in shape and get fit.', bookRef: 'SB p. 71 & WB p. 41' },
  { id: 'u7v_10', word: 'have a healthy diet', ipa: '/hæv ə ˈhel.θi ˈdaɪ.ət/', meaning: 'Có chế độ ăn uống lành mạnh', category: '7B: Health collocations', example: 'It is important to have a healthy diet with plenty of fruit and vegetables.', bookRef: 'SB p. 71 & WB p. 41' },
  { id: 'u7v_11', word: 'suffer from stress / heart disease', ipa: '/ˈsʌf.ər frəm stres/', meaning: 'Bị căng thẳng / mắc bệnh tim', category: '7B: Health collocations', example: 'People who work 12 hours a day often suffer from stress.', bookRef: 'SB p. 71 & WB p. 41' },
  { id: 'u7v_12', word: 'allergic to', ipa: '/əˈlɜː.dʒɪk tuː/', meaning: 'Dị ứng với (thực phẩm, lông thú...)', category: '7B: Health collocations', example: 'We are allergic to nuts and eggs.', bookRef: 'SB p. 71 & WB p. 41' },
  { id: 'u7v_13', word: 'lack of sleep / Vitamin D', ipa: '/læk əv sliːp/', meaning: 'Thiếu ngủ / thiếu Vitamin D', category: '7B: Health collocations', example: 'Blue light from screens can cause a lack of sleep.', bookRef: 'SB p. 71 & WB p. 41' },
  { id: 'u7v_14', word: 'put on weight / lose weight', ipa: '/pʊt ɒn weɪt/', meaning: 'Tăng cân / Giảm cân', category: '7B: Health collocations', example: 'When I study late and skip exercise, I often put on weight.', bookRef: 'SB p. 71 & WB p. 41' },
  { id: 'u7v_15', word: 'get a prescription / take pills', ipa: '/ɡet ə prɪˈskrɪp.ʃən/', meaning: 'Nhận đơn thuốc / Uống thuốc viên', category: '7C: At the doctor’s', example: "I'll give you a prescription for something stronger.", bookRef: 'SB p. 72 & WB p. 42' },
  { id: 'u7v_16', word: 'a rash / a temperature / the flu', ipa: '/ə ræʃ/', meaning: 'Phát ban / Bị sốt / Bị cảm cúm', category: '7C: At the doctor’s', example: 'You should put cream on a rash and rest if you have the flu.', bookRef: 'SB p. 72' }
];

export const unit7StudentsBook = {
  gettingStarted: {
    image: '/extracted_images/unit7_p67_fishing.jpg',
    caption: "Minh họa Student's Book p. 67: Hai thế hệ (bà và cháu gái) cùng lội suối tập câu cá.",
    questions: [
      {
        id: 'u7_gs_1',
        question: '1. Look at the picture (p. 67). Who are the two people and what are they doing?',
        options: [
          'An older woman (likely a grandmother or mentor) is teaching a younger woman how to fly-fish in a river.',
          'Two tourists are swimming across a deep lake on holiday.',
          'A sports coach is repairing a boat on the beach.'
        ],
        correct: 0,
        explanation: 'Trong ảnh trang 67, hai nhân vật thuộc hai thế hệ khác nhau đang mặc đồ lội nước đứng giữa dòng suối; người lớn tuổi giàu kinh nghiệm đang hướng dẫn bạn trẻ cách câu cá bằng cần.'
      },
      {
        id: 'u7_gs_2',
        question: '2. How does the theme of the photo connect to Unit 7 "Changes"?',
        options: [
          'Learning new skills from experienced people and sharing knowledge across generations helps people grow and change.',
          'It shows that fishing equipment never changes over time.',
          'It argues that young people should avoid outdoor hobbies.'
        ],
        correct: 0,
        explanation: 'Bài Getting Started 1b hỏi về trải nghiệm học hỏi từ người giàu kinh nghiệm và điều thế hệ trẻ có thể dạy lại thế hệ lớn tuổi — nhấn mạnh sự thay đổi tích cực qua học hỏi.'
      },
      {
        id: 'u7_gs_3',
        question: '3. What is a good example of what younger generations can teach older generations (Ex 1b)?',
        options: [
          'Using smartphones, digital banking apps, social media, and modern online tools.',
          'How to forget past traditions completely.',
          'How to avoid communicating with family members.'
        ],
        correct: 0,
        explanation: 'Thế hệ trẻ thường giỏi công nghệ số (smartphone, ứng dụng, Internet) và có thể hướng dẫn thế hệ lớn tuổi tiếp cận công nghệ thuận tiện hơn.'
      }
    ]
  },

  unit7A: {
    quotes: [
      { letter: 'a', person: 'Michelle Obama', highlight: 'more quickly', summaryEn: 'Emphasizes that eating healthy food gives your body the best fuel, improves school grades and sports performance, brings more energy, makes you stronger, and helps you think more quickly.', summaryVi: 'Nhấn mạnh thực phẩm lành mạnh là nguồn nhiên liệu tốt nhất giúp học tập và thể thao hiệu quả hơn, nhiều năng lượng hơn, khỏe hơn và tư duy nhanh nhạy hơn.' },
      { letter: 'b', person: 'Chris Hemsworth', highlight: 'more anxious', summaryEn: 'Reflects on feeling more anxious lately about making the most of the opportunities life gives him.', summaryVi: 'Chia sẻ cảm giác gần đây lo lắng hơn về việc phải tận dụng tốt nhất cơ hội mà cuộc sống trao cho mình.' },
      { letter: 'c', person: 'Jane Goodall', highlight: 'not as fit as I was', summaryEn: 'Mentions visiting the chimpanzees twice a year, noting she is no longer as fit as she used to be when climbing up to the mountain top.', summaryVi: 'Kể rằng bà vẫn quay lại thăm tinh tinh 2 lần/năm, nhưng thừa nhận sức khỏe không còn dẻo dai như trước khi phải leo lên đỉnh núi.' },
      { letter: 'd', person: 'Beyoncé', highlight: 'braver / more secure / biggest', summaryEn: 'Explains how becoming a mother changed everything, making her much braver and more secure, with protecting her child as her biggest job.', summaryVi: 'Chia sẻ việc làm mẹ đã thay đổi mọi thứ: cô dũng cảm hơn, vững vàng hơn và nhiệm vụ lớn nhất là bảo vệ con mình.' },
      { letter: 'e', person: "Dwayne 'The Rock' Johnson", highlight: 'the loudest / the craziest / the most entertaining', summaryEn: 'States that his goal was never to be the loudest or the craziest, but to be the most entertaining.', summaryVi: 'Khẳng định mục tiêu của anh chưa bao giờ là ồn ào nhất hay điên rồ nhất, mà là trở thành người mang tính giải trí cao nhất.' },
      { letter: 'f', person: 'Pink', highlight: 'the most flexible', summaryEn: 'Talks about her favourite willow tree from childhood — the most flexible tree in nature that nothing can break.', summaryVi: 'Nói về cây liễu yêu thích từ thuở nhỏ — loài cây mềm dẻo linh hoạt nhất trong tự nhiên mà không gì có thể bẻ gãy.' }
    ],

    reading1b: [
      { id: 'sb7a_1b_1', prompt: '1. setting goals (đặt ra mục tiêu)', options: ['a (Michelle Obama)', 'b (Chris Hemsworth)', 'c (Jane Goodall)', 'd (Beyoncé)', 'e (Dwayne Johnson)', 'f (Pink)'], answer: 'e (Dwayne Johnson)', explanation: 'Dwayne Johnson nói rõ: "My goal was never to be the loudest or the craziest. It was to be the most entertaining." -> nói trực tiếp về việc đặt mục tiêu (setting goals).' },
      { id: 'sb7a_1b_2', prompt: '2. the body getting older (cơ thể già đi)', options: ['a (Michelle Obama)', 'b (Chris Hemsworth)', 'c (Jane Goodall)', 'd (Beyoncé)', 'e (Dwayne Johnson)', 'f (Pink)'], answer: 'c (Jane Goodall)', explanation: 'Jane Goodall nói bà không còn khỏe như trước ("not as fit as I was") nên leo núi tìm tinh tinh khó khăn hơn -> nói về cơ thể già đi.' },
      { id: 'sb7a_1b_3', prompt: '3. how nature can tell you how to live life (thiên nhiên dạy cách sống)', options: ['a (Michelle Obama)', 'b (Chris Hemsworth)', 'c (Jane Goodall)', 'd (Beyoncé)', 'e (Dwayne Johnson)', 'f (Pink)'], answer: 'f (Pink)', explanation: 'Pink lấy hình ảnh cây liễu mềm dẻo nhất tự nhiên và không gì bẻ gãy nổi làm bài học sống linh hoạt, bền bỉ.' },
      { id: 'sb7a_1b_4', prompt: '4. a healthy lifestyle (lối sống lành mạnh)', options: ['a (Michelle Obama)', 'b (Chris Hemsworth)', 'c (Jane Goodall)', 'd (Beyoncé)', 'e (Dwayne Johnson)', 'f (Pink)'], answer: 'a (Michelle Obama)', explanation: 'Michelle Obama nhấn mạnh tầm quan trọng của chế độ ăn lành mạnh để cơ thể có năng lượng và trí não minh mẫn hơn.' },
      { id: 'sb7a_1b_5', prompt: '5. taking advantage of what life offers you (tận dụng cơ hội cuộc sống)', options: ['a (Michelle Obama)', 'b (Chris Hemsworth)', 'c (Jane Goodall)', 'd (Beyoncé)', 'e (Dwayne Johnson)', 'f (Pink)'], answer: 'b (Chris Hemsworth)', explanation: 'Chris Hemsworth nói về áp lực tận dụng cơ hội ("Here\'s your opportunity, now you\'ve got to make something of it").' },
      { id: 'sb7a_1b_6', prompt: '6. becoming a parent (trở thành cha/mẹ)', options: ['a (Michelle Obama)', 'b (Chris Hemsworth)', 'c (Jane Goodall)', 'd (Beyoncé)', 'e (Dwayne Johnson)', 'f (Pink)'], answer: 'd (Beyoncé)', explanation: 'Beyoncé nói trực tiếp về "Motherhood" (thiên chức làm mẹ) và việc sinh con đã thay đổi góc nhìn của cô.' }
    ],

    reading1c: [
      { id: 'sb7a_1c_1', prompt: '1. Which quotes talk about "the way the person lives their life" (cách sống / triết lý sống)?', options: ['a, e, f (Michelle Obama, Dwayne Johnson, Pink)', 'b, c, d (Chris Hemsworth, Jane Goodall, Beyoncé)', 'Only a and b'], answer: 'a, e, f (Michelle Obama, Dwayne Johnson, Pink)', explanation: 'Trích dẫn a (lối sống ăn uống khỏe), e (triết lý mục tiêu sự nghiệp), f (bài học sống linh hoạt từ cây liễu) nói về quan điểm/cách sống ổn định.' },
      { id: 'sb7a_1c_2', prompt: '2. Which quotes talk about "some kind of change in the person\'s life" (sự thay đổi trong cuộc sống)?', options: ['a, e, f (Michelle Obama, Dwayne Johnson, Pink)', 'b, c, d (Chris Hemsworth, Jane Goodall, Beyoncé)', 'Only c and f'], answer: 'b, c, d (Chris Hemsworth, Jane Goodall, Beyoncé)', explanation: 'Trích dẫn b (gần đây lo lắng hơn về cơ hội), c (không còn khỏe như trước), d (việc làm mẹ thay đổi hoàn toàn bản thân) đều mô tả sự thay đổi theo thời gian.' }
    ],

    grammar2aTable: [
      { id: 'sb7a_2a_1', prompt: '1. Short adjectives — Comparative (từ trích dẫn d của Beyoncé):', options: ['braver', 'more brave', 'bravest'], answer: 'braver', explanation: '"brave" là tính từ ngắn kết thúc bằng -e nên chỉ thêm -r -> braver.' },
      { id: 'sb7a_2a_2', prompt: '2. Short adjectives — Superlative (từ trích dẫn e của Dwayne Johnson):', options: ['the loudest', 'the most loud', 'louder'], answer: 'the loudest', explanation: '"loud" là tính từ 1 âm tiết nên so sánh nhất là the + loud + -est -> the loudest.' },
      { id: 'sb7a_2a_3', prompt: '3. Adjectives ending in -y — Superlative (từ trích dẫn e):', options: ['the craziest', 'the crazyest', 'the most crazy'], answer: 'the craziest', explanation: '"crazy" kết thúc bằng phụ âm + y -> đổi y thành i rồi thêm -est -> the craziest.' },
      { id: 'sb7a_2a_4', prompt: '4. Long adjectives — Comparative (từ trích dẫn b của Chris Hemsworth):', options: ['more anxious', 'anxiouser', 'most anxious'], answer: 'more anxious', explanation: '"anxious" là tính từ dài (2 âm tiết không tận cùng bằng -y) nên dùng more + adj -> more anxious.' },
      { id: 'sb7a_2a_5', prompt: '5. Long adjectives — Superlative (từ trích dẫn e của Dwayne Johnson):', options: ['the most entertaining', 'the entertainingest', 'more entertaining'], answer: 'the most entertaining', explanation: '"entertaining" là tính từ dài (4 âm tiết) nên so sánh nhất là the most entertaining.' },
      { id: 'sb7a_2a_6', prompt: '6. Regular adverbs — Comparative (từ trích dẫn a của Michelle Obama):', options: ['more quickly', 'quicklier', 'most quickly'], answer: 'more quickly', explanation: '"quickly" là trạng từ có quy tắc (đuôi -ly) nên so sánh hơn là more quickly.' }
    ],

    grammar2b: [
      { id: 'sb7a_2b_1', prompt: '1. "I am not as fit as I was." có nghĩa là gì?', options: ["a. I haven't changed. I'm equally fit now.", "b. I've changed. I'm less fit now."], answer: "b. I've changed. I'm less fit now.", explanation: '"not as + adj + as" diễn tả hiện tại kém hơn trước kia (less fit now).' },
      { id: 'sb7a_2b_2', prompt: '2. "I am as fit as I was." có nghĩa là gì?', options: ["a. I haven't changed. I'm equally fit now.", "b. I've changed. I'm less fit now."], answer: "a. I haven't changed. I'm equally fit now.", explanation: '"as + adj + as" (khẳng định) diễn tả mức độ ngang bằng nhau (equally fit now).' }
    ],

    grammar2d: [
      { id: 'sb7a_2d_1', prompt: '1. My life is ______ than it was five years ago. (good)', options: ['better', 'gooder', 'more good', 'the best'], answer: 'better', explanation: 'Có "than" -> so sánh hơn; "good" là tính từ bất quy tắc chuyển thành "better".' },
      { id: 'sb7a_2d_2', prompt: "2. I'm the ______ I've ever been. (confident)", options: ['most confident', 'more confident', 'confidentest', 'as confident'], answer: 'most confident', explanation: 'Có "the" + "I\'ve ever been" -> so sánh nhất; "confident" (3 âm tiết) dùng "most confident".' },
      { id: 'sb7a_2d_3', prompt: '3. I learn ______ than when I was younger. (slowly)', options: ['more slowly', 'slowlier', 'most slowly', 'slowly'], answer: 'more slowly', explanation: 'Có "than" + trạng từ dài đuôi -ly ("slowly") -> so sánh hơn là "more slowly".' },
      { id: 'sb7a_2d_4', prompt: "4. I'm not as ______ as I was a year ago. (busy)", options: ['busy', 'busier', 'busiest', 'more busy'], answer: 'busy', explanation: 'Trong cấu trúc so sánh ngang bằng "not as ... as", tính từ giữ nguyên mẫu là "busy".' },
      { id: 'sb7a_2d_5', prompt: "5. This is the ______ town I've ever lived in. (large)", options: ['largest', 'larger', 'most large', 'large'], answer: 'largest', explanation: 'Có "the" + "I\'ve ever lived in" -> so sánh nhất; "large" (1 âm tiết, tận cùng -e) thêm -st -> "largest".' },
      { id: 'sb7a_2d_6', prompt: '6. My home is ______ these days. (tidy)', options: ['tidier', 'more tidy', 'tidiest', 'tidy'], answer: 'tidier', explanation: 'So sánh hiện tại (these days) với trước kia -> so sánh hơn; "tidy" đổi -y thành -ier -> "tidier".' },
      { id: 'sb7a_2d_7', prompt: '7. I work ______ now than I did five years ago. (hard)', options: ['harder', 'more hard', 'hardest', 'hardly'], answer: 'harder', explanation: '"hard" là trạng từ ngắn (không thêm -ly khi mang nghĩa chăm chỉ) -> so sánh hơn là "harder".' },
      { id: 'sb7a_2d_8', prompt: '8. I speak English ______ than I did a year ago. (good)', options: ['better', 'more well', 'gooder', 'best'], answer: 'better', explanation: 'Bổ nghĩa cho động từ "speak" dùng trạng từ "well", dạng so sánh hơn bất quy tắc của cả good/well là "better".' }
    ],

    listening3c: [
      { id: 'sb7a_3c_1', prompt: '1. He/She was happy as a small child.', options: ['SA (Steven Adams)', 'SG (Selena Gomez)', 'B (Both)'], answer: 'SA (Steven Adams)', explanation: 'Transcript 07.03: "Steven\'s childhood was happy, but that happiness ended suddenly when his father died." Còn tuổi thơ Selena rất vất vả.' },
      { id: 'sb7a_3c_2', prompt: "2. He/She couldn't afford healthy food.", options: ['SA (Steven Adams)', 'SG (Selena Gomez)', 'B (Both)'], answer: 'SG (Selena Gomez)', explanation: 'Transcript 07.03: "Sometimes the only food they could afford was tinned spaghetti that they bought at the dollar store."' },
      { id: 'sb7a_3c_3', prompt: '3. He/She got help from his/her family.', options: ['SA (Steven Adams)', 'SG (Selena Gomez)', 'B (Both)'], answer: 'B (Both)', explanation: 'Cả hai đều được gia đình nâng đỡ: Steven được anh trai Warren đưa tới Wellington vào học viện bóng rổ; Selena được mẹ hy sinh sự nghiệp để hỗ trợ.' },
      { id: 'sb7a_3c_4', prompt: '4. He/She had problems after a sad event.', options: ['SA (Steven Adams)', 'SG (Selena Gomez)', 'B (Both)'], answer: 'B (Both)', explanation: 'Cả hai đều trải qua biến cố buồn: bố Steven qua đời năm 13 tuổi khiến anh trốn học; bố mẹ Selena ly hôn năm 5 tuổi khiến gia đình rơi vào túng thiếu.' },
      { id: 'sb7a_3c_5', prompt: '5. He/She stopped going to school.', options: ['SA (Steven Adams)', 'SG (Selena Gomez)', 'B (Both)'], answer: 'SA (Steven Adams)', explanation: 'Transcript 07.03: "Steven started missing school... it quickly became a regular thing."' },
      { id: 'sb7a_3c_6', prompt: "6. He/She didn't become famous easily.", options: ['SA (Steven Adams)', 'SG (Selena Gomez)', 'B (Both)'], answer: 'B (Both)', explanation: 'Steven phải kỷ luật tập luyện từ tuổi thiếu niên khó khăn; Selena làm việc 5 năm ở các chương trình thiếu nhi trước khi nổi tiếng năm 2007.' },
      { id: 'sb7a_3c_7', prompt: '7. He/She moved to a new city.', options: ['SA (Steven Adams)', 'SG (Selena Gomez)', 'B (Both)'], answer: 'B (Both)', explanation: 'Steven chuyển từ Rotorua tới Wellington (rồi sang Mỹ); Selena cùng mẹ chuyển từ Texas tới Hollywood.' },
      { id: 'sb7a_3c_8', prompt: '8. He/She is not only interested in money.', options: ['SA (Steven Adams)', 'SG (Selena Gomez)', 'B (Both)'], answer: 'SG (Selena Gomez)', explanation: 'Transcript 07.03 nhấn mạnh Selena rất tích cực làm từ thiện ("she does a lot of work for charity / is very active in charity work").' }
    ],

    vocab4a: [
      { id: 'sb7a_4a_1', prompt: "1. Selena Gomez's parents ______ when she was five years old.", options: ['got divorced', 'got paid', 'got work', 'got support', 'got an offer'], answer: 'got divorced', explanation: 'Ngữ cảnh bố mẹ ly hôn trong quá khứ (when she was five) -> chia quá khứ đơn: got divorced.' },
      { id: 'sb7a_4a_2', prompt: "2. Selena's mother found it hard to ______ as an actress.", options: ['get work', 'got work', 'get divorced', 'get paid', 'get support'], answer: 'get work', explanation: 'Sau "found it hard to + V-inf" -> giữ nguyên mẫu "get work" (tìm việc làm).' },
      { id: 'sb7a_4a_3', prompt: '3. Selena ______ from her mother at the beginning of her career.', options: ['got support', 'get support', 'got paid', 'got divorced', 'got an offer'], answer: 'got support', explanation: 'Kể sự việc quá khứ ở đầu sự nghiệp -> chia quá khứ đơn "got support" (nhận được sự ủng hộ).' },
      { id: 'sb7a_4a_4', prompt: '4. In June 2012, Steven ______ of a place from the Pittsburgh Panthers.', options: ['got an offer', 'get an offer', 'got paid', 'got work', 'got support'], answer: 'got an offer', explanation: 'Có mốc thời gian quá khứ "In June 2012" + "of a place" -> got an offer (nhận lời mời).' },
      { id: 'sb7a_4a_5', prompt: '5. He ______ more than $20 million a year.', options: ['gets paid', 'got paid', 'get paid', 'gets work', 'gets divorced'], answer: 'gets paid', explanation: 'Audio 07.04 đọc "got paid" và 07.03 dùng hiện tại "gets paid" cho thu nhập NBA hiện tại; chấp nhận gets paid (hiện tại đơn với ngôi He) — theo đúng bài đọc & Audio 07.03.' }
    ]
  },

  unit7B: {
    articleSections: [
      { heading: 'Food and drink (Ăn uống — 1970s vs Today)', stats: 'Thịt đỏ (bò): 1970s = 34 kg/năm -> Today = 23.5 kg/năm', summaryEn: 'In the 1970s, people worried less about nutrition, ate much more red meat, and preferred white bread. Today, white bread sales have dropped by 75% in the UK as people choose wholemeal bread and generally eat a healthier diet (though chips remain popular).', summaryVi: 'Thập niên 1970 người dân ít lo về dinh dưỡng, ăn nhiều thịt đỏ và chuộng bánh mì trắng. Ngày nay lượng bánh mì trắng ở Anh giảm 75%, mọi người chuyển sang bánh mì nguyên cám và ăn lành mạnh hơn (dù vẫn thích khoai tây chiên).' },
      { heading: 'Healthcare (Y tế — 1970s vs Today)', stats: 'Tuổi thọ trung bình: 1970s = 73 tuổi -> Today = 78 tuổi', summaryEn: 'Advances in medicine (such as statins to lower cholesterol and reduce heart disease) and hospital technology (like MRI scanners that see inside the body) help people live longer. However, food allergies have worsened, possibly linked to a lack of Vitamin D from spending less time in the sun.', summaryVi: 'Tiến bộ thuốc (như statin giảm cholesterol, giảm bệnh tim) và máy chụp MRI giúp chẩn đoán chính xác và tăng tuổi thọ. Tuy nhiên bệnh dị ứng tăng mạnh hơn xưa, có thể do thiếu Vitamin D vì ít ra nắng.' },
      { heading: 'Exercise (Vận động — 1970s vs Today)', stats: 'Người trưởng thành thừa cân: 1970s = 15% -> Today = 40%', summaryEn: 'Regular gym workouts began growing in the 1970s as people wanted to keep in shape and get fit; over 10 million Britons now attend gyms. Yet overall daily activity is lower than in the 1970s because more people drive cars instead of walking, so fitness programmes are now essential.', summaryVi: 'Phong trào tập gym nở rộ từ thập niên 1970 với hơn 10 triệu người Anh đi tập hiện nay. Dù vậy hoạt động thường ngày lại giảm so với xưa do đi ô tô nhiều hơn đi bộ, nên cần chương trình tập thể hình.' },
      { heading: 'Technology (Công nghệ — 1970s vs Today)', stats: 'Tác động 2 chiều: Tiện lợi nhưng dễ ít vận động & mất ngủ', summaryEn: 'Unlike the 1970s, people now spend long hours sitting at computers, causing neck, shoulder, and back pain. Blue light from screens leads to lack of sleep and stress. Positively, online workouts, health apps, and fitness trackers help people monitor their exercise.', summaryVi: 'Khác thập niên 1970, ngày nay ngồi máy tính lâu gây đau cổ, vai, lưng; ánh sáng xanh gây thiếu ngủ và stress. Mặt tích cực là video tập online, app sức khỏe và đồng hồ theo dõi vận động giúp kiểm soát sức khỏe.' }
    ],

    reading1b: [
      { id: 'sb7b_1b_1', prompt: "1. In the 1970s, people didn't worry so much about the food they ate.", options: ['True (T)', 'False (F)'], answer: 'True (T)', explanation: 'Đoạn Food and drink khẳng định rõ: những năm 1970 mọi người ít lo lắng về đồ ăn, tiêu thụ nhiều thịt đỏ và bánh mì trắng.' },
      { id: 'sb7b_1b_2', prompt: "2. In the 1970s, people didn't live as long as they do today.", options: ['True (T)', 'False (F)'], answer: 'True (T)', explanation: 'Biểu đồ Healthcare cho thấy tuổi thọ trung bình năm 1970s là 73 tuổi, thấp hơn ngày nay (78 tuổi).' },
      { id: 'sb7b_1b_3', prompt: '3. In the 1970s, people spent more time at the gym.', options: ['True (T)', 'False (F)'], answer: 'False (F)', explanation: 'Sai! Đoạn Exercise nêu hồi đầu thập niên 1970 có rất ít phòng gym; ngày nay mới có hơn 10 triệu người Anh đi tập gym.' },
      { id: 'sb7b_1b_4', prompt: "4. In the 1970s, people didn't spend time in front of computers.", options: ['True (T)', 'False (F)'], answer: 'True (T)', explanation: 'Đúng! Đoạn Technology nêu rõ thập niên 1970 mọi người chưa ngồi trước màn hình máy tính như ngày nay.' }
    ],

    reading1d: [
      { id: 'sb7b_1d_1', prompt: '1. Why is eating too much red meat a problem?', options: ['Because it can be bad for your health.', 'Because it causes Vitamin D deficiency.', 'Because it makes people allergic to bread.'], answer: 'Because it can be bad for your health.', explanation: 'Đoạn Food and drink cho biết khoa học đã phát hiện ăn quá nhiều thịt đỏ có hại cho sức khỏe.' },
      { id: 'sb7b_1d_2', prompt: '2. What is a change in eating habits in the UK?', options: ['People now prefer wholemeal bread and eat less red meat than in the 1970s.', 'People stopped eating chips completely.', 'White bread sales increased by 75%.'], answer: 'People now prefer wholemeal bread and eat less red meat than in the 1970s.', explanation: 'Doanh số bánh mì trắng giảm 75%, người Anh chuộng bánh mì nguyên cám hơn và ăn ít thịt đỏ hơn.' },
      { id: 'sb7b_1d_3', prompt: '3. What two improvements in medical treatment have helped people live longer?', options: ['Drugs like statins (lowering cholesterol) and MRI scanners.', 'Only drinking more water and sleeping late.', 'Using fitness trackers and eating white bread.'], answer: 'Drugs like statins (lowering cholesterol) and MRI scanners.', explanation: 'Đoạn Healthcare nêu 2 tiến bộ: thuốc statin giảm cholesterol (giảm bệnh tim) và máy chụp MRI nhìn vào bên trong cơ thể.' },
      { id: 'sb7b_1d_4', prompt: '4. What health problem has NOT improved since the 1970s?', options: ['Allergies (more people are allergic to various foods).', 'Heart disease.', 'Average lifespan.'], answer: 'Allergies (more people are allergic to various foods).', explanation: 'Một lĩnh vực tệ hơn trước là dị ứng (allergies), ngày càng nhiều người dị ứng thực phẩm hơn thập niên 1970.' },
      { id: 'sb7b_1d_5', prompt: '5. Why has exercise and fitness become popular since the 1970s?', options: ['Because people decided they wanted to keep in shape and get fit.', 'Because cars were banned in the UK.', 'Because gyms were free for everyone.'], answer: 'Because people decided they wanted to keep in shape and get fit.', explanation: 'Đoạn Exercise giải thích số phòng gym tăng vì mọi người muốn giữ dáng (keep in shape) và khỏe khoắn hơn (get fit).' },
      { id: 'sb7b_1d_6', prompt: "6. What is different now about people's everyday activity?", options: ['People are less active in daily life and walk less because more people own cars.', 'People walk twice as much to work.', 'Nobody sits down during the workday.'], answer: 'People are less active in daily life and walk less because more people own cars.', explanation: 'Nhìn chung sinh hoạt hàng ngày kém năng động hơn vì nhiều người có ô tô nên đi bộ ít hơn hẳn.' },
      { id: 'sb7b_1d_7', prompt: '7. In what ways can computer use be bad for our health?', options: ['Sitting too long causes neck/shoulder/back pain, and blue light causes lack of sleep and stress.', 'It lowers cholesterol too quickly.', 'It makes people exercise too much outdoors.'], answer: 'Sitting too long causes neck/shoulder/back pain, and blue light causes lack of sleep and stress.', explanation: 'Ngồi sai tư thế lâu gây đau cổ/vai/lưng; ánh sáng xanh từ màn hình gây thiếu ngủ và căng thẳng.' },
      { id: 'sb7b_1d_8', prompt: '8. What can we now use to find out if we are getting enough exercise?', options: ['Smartphone health apps and wearable fitness trackers.', 'MRI scanners in hospitals.', 'White bread nutrition labels.'], answer: 'Smartphone health apps and wearable fitness trackers.', explanation: 'Đoạn cuối Technology nêu rõ ứng dụng sức khỏe trên điện thoại và thiết bị theo dõi vận động (fitness trackers).' }
    ],

    vocab2aCategories: [
      { id: 'sb7b_2a_1', prompt: 'eat a healthy diet', options: ['1. Food', '2. Exercise', '3. Health problems'], answer: '1. Food', explanation: '"eat a healthy diet" (ăn chế độ lành mạnh) thuộc chủ đề Thực phẩm / Ăn uống (Food).' },
      { id: 'sb7b_2a_2', prompt: 'suffer from heart disease', options: ['1. Food', '2. Exercise', '3. Health problems'], answer: '3. Health problems', explanation: '"suffer from heart disease" (mắc bệnh tim) thuộc chủ đề Vấn đề sức khỏe (Health problems).' },
      { id: 'sb7b_2a_3', prompt: 'allergic to (various foods)', options: ['1. Food', '2. Exercise', '3. Health problems'], answer: '3. Health problems', explanation: '"allergic to" (bị dị ứng) là vấn đề sức khỏe (liên quan cả Food nhưng gốc là Health problems).' },
      { id: 'sb7b_2a_4', prompt: 'a lack of Vitamin D / lack of sleep', options: ['1. Food', '2. Exercise', '3. Health problems'], answer: '3. Health problems', explanation: 'Thiếu Vitamin D và thiếu ngủ là các vấn đề sức khỏe (Health problems).' },
      { id: 'sb7b_2a_5', prompt: 'keep in shape / get fit / a fitness programme', options: ['1. Food', '2. Exercise', '3. Health problems'], answer: '2. Exercise', explanation: 'Giữ dáng, tập thể lực và chương trình tập thể hình thuộc chủ đề Vận động (Exercise).' },
      { id: 'sb7b_2a_6', prompt: 'suffer from stress', options: ['1. Food', '2. Exercise', '3. Health problems'], answer: '3. Health problems', explanation: 'Bị căng thẳng (stress) thuộc chủ đề Vấn đề sức khỏe (Health problems).' }
    ],

    vocab2b: [
      { id: 'sb7b_2b_1', prompt: '1. I have problems walking upstairs these days – I really need to ______.', options: ['get fit', 'keep in shape', 'suffer from stress', 'have a healthy diet'], answer: 'get fit', explanation: 'Leo cầu thang khó khăn -> cần rèn thể lực để khỏe lên: "get fit" (Audio 07.07).' },
      { id: 'sb7b_2b_2', prompt: '2. I often have sleeping problems – the next day the ______ makes me feel exhausted.', options: ['lack of sleep', 'lack of Vitamin D', 'fitness programme', 'heart disease'], answer: 'lack of sleep', explanation: 'Gặp vấn đề giấc ngủ -> sự thiếu ngủ ("lack of sleep") khiến hôm sau kiệt sức.' },
      { id: 'sb7b_2b_3', prompt: "3. In my family we have a low-cholesterol diet – I don't think we'll ever ______.", options: ['suffer from heart disease', 'suffer from stress', 'get fit', 'keep in shape'], answer: 'suffer from heart disease', explanation: 'Chế độ ăn ít cholesterol giúp phòng ngừa bệnh tim -> "suffer from heart disease".' },
      { id: 'sb7b_2b_4', prompt: '4. When I joined my gym, I got ______ from a trainer.', options: ['a fitness programme', 'a healthy diet', 'a lack of sleep', 'heart disease'], answer: 'a fitness programme', explanation: 'Huấn luyện viên phòng gym thiết kế lịch tập -> "a fitness programme".' },
      { id: 'sb7b_2b_5', prompt: '5. They all work 10 to 12 hours a day and they all ______.', options: ['suffer from stress', 'suffer from heart disease', 'are allergic', 'get fit'], answer: 'suffer from stress', explanation: 'Làm việc quá sức 10–12 tiếng/ngày dẫn tới căng thẳng -> "suffer from stress".' },
      { id: 'sb7b_2b_6', prompt: '6. We ______ to nuts and eggs – we get ill if we eat them.', options: ['are allergic', 'suffer from', 'have a diet', 'keep in shape'], answer: 'are allergic', explanation: 'Cấu trúc "be allergic to + N" (dị ứng với hạt và trứng).' },
      { id: 'sb7b_2b_7', prompt: "7. I ______, but sometimes I eat food that's bad for me – like chips or chocolate.", options: ['have a healthy diet', 'get fit', 'suffer from stress', 'keep in shape'], answer: 'have a healthy diet', explanation: 'Vế sau đối lập ("but sometimes I eat food that\'s bad") -> vế đầu: "have a healthy diet" (hoặc "eat a healthy diet").' },
      { id: 'sb7b_2b_8', prompt: '8. He stayed inside all summer and suffered from ______.', options: ['a lack of Vitamin D', 'a lack of sleep', 'heart disease', 'stress'], answer: 'a lack of Vitamin D', explanation: 'Ở trong nhà cả mùa hè không tiếp xúc ánh nắng -> thiếu Vitamin D ("a lack of Vitamin D").' },
      { id: 'sb7b_2b_9', prompt: "9. I don't want to put on weight, so I walk to work each day to ______.", options: ['keep in shape', 'suffer from stress', 'get a fitness programme', 'have a healthy diet'], answer: 'keep in shape', explanation: 'Không muốn tăng cân nên đi bộ mỗi ngày để giữ dáng -> "keep in shape".' }
    ],

    grammar3bRule: [
      { id: 'sb7b_3b_1', prompt: '1. To talk about something that was different in the past, we use ______ + infinitive.', options: ['used to', 'use to', 'using to'], answer: 'used to', explanation: 'Câu khẳng định diễn tả thói quen/trạng thái quá khứ dùng: used to + V-infinitive.' },
      { id: 'sb7b_3b_2', prompt: '2. The negative form is ______ + infinitive.', options: ["didn't use to", "didn't used to", 'not used to'], answer: "didn't use to", explanation: 'Câu phủ định mượn trợ động từ "didn\'t" nên "use" trở về nguyên mẫu: didn\'t use to + V-inf.' }
    ],

    grammar3e: [
      { id: 'sb7b_3e_1', prompt: '1. When I was a child, I ______ to school every day. (walk)', options: ['used to walk', "didn't use to walk", 'use to walk'], answer: 'used to walk', explanation: 'Thói quen lặp lại thời thơ ấu -> dùng khẳng định "used to walk".' },
      { id: 'sb7b_3e_2', prompt: '2. When I was a teenager, my parents ______ I was lazy. (think)', options: ['used to think', "didn't use to think", 'use to think'], answer: 'used to think', explanation: 'Suy nghĩ trước đây của bố mẹ hồi thiếu niên -> "used to think".' },
      { id: 'sb7b_3e_3', prompt: '3. I ______ allergic to seafood, but now I am. (not be)', options: ["didn't use to be", "didn't used to be", 'used to be'], answer: "didn't use to be", explanation: 'Vế sau là "but now I am" -> quá khứ là phủ định: "didn\'t use to be" (nhớ bỏ chữ d ở use).' },
      { id: 'sb7b_3e_4', prompt: '4. People in my country ______ a lot of fast food, but they do now. (not eat)', options: ["didn't use to eat", "didn't used to eat", 'used to eat'], answer: "didn't use to eat", explanation: 'Vế sau là "but they do now" -> quá khứ là phủ định: "didn\'t use to eat".' },
      { id: 'sb7b_3e_5', prompt: '5. I ______ more time outdoors than I do now. (spend)', options: ['used to spend', "didn't use to spend", 'use to spend'], answer: 'used to spend', explanation: 'So sánh với hiện tại ("than I do now") -> trước kia từng dành nhiều thời gian ngoài trời hơn: "used to spend".' },
      { id: 'sb7b_3e_6', prompt: '6. Healthcare in my country ______ better than it is now. (be / not be)', options: ["didn't use to be", 'used to be', "didn't used to be"], answer: 'used to be', explanation: 'Dựa theo hộp từ còn lại "be" (câu 3 đã dùng "not be"), đáp án sách là "used to be" (bạn có thể đổi sang phủ định nếu đúng với thực tế đất nước mình ở 3f).' }
    ]
  },

  unit7C: {
    vocab1ab: [
      { id: 'sb7c_1_1', prompt: '1. You have a red itchy rash on your arm. What should you do?', options: ['put on cream', 'have an operation', 'get a broken leg cast'], answer: 'put on cream', explanation: 'Bị phát ban (a rash) trên da thường bôi kem dưỡng/thuốc mỡ -> "put on cream".' },
      { id: 'sb7c_1_2', prompt: '2. You have a broken leg after a skiing accident. Where do you go?', options: ['go to the hospital', 'take a cough sweet', 'put on cream'], answer: 'go to the hospital', explanation: 'Gãy chân (a broken leg) cần cấp cứu, chụp X-quang và bó bột tại bệnh viện -> "go to the hospital".' },
      { id: 'sb7c_1_3', prompt: '3. The doctor writes down the stronger medicine you need so you can buy it. What is this?', options: ['get a prescription from a doctor', 'have an operation', 'go to the gym'], answer: 'get a prescription from a doctor', explanation: 'Đơn thuốc bác sĩ kê để ra hiệu thuốc mua gọi là "a prescription".' },
      { id: 'sb7c_1_4', prompt: '4. You have a mild cold or temperature and need basic medicine without seeing a surgeon.', options: ["go to the chemist's / take pills or other medicine", 'have an operation', 'stay in hospital for a month'], answer: "go to the chemist's / take pills or other medicine", explanation: 'Cảm nhẹ hoặc sốt nhẹ có thể ra hiệu thuốc ("go to the chemist\'s") mua thuốc hạ sốt/cảm.' }
    ],

    listening2ab: [
      { id: 'sb7c_2_1', prompt: '1. Why has Leo gone to the doctor? (Audio 07.10)', options: ["His back hurts badly and he can't get to sleep.", 'He broke his leg playing football.', 'He has a skin rash and high fever.'], answer: "His back hurts badly and he can't get to sleep.", explanation: 'Transcript 07.10: "Well, my back hurts. It\'s very painful. And I can\'t get to sleep."' },
      { id: 'sb7c_2_2', prompt: '2. When did Leo’s back problem start?', options: ['About three or four days ago.', 'Two months ago.', 'This morning.'], answer: 'About three or four days ago.', explanation: 'Leo trả lời bác sĩ: "About three or four days ago."' },
      { id: 'sb7c_2_3', prompt: '3. What other information does the doctor find out in Part 1?', options: ['No recent accidents or sports injuries; it hurts when walking/sitting; Leo spent days in bed and feels exhausted.', 'He fell off his bike yesterday.', 'He is allergic to aspirin.'], answer: 'No recent accidents or sports injuries; it hurts when walking/sitting; Leo spent days in bed and feels exhausted.', explanation: 'Leo khẳng định không gặp tai nạn hay chấn thương thể thao, đau khi đi/ngồi, nằm giường mấy ngày qua và thấy kiệt sức.' }
    ],

    useful3a: [
      { id: 'sb7c_3a_1', prompt: '1. My ______ hurts.', options: ['back', 'painful', 'get to sleep', 'all the time', 'exhausted'], answer: 'back', explanation: 'Sau "My" cần một danh từ bộ phận cơ thể -> "back" (My back hurts).' },
      { id: 'sb7c_3a_2', prompt: "2. It's very ______.", options: ['painful', 'back', 'get to sleep', 'all the time', 'exhausted'], answer: 'painful', explanation: 'Mô tả cơn đau/vị trí đau bằng tính từ sau "It\'s very" -> "painful".' },
      { id: 'sb7c_3a_3', prompt: "3. I can't ______.", options: ['get to sleep', 'painful', 'back', 'all the time', 'exhausted'], answer: 'get to sleep', explanation: 'Sau động từ khuyết thiếu "can\'t" cần động từ nguyên mẫu -> "get to sleep".' },
      { id: 'sb7c_3a_4', prompt: '4. It hurts ______.', options: ['all the time', 'exhausted', 'painful', 'back', 'get to sleep'], answer: 'all the time', explanation: 'Cụm trạng ngữ chỉ tần suất "all the time" (suốt cả ngày / mọi lúc).' },
      { id: 'sb7c_3a_5', prompt: '5. I feel ______.', options: ['exhausted', 'painful', 'back', 'get to sleep', 'all the time'], answer: 'exhausted', explanation: 'Sau "I feel" dùng tính từ chỉ cảm giác cơ thể người -> "exhausted" (kiệt sức).' }
    ],

    listening4a: [
      { id: 'sb7c_4a_1', prompt: '1. stay in bed (nằm trên giường)', options: ['✓ Doctor suggests', '✗ Doctor advises AGAINST'], answer: '✗ Doctor advises AGAINST', explanation: 'Bác sĩ nói rõ: "you shouldn\'t stay in bed – that\'s not going to help."' },
      { id: 'sb7c_4a_2', prompt: '2. do the things you normally do (sinh hoạt bình thường nhẹ nhàng)', options: ['✓ Doctor suggests', '✗ Doctor advises AGAINST'], answer: '✓ Doctor suggests', explanation: 'Bác sĩ khuyên: "try to do all the things you normally do, but gently."' },
      { id: 'sb7c_4a_3', prompt: '3. stay in the same position for a long time (giữ nguyên 1 tư thế lâu)', options: ['✓ Doctor suggests', '✗ Doctor advises AGAINST'], answer: '✗ Doctor advises AGAINST', explanation: 'Bác sĩ nhắc: "don\'t stay in the same position for a long time."' },
      { id: 'sb7c_4a_4', prompt: '4. do some exercise (đi bộ ngắn / tập lại khi sẵn sàng)', options: ['✓ Doctor suggests', '✗ Doctor advises AGAINST'], answer: '✓ Doctor suggests', explanation: 'Bác sĩ khuyên đi dạo ngắn ("go for a short walk") và tập thể dục lại ("start doing exercise again").' },
      { id: 'sb7c_4a_5', prompt: '5. take pills for the pain (uống thuốc giảm đau kê đơn)', options: ['✓ Doctor suggests', '✗ Doctor advises AGAINST'], answer: '✓ Doctor suggests', explanation: 'Bác sĩ kê đơn thuốc giảm đau mạnh hơn và hướng dẫn uống sau khi ăn khi cần.' }
    ],

    listening4b: [
      { id: 'sb7c_4b_1', prompt: '1. Leo is going to the gym a lot at the moment.', options: ['True (T)', 'False (F)'], answer: 'False (F)', explanation: 'Sai! Leo nói: "I usually go to the gym, but I haven\'t been recently" vì quá bận việc.' },
      { id: 'sb7c_4b_2', prompt: '2. Leo sits down a lot for his job.', options: ['True (T)', 'False (F)'], answer: 'True (T)', explanation: 'Đúng! Leo làm văn phòng nên ngồi trước máy tính rất nhiều ("spend a lot of time at my computer").' },
      { id: 'sb7c_4b_3', prompt: "3. Leo isn't taking anything for the pain.", options: ['True (T)', 'False (F)'], answer: 'False (F)', explanation: 'Sai! Leo nói đã uống aspirin ("Yes, I\'ve taken some aspirin").' },
      { id: 'sb7c_4b_4', prompt: '4. Leo has to take two pills every two hours.', options: ['True (T)', 'False (F)'], answer: 'False (F)', explanation: 'Sai! Bác sĩ dặn tối đa 2 viên mỗi BỐN giờ ("No more than two every four hours"), không phải mỗi 2 giờ.' },
      { id: 'sb7c_4b_5', prompt: "5. Leo shouldn't take more than 24 pills in a day.", options: ['True (T)', 'False (F)'], answer: 'False (F)', explanation: 'Sai! Bác sĩ dặn không uống quá TÁM viên trong 24 giờ ("don\'t take any more than eight in a 24-hour period").' },
      { id: 'sb7c_4b_6', prompt: '6. Leo might need to see the doctor again in a week.', options: ['True (T)', 'False (F)'], answer: 'True (T)', explanation: 'Đúng! Bác sĩ nói: "come back again in a week\'s time if it doesn\'t improve."' }
    ],

    convSkills5a: [
      { id: 'sb7c_5a_1', prompt: '1. "Phew. That\'s good to hear." & "What a relief!" — Leo is ...', options: ['happy / relieved with what the doctor says', 'worried about what the doctor says'], answer: 'happy / relieved with what the doctor says', explanation: '"Phew!" và "What a relief!" diễn tả sự thở phào nhẹ nhõm khi nghe bác sĩ bảo không có gì đáng lo.' },
      { id: 'sb7c_5a_2', prompt: '2. "Oh dear. Really?" — Leo is ...', options: ['happy / relieved with what the doctor says', 'worried about what the doctor says'], answer: 'worried about what the doctor says', explanation: '"Oh dear. Really?" thể hiện sự ngạc nhiên, lo lắng khi bác sĩ nói nằm giường không giúp ích.' }
    ],

    useful6a: [
      { id: 'sb7c_6a_1', prompt: "1. So, what's the problem?", options: ['g. Well, my back hurts.', 'a. About three or four days ago.', 'b. Here. This area.', 'e. Sure.'], answer: 'g. Well, my back hurts.', explanation: 'Hỏi vấn đề bệnh lý -> trả lời triệu chứng "Well, my back hurts."' },
      { id: 'sb7c_6a_2', prompt: '2. When did this problem start?', options: ['a. About three or four days ago.', 'b. Here. This area.', 'c. Yes, I\'ve taken some aspirin.', 'd. No, I don\'t think so.'], answer: 'a. About three or four days ago.', explanation: 'Hỏi thời điểm bắt đầu ("When") -> trả lời khoảng thời gian "About three or four days ago."' },
      { id: 'sb7c_6a_3', prompt: '3. Where does it hurt?', options: ['b. Here. This area.', 'a. About three or four days ago.', 'e. Sure.', 'g. Well, my back hurts.'], answer: 'b. Here. This area.', explanation: 'Hỏi vị trí đau ("Where") -> chỉ vị trí "Here. This area."' },
      { id: 'sb7c_6a_4', prompt: '4. Can I have a look?', options: ['e. Sure.', 'd. No, I don\'t think so.', 'f. Well, I usually go to the gym...', 'c. Yes, I\'ve taken some aspirin.'], answer: 'e. Sure.', explanation: 'Bác sĩ xin phép khám ("Can I have a look?") -> đồng ý "Sure."' },
      { id: 'sb7c_6a_5', prompt: '5. Do you do any exercise?', options: ["f. Well, I usually go to the gym, but I haven't been recently.", 'c. Yes, I\'ve taken some aspirin.', 'd. No, I don\'t think so.', 'b. Here. This area.'], answer: "f. Well, I usually go to the gym, but I haven't been recently.", explanation: 'Hỏi thói quen tập thể dục -> trả lời về việc đi gym.' },
      { id: 'sb7c_6a_6', prompt: '6. Are you taking anything for the pain?', options: ["c. Yes, I've taken some aspirin.", 'd. No, I don\'t think so.', 'e. Sure.', 'a. About three or four days ago.'], answer: "c. Yes, I've taken some aspirin.", explanation: 'Hỏi thuốc giảm đau đang dùng -> trả lời đã uống aspirin.' },
      { id: 'sb7c_6a_7', prompt: '7. Do you have any allergies?', options: ["d. No, I don't think so.", 'c. Yes, I\'ve taken some aspirin.', 'g. Well, my back hurts.', 'e. Sure.'], answer: "d. No, I don't think so.", explanation: 'Hỏi dị ứng -> trả lời "No, I don\'t think so."' }
    ],

    useful6b: [
      { id: 'sb7c_6b_1', prompt: '1. (Nghe Audio 07.15 câu 1: "Are you taking anything for the pain?") Chọn câu trả lời đúng:', options: ["a. Yes, I've taken some tablets.", 'b. My leg hurts.'], answer: "a. Yes, I've taken some tablets.", explanation: 'Bác sĩ hỏi có đang uống thuốc giảm đau không -> chọn a ("Yes, I\'ve taken some tablets").' },
      { id: 'sb7c_6b_2', prompt: '2. (Nghe Audio 07.15 câu 2: "Can I have a look?") Chọn câu trả lời đúng:', options: ['a. No, not often.', 'b. Yes, of course.'], answer: 'b. Yes, of course.', explanation: 'Bác sĩ xin phép kiểm tra -> đồng ý lịch sự "Yes, of course."' },
      { id: 'sb7c_6b_3', prompt: '3. (Nghe Audio 07.15 câu 3: "Do you do any exercise?") Chọn câu trả lời đúng:', options: ['a. I go running.', 'b. I work in an office.'], answer: 'a. I go running.', explanation: 'Hỏi về tập thể dục -> trả lời môn thể thao "I go running."' },
      { id: 'sb7c_6b_4', prompt: '4. (Nghe Audio 07.15 câu 4: "Do you have any allergies?") Chọn câu trả lời đúng:', options: ['a. Not much.', "b. I can't eat fish."], answer: "b. I can't eat fish.", explanation: 'Hỏi về dị ứng -> trả lời thực phẩm gây dị ứng "I can\'t eat fish."' },
      { id: 'sb7c_6b_5', prompt: '5. (Nghe Audio 07.15 câu 5: "So, what\'s the problem?") Chọn câu trả lời đúng:', options: ['a. I feel tired all the time.', 'b. No, nothing.'], answer: 'a. I feel tired all the time.', explanation: 'Hỏi triệu chứng bệnh -> trả lời "I feel tired all the time."' },
      { id: 'sb7c_6b_6', prompt: '6. (Nghe Audio 07.15 câu 6: "When did this problem start?") Chọn câu trả lời đúng:', options: ['a. All day.', 'b. About a week ago.'], answer: 'b. About a week ago.', explanation: 'Hỏi mốc thời gian bắt đầu ("When") -> chọn "About a week ago."' }
    ],

    pron7ab: [
      { id: 'sb7c_7_1', prompt: "1. So, what's the problem? (Audio 07.16)", options: ['Down ↘', 'Up ↗'], answer: 'Down ↘', explanation: 'Câu hỏi mở (Wh-question) mà bác sĩ chưa biết câu trả lời -> xuống giọng ↘ ở cuối câu.' },
      { id: 'sb7c_7_2', prompt: '2. When did this problem start? (Audio 07.16)', options: ['Down ↘', 'Up ↗'], answer: 'Down ↘', explanation: 'Câu hỏi Wh- lấy thông tin thời điểm -> xuống giọng ↘.' },
      { id: 'sb7c_7_3', prompt: '3. Where does it hurt? (Audio 07.16)', options: ['Down ↘', 'Up ↗'], answer: 'Down ↘', explanation: 'Câu hỏi Wh- lấy thông tin vị trí đau -> xuống giọng ↘.' },
      { id: 'sb7c_7_4', prompt: '4. Can I have a look? (Audio 07.16)', options: ['Down ↘', 'Up ↗'], answer: 'Up ↗', explanation: 'Câu hỏi Yes/No xin phép khám (bác sĩ đã biết bệnh nhân chắc chắn đồng ý) -> lên giọng ↗ ở cuối câu.' },
      { id: 'sb7c_7_rule', prompt: '5. Quy tắc 7b: Khi người nói CHƯA biết câu trả lời giọng thường đi ___; khi đã biết câu trả lời giọng đi ___.', options: ['down (↘) / up (↗)', 'up (↗) / down (↘)'], answer: 'down (↘) / up (↗)', explanation: 'Chuẩn Empower B1 7C: Unknown answer (Wh-) -> voice goes DOWN; Known/permission Yes-No -> voice goes UP.' }
    ]
  },

  unit7D: {
    image: '/extracted_images/unit7_p74_running.jpg',
    listening1c: [
      { id: 'sb7d_1c_1', prompt: '1. Jeff: What was his problem and what did he change? (Audio 07.17)', options: ['He spent too much on restaurants/gadgets -> started eating at home & saved almost £5,000.', 'He hated exercise -> joined a dance class.', 'He lost touch with old friends -> called them again.'], answer: 'He spent too much on restaurants/gadgets -> started eating at home & saved almost £5,000.', explanation: 'Transcript 07.17: Jeff từng ăn ngoài 4 lần/tuần và mua đồ mới; sau khi đổi sang ăn ở nhà và suy nghĩ trước khi mua, anh tiết kiệm gần £5,000.' },
      { id: 'sb7d_1c_2', prompt: '2. Silvia: What was her problem and what did she change? (Audio 07.17)', options: ['She was very unfit and hated normal sports -> joined a dance class, got fitter & lost weight.', 'She spent too much money on clothes -> saved £5,000.', 'She stopped drinking coffee -> headaches disappeared.'], answer: 'She was very unfit and hated normal sports -> joined a dance class, got fitter & lost weight.', explanation: 'Silvia leo đồi không thở nổi và ghét chạy/đạp xe/bơi, nhưng khi theo bạn đi lớp nhảy cô rất thích, khỏe lên và leo đồi dễ dàng.' },
      { id: 'sb7d_1c_3', prompt: '3. Lucas: What was his problem and what did he change? (Audio 07.17)', options: ['He had very few friends because he was lazy about keeping in touch -> contacted old friends and met up again.', 'He smoked cigarettes -> started running marathons.', 'He could not swim -> took swimming lessons.'], answer: 'He had very few friends because he was lazy about keeping in touch -> contacted old friends and met up again.', explanation: 'Lucas nhận ra còn ít bạn do bạn cũ kết hôn/đi nước ngoài và bản thân lười liên lạc; anh chủ động nhắn lại và hẹn gặp thường xuyên.' }
    ],

    samBlogBrief: {
      title: 'Living to Change — Sam’s Achievement Blog (p. 74–75)',
      points: [
        'Bối cảnh (3 năm trước): Sam từng hút thuốc, không tập thể dục, thể lực kém và không hài lòng với bản thân.',
        'Bước 1 (To begin with): Bỏ hút thuốc (không quá khó), nhưng lại ăn quá nhiều đồ ăn nhanh và vẫn chưa tập thể dục nên leo cầu thang hay chạy bắt xe buýt vẫn mệt.',
        'Bước 2 (After that / At first): Quyết định chạy bộ vì hồi cấp 2 từng thích chạy. Ban đầu chỉ chạy nổi 30 giây rồi phải đi bộ, nên tập đi bộ dài dần mỗi ngày.',
        'Bước 3 (After a while / Then): Bắt đầu thấy khỏe hơn và kết hợp chạy–đi bộ. Rồi một hôm bị ngã đau chân phải nghỉ 2 tuần — và bất ngờ nhận ra mình rất nhớ cảm giác chạy bộ!',
        'Kết quả (Soon / In the end): Quay lại chạy dễ hơn nhiều, cuối cùng chạy liền 10 km nhẹ nhàng, dự định chạy marathon năm sau và dùng tiền tiết kiệm từ thuốc lá/đồ ăn nhanh để đi chơi, mua sắm.'
      ]
    },

    reading2b: [
      { id: 'sb7d_2b_1', prompt: '1. Sam felt much fitter just after he gave up smoking.', options: ['True (T)', 'False (F)'], answer: 'False (F)', explanation: 'Sai! Dù thở dễ hơn một chút, Sam ăn nhiều đồ ăn nhanh và vẫn thấy khó leo cầu thang hay chạy bắt xe buýt.' },
      { id: 'sb7d_2b_2', prompt: '2. He started exercising before he stopped smoking.', options: ['True (T)', 'False (F)'], answer: 'False (F)', explanation: 'Sai! "To begin with" anh bỏ hút thuốc trước, sau đó ("After that") mới bắt đầu tập thể dục.' },
      { id: 'sb7d_2b_3', prompt: '3. He chose running because he liked it when he was younger.', options: ['True (T)', 'False (F)'], answer: 'True (T)', explanation: 'Đúng! Anh kể hồi trung học từng thích chạy bộ nên nghĩ đó là cách dễ dàng để lấy lại vóc dáng.' },
      { id: 'sb7d_2b_4', prompt: '4. He found it difficult to run when he started.', options: ['True (T)', 'False (F)'], answer: 'True (T)', explanation: 'Đúng! Lúc đầu ("At first") anh chỉ chạy nổi khoảng 30 giây là phải chuyển sang đi bộ.' },
      { id: 'sb7d_2b_5', prompt: '5. When he hurt his foot, he was happy to have a break from running.', options: ['True (T)', 'False (F)'], answer: 'False (F)', explanation: 'Sai! Anh ngạc nhiên nhận ra mình rất nhớ việc chạy bộ ("surprised how much I missed it").' },
      { id: 'sb7d_2b_6', prompt: '6. He now thinks he might enter a race.', options: ['True (T)', 'False (F)'], answer: 'True (T)', explanation: 'Đúng! Anh đang lên kế hoạch tham gia một cuộc thi chạy marathon vào năm tới.' }
    ],

    writing3ab: [
      { id: 'sb7d_3a_1', prompt: '1. Linkers to talk about the FIRST thing that happened:', options: ['to begin with / at first', 'after that / soon', 'in the end'], answer: 'to begin with / at first', explanation: '"To begin with" và "At first" dùng để mở đầu sự việc đầu tiên trong chuỗi thời gian.' },
      { id: 'sb7d_3a_2', prompt: '2. Which linker means "after a SHORT time" (3b)?', options: ['soon', 'after a while', 'in the end'], answer: 'soon', explanation: '"Soon" diễn tả điều gì xảy ra chỉ sau một khoảng thời gian ngắn.' },
      { id: 'sb7d_3a_3', prompt: '3. Which linker means "after a LONGER time period" (3b)?', options: ['after a while', 'soon', 'at first'], answer: 'after a while', explanation: '"After a while" diễn tả sau một quãng thời gian dài hơn.' },
      { id: 'sb7d_3a_4', prompt: '4. Linker for the FINAL action, event or result:', options: ['in the end', 'to begin with', 'then'], answer: 'in the end', explanation: '"In the end" chốt lại kết quả cuối cùng của cả quá trình.' }
    ],

    writing3c: [
      { id: 'sb7d_3c_1', prompt: '1. ______, I got headaches and really missed it. (first thing)', options: ['To begin with / At first', 'Soon', 'After a while', 'In the end'], answer: 'To begin with / At first', explanation: 'Gợi ý: "This is the first thing that happened" -> dùng To begin with / At first.' },
      { id: 'sb7d_3c_2', prompt: '2. ______, I started drinking just one cup a day. (what happened next)', options: ['After that / Then', 'In the end', 'To begin with', 'At first'], answer: 'After that / Then', explanation: 'Gợi ý: "what happened next" -> dùng After that hoặc Then.' },
      { id: 'sb7d_3c_3', prompt: '3. ______, the headaches stopped. (after a short time)', options: ['Soon', 'After a while', 'In the end', 'At first'], answer: 'Soon', explanation: 'Gợi ý: "a short time later" -> dùng Soon.' },
      { id: 'sb7d_3c_4', prompt: '4. ______, I started drinking green tea during the day. (after a longer period)', options: ['After a while', 'Soon', 'At first', 'In the end'], answer: 'After a while', explanation: 'Gợi ý: "a longer period of time" -> dùng After a while.' },
      { id: 'sb7d_3c_5', prompt: '5. ______, I forgot to make coffee in the morning one day. (what happened next)', options: ['Then / After that', 'At first', 'In the end', 'To begin with'], answer: 'Then / After that', explanation: 'Gợi ý: "what happened next" -> dùng Then hoặc After that.' },
      { id: 'sb7d_3c_6', prompt: "6. ______, I realised I didn't need coffee at all. (last thing)", options: ['In the end', 'Soon', 'At first', 'After a while'], answer: 'In the end', explanation: 'Gợi ý: "the last thing that happened" -> dùng In the end.' }
    ],

    writing3dSwim: [
      { id: 'sb7d_3d_1', prompt: '1. ______, I hated getting into the water at the swimming pool.', options: ['At first', 'After that', 'Then', 'Soon', 'After a while', 'In the end'], answer: 'At first', explanation: 'Diễn tả cảm giác sợ nước lúc mới bắt đầu học bơi -> "At first" (hoặc "To begin with").' },
      { id: 'sb7d_3d_2', prompt: '2. (My teacher told me to take a shower first.) ______, I found it easier to get into the water.', options: ['After that', 'At first', 'In the end', 'To begin with'], answer: 'After that', explanation: 'Sự việc nối tiếp ngay sau lời khuyên tắm trước khi xuống hồ -> "After that".' },
      { id: 'sb7d_3d_3', prompt: '3. ______, I started with very easy exercises, like putting my head underwater.', options: ['To begin with', 'In the end', 'Soon', 'After a while'], answer: 'To begin with', explanation: 'Mở đầu giai đoạn các bài tập dưới nước dễ nhất -> "To begin with" (hoặc "Then").' },
      { id: 'sb7d_3d_4', prompt: '4. (My teacher made it fun and we laughed a lot.) ______, I found it easy to put my head underwater.', options: ['Soon', 'At first', 'In the end', 'To begin with'], answer: 'Soon', explanation: 'Chỉ sau thời gian ngắn tập vui vẻ đã thấy dễ -> "Soon".' },
      { id: 'sb7d_3d_5', prompt: '5. (Learning to breathe underwater took a long time.) ______, it got easier and I made good progress.', options: ['After a while', 'Soon', 'At first', 'To begin with'], answer: 'After a while', explanation: 'Câu trước nói "took a long time" (mất thời gian dài) -> dùng "After a while".' },
      { id: 'sb7d_3d_6', prompt: '6. ______, I learned how to swim.', options: ['In the end', 'At first', 'Soon', 'Then'], answer: 'In the end', explanation: 'Chốt kết quả cuối cùng của hành trình tập bơi -> "In the end".' }
    ]
  },

  reviewP76: {
    grammar1a: [
      { id: 'sb7r_1a_1', prompt: '1. Room price: Grand Hotel €130, Hotel Central €200, Hotel Europe €260 -> Hotel Central is ______ the Grand Hotel, but Hotel Europe is ______. (expensive)', options: ['more expensive than / the most expensive', 'expensiver than / the expensivest', 'less expensive than / the least expensive'], answer: 'more expensive than / the most expensive', explanation: '€200 > €130 và €260 cao nhất; "expensive" là tính từ dài -> more expensive than / the most expensive.' },
      { id: 'sb7r_1a_2', prompt: '2. Speakers: Soundgood ***, MusicPro ****, iListen ***** -> MusicPro is ______ Soundgood, but iListen is ______. (good)', options: ['better than / the best', 'gooder than / the goodest', 'more good than / the most good'], answer: 'better than / the best', explanation: '"good" là tính từ bất quy tắc -> better than (4 sao > 3 sao) và the best (5 sao cao nhất).' },
      { id: 'sb7r_1a_3', prompt: '3. Fans: NY Yankees 24M, Chicago Cubs 18M, Pittsburgh Pirates 4M -> Chicago Cubs are ______ NY Yankees, but Pittsburgh Pirates are ______. (popular)', options: ['less popular than / the least popular', 'more popular than / the most popular', 'popularer than / the popularest'], answer: 'less popular than / the least popular', explanation: '18M < 24M và 4M ít nhất -> dùng so sánh kém hơn "less popular than" và kém nhất "the least popular".' }
    ],

    grammar1b: [
      { id: 'sb7r_1b_1', prompt: "1. Thirty years ago, we ______ any big supermarkets in my town. (not have)", options: ["didn't use to have", 'used to have', "didn't used to have"], answer: "didn't use to have", explanation: 'Có "any" -> câu phủ định quá khứ: didn\'t use to have.' },
      { id: 'sb7r_1b_2', prompt: '2. There were some small shops, and I ______ everything there. (buy)', options: ['used to buy', "didn't use to buy", 'use to buy'], answer: 'used to buy', explanation: 'Thói quen mua sắm ở cửa hàng nhỏ ngày xưa -> used to buy.' },
      { id: 'sb7r_1b_3', prompt: '3. I liked it because I always ______ people I knew. (see)', options: ['used to see', "didn't use to see", 'use to see'], answer: 'used to see', explanation: 'Thói quen thường gặp người quen -> used to see.' },
      { id: 'sb7r_1b_4', prompt: "4. But it wasn't perfect – there ______ a lot of different products. (not be)", options: ["didn't use to be", 'used to be', "wasn't used to be"], answer: "didn't use to be", explanation: 'Vế "wasn\'t perfect" cho biết không có nhiều mặt hàng -> phủ định "didn\'t use to be".' },
      { id: 'sb7r_1b_5', prompt: '5. And the shops ______ on Sunday or late in the evening... (not open)', options: ["didn't use to open", 'used to open', "didn't used to open"], answer: "didn't use to open", explanation: 'Cửa hàng ngày xưa không mở cửa Chủ nhật -> phủ định "didn\'t use to open".' },
      { id: 'sb7r_1b_6', prompt: '6. ...so I ______ my week carefully. (plan)', options: ['used to plan', "didn't use to plan", 'use to plan'], answer: 'used to plan', explanation: 'Do cửa hàng đóng sớm nên tôi từng phải lên kế hoạch tuần cẩn thận -> used to plan.' }
    ],

    vocab2a: [
      { id: 'sb7r_2a_1', prompt: "1. I'm going to get ______ with an old friend this week.", options: ['in touch', 'on well', 'paid', 'a place', 'to know'], answer: 'in touch', explanation: 'Cụm "get in touch with sb" = liên lạc lại với ai.' },
      { id: 'sb7r_2a_2', prompt: '2. I get ______ much more now than in my old job.', options: ['paid', 'in touch', 'on well', 'a place', 'to know'], answer: 'paid', explanation: '"get paid" = được trả lương.' },
      { id: 'sb7r_2a_3', prompt: "3. I'd like to get ______ at a university in a different city.", options: ['a place', 'paid', 'on well', 'in touch', 'to know'], answer: 'a place', explanation: '"get a place at a university" = đỗ / giành được suất vào đại học.' },
      { id: 'sb7r_2a_4', prompt: "4. When I was younger, I wasn't very close to my parents, but now we get ______.", options: ['on well', 'in touch', 'paid', 'to know', 'a place'], answer: 'on well', explanation: '"get on well" = hòa hợp, thân thiết với nhau.' },
      { id: 'sb7r_2a_5', prompt: '5. I got ______ most of my close friends when I was in school.', options: ['to know', 'in touch', 'on well', 'paid', 'a place'], answer: 'to know', explanation: '"get to know sb" = làm quen và hiểu rõ ai.' }
    ],

    vocab2b: [
      { id: 'sb7r_2b_1', prompt: '1. I go running twice a week to keep ...', options: ['c. fit.', 'a. overweight.', 'b. on a diet.', 'd. weight.', 'e. allergic to them.'], answer: 'c. fit.', explanation: '"keep fit" = giữ cơ thể khỏe mạnh, cân đối.' },
      { id: 'sb7r_2b_2', prompt: "2. I'm healthy now, but I used to be ...", options: ['a. overweight.', 'c. fit.', 'b. on a diet.', 'd. weight.', 'e. allergic to them.'], answer: 'a. overweight.', explanation: 'Đối lập với "healthy now" -> trước đây từng thừa cân ("used to be overweight").' },
      { id: 'sb7r_2b_3', prompt: '3. I prefer to exercise than go ...', options: ['b. on a diet.', 'a. overweight.', 'c. fit.', 'd. weight.', 'e. allergic to them.'], answer: 'b. on a diet.', explanation: '"go on a diet" = ăn kiêng.' },
      { id: 'sb7r_2b_4', prompt: "4. I don't like cats because I'm ...", options: ['e. allergic to them.', 'a. overweight.', 'b. on a diet.', 'c. fit.', 'd. weight.'], answer: 'e. allergic to them.', explanation: '"be allergic to cats/them" = bị dị ứng với mèo.' },
      { id: 'sb7r_2b_5', prompt: '5. When I study a lot, I often put on ...', options: ['d. weight.', 'a. overweight.', 'b. on a diet.', 'c. fit.', 'e. allergic to them.'], answer: 'd. weight.', explanation: '"put on weight" = tăng cân.' }
    ],

    wordpower3a: [
      { id: 'sb7r_3a_1', prompt: '1. I just want to CHANGE into something more comfortable.', options: ['Verb (V) — put different clothes on', 'Noun (N) — coins'], answer: 'Verb (V) — put different clothes on', explanation: 'Sau "want to" là động từ nguyên mẫu "change into" (thay quần áo).' },
      { id: 'sb7r_3a_2', prompt: '2. I have to CHANGE trains twice and take a bus.', options: ['Verb (V) — get off one train and get on another', 'Noun (N) — for a new experience'], answer: 'Verb (V) — get off one train and get on another', explanation: 'Sau "have to" là động từ "change trains" (chuyển tàu).' },
      { id: 'sb7r_3a_3', prompt: "3. You've given me the wrong CHANGE – I gave you $10, not $5.", options: ['Noun (N) — money a shop assistant returns', 'Verb (V) — exchange currency'], answer: 'Noun (N) — money a shop assistant returns', explanation: 'Sau "the wrong" là danh từ "change" (tiền thối lại).' },
      { id: 'sb7r_3a_4', prompt: "4. I've CHANGED my mind – I'm going to stay in tonight.", options: ['Verb (V) — make a different decision', 'Noun (N) — coins'], answer: 'Verb (V) — make a different decision', explanation: 'Thì hiện tại hoàn thành "have changed" -> động từ (đổi ý).' },
      { id: 'sb7r_3a_5', prompt: '5. I always keep some CHANGE in the car to pay for parking.', options: ['Noun (N) — coins / small money', 'Verb (V) — put different clothes on'], answer: 'Noun (N) — coins / small money', explanation: 'Sau lượng từ "some" là danh từ không đếm được "change" (tiền xu/tiền lẻ).' },
      { id: 'sb7r_3a_6', prompt: "6. We usually go shopping on Saturdays, but we're playing football for a CHANGE.", options: ['Noun (N) — because you want a new experience', 'Verb (V) — make a different decision'], answer: 'Noun (N) — because you want a new experience', explanation: 'Sau "for a" là danh từ trong thành ngữ "for a change" (để đổi gió).' },
      { id: 'sb7r_3a_7', prompt: '7. Before my trip to Mexico, I CHANGED some euros into pesos.', options: ['Verb (V) — exchange money for different notes/coins', 'Noun (N) — money returned in a shop'], answer: 'Verb (V) — exchange money for different notes/coins', explanation: 'Chia quá khứ đơn "changed ... into" -> động từ (đổi tiền ngoại tệ).' }
    ],

    wordpower3c: [
      { id: 'sb7r_3c_1', prompt: '1. I always ______ in my pocket.', options: ['keep some change', 'change trains', 'change my mind', 'for a change'], answer: 'keep some change', explanation: 'Giữ ít tiền lẻ trong túi -> "keep some change".' },
      { id: 'sb7r_3c_2', prompt: '2. I usually ______ comfortable clothes when I get home in the evening.', options: ['change into', 'change some money', 'keep some change', 'the right change'], answer: 'change into', explanation: 'Thay sang quần áo thoải mái -> "change into".' },
      { id: 'sb7r_3c_3', prompt: '3. I have to ______ on my way home.', options: ['change trains', 'change into', 'change my mind', 'the right change'], answer: 'change trains', explanation: 'Đổi tàu trên đường về nhà -> "change trains".' },
      { id: 'sb7r_3c_4', prompt: "4. I usually go to the mountains, but this year I'm going on a beach holiday ______.", options: ['for a change', 'the right change', 'keep some change', 'change my mind'], answer: 'for a change', explanation: 'Thay đổi thói quen du lịch để đổi gió -> "for a change".' },
      { id: 'sb7r_3c_5', prompt: "5. I think it's better to ______ before you go abroad.", options: ['change some money', 'change into', 'change trains', 'for a change'], answer: 'change some money', explanation: 'Đổi ngoại tệ trước khi đi nước ngoài -> "change some money".' },
      { id: 'sb7r_3c_6', prompt: "6. I don't often ______ after I've made a decision.", options: ['change my mind', 'keep some change', 'change into', 'the right change'], answer: 'change my mind', explanation: 'Không hay đổi ý sau khi quyết định -> "change my mind".' },
      { id: 'sb7r_3c_7', prompt: '7. When I buy things, I always check that the shop assistant gives me ______.', options: ['the right change', 'keep some change', 'change some money', 'for a change'], answer: 'the right change', explanation: 'Kiểm tra nhân viên bán hàng thối đúng tiền -> "the right change".' }
    ]
  }
};
