// ===== SPELLING EXERCISES DATA =====
const spellingExercises = [
  {
    id: 1, rule: "Mẹo luật cho từ láy",
    words: [
      { text: "vẩn vơ", correct: "vẩn vơ" },
      { text: "đảm đang", correct: "đảm đang" },
      { text: "bãnh bao", correct: "bảnh bao" },
      { text: "nhõ nhen", correct: "nhỏ nhen" }
    ]
  },
  {
    id: 2, rule: "Mẹo luật cho từ láy",
    words: [
      { text: "ngớ ngẫn", correct: "ngớ ngẩn" },
      { text: "sáng sũa", correct: "sáng sủa" },
      { text: "gắt gỏng", correct: "gắt gỏng" },
      { text: "đắt đỏ", correct: "đắt đỏ" },
      { text: "vất vã", correct: "vất vả" },
      { text: "hối hã", correct: "hối hả" },
      { text: "hắt hũi", correct: "hắt hủi" },
      { text: "ngán ngẫm", correct: "ngán ngẩm" },
      { text: "vắng vẻ", correct: "vắng vẻ" },
      { text: "mát mẽ", correct: "mát mẻ" },
      { text: "phấp phõng", correct: "phấp phỏng" }
    ]
  },
  {
    id: 3, rule: "Mẹo luật cho từ láy",
    words: [
      { text: "lộng lẩy", correct: "lộng lẫy" },
      { text: "rộn rã", correct: "rộn rã" },
      { text: "vật vả", correct: "vật vã" },
      { text: "sạch sẽ", correct: "sạch sẽ" },
      { text: "gọn ghẽ", correct: "gọn ghẽ" },
      { text: "vội vả", correct: "vội vã" },
      { text: "tấp tễnh", correct: "tấp tểnh" },
      { text: "tập tễnh", correct: "tập tễnh" },
      { text: "hậu hỉnh", correct: "hậu hĩnh" }
    ]
  },
  {
    id: 4, rule: "Từ láy / Từ Hán Việt nhóm 1",
    words: [
      { text: "hãi hùng", correct: "hãi hùng" },
      { text: "ngở ngàng", correct: "ngỡ ngàng" },
      { text: "dễ dàng", correct: "dễ dàng" },
      { text: "dổ dành", correct: "dỗ dành" },
      { text: "trể nải", correct: "trễ nải" },
      { text: "mỉ lệ", correct: "mĩ lệ" },
      { text: "mỉ miều", correct: "mĩ miều" },
      { text: "sổ sàng", correct: "sỗ sàng" },
      { text: "lở làng", correct: "lỡ làng" },
      { text: "kĩ càng", correct: "kĩ càng" },
      { text: "vòi vỉnh", correct: "vòi vĩnh" }
    ]
  },
  {
    id: 5, rule: "Từ láy trường hợp ngoại lệ",
    words: [
      { text: "vỏn vẹn", correct: "vỏn vẹn" },
      { text: "ngoan ngoản", correct: "ngoan ngoãn" },
      { text: "khe khẻ", correct: "khe khẽ" },
      { text: "se sẻ", correct: "se sẽ" },
      { text: "bền bỉ", correct: "bền bỉ" }
    ]
  },
  {
    id: 6, rule: "Từ Hán Việt nhóm 1",
    words: [
      { text: "mẩu số", correct: "mẫu số" },
      { text: "mãn khóa", correct: "mãn khóa" },
      { text: "thỏa mản", correct: "thoả mãn" },
      { text: "miễn phí", correct: "miễn phí" }
    ]
  },
  {
    id: 7, rule: "Từ Hán Việt nhóm 1",
    words: [
      { text: "nảo nề", correct: "não nề" },
      { text: "nổ lực", correct: "nỗ lực" },
      { text: "truy nả", correct: "truy nã" },
      { text: "tầm nả", correct: "tầm nã" }
    ]
  },
  {
    id: 8, rule: "Từ Hán Việt nhóm 1",
    words: [
      { text: "nhản khoa", correct: "nhãn khoa" },
      { text: "nhãn quan", correct: "nhãn quan" },
      { text: "nham nhủng", correct: "tham nhũng" },
      { text: "tao nhả", correct: "tao nhã" },
      { text: "lịch lảm", correct: "lịch lãm" },
      { text: "thổ nhưởng", correct: "thổ nhưỡng" }
    ]
  },
  {
    id: 9, rule: "Từ Hán Việt nhóm 1",
    words: [
      { text: "vỉ đại", correct: "vĩ đại" },
      { text: "vảng lai", correct: "vãng lai" },
      { text: "viển vông", correct: "viển vông" },
      { text: "viển thị", correct: "viễn thị" },
      { text: "viễn xứ", correct: "viễn xứ" }
    ]
  },
  {
    id: 10, rule: "Từ Hán Việt nhóm 1",
    words: [
      { text: "lể độ", correct: "lễ độ" },
      { text: "lễ phép", correct: "lễ phép" },
      { text: "kết liểu", correct: "kết liễu" },
      { text: "thành lũy", correct: "thành lũy" }
    ]
  },
  {
    id: 11, rule: "Từ Hán Việt nhóm 1",
    words: [
      { text: "kiều diểm", correct: "kiều diễm" },
      { text: "hoang dả", correct: "hoang dã" },
      { text: "dả sử", correct: "dã sử" },
      { text: "dả man", correct: "dã man" }
    ]
  },
  {
    id: 12, rule: "Từ Hán Việt nhóm 1",
    words: [
      { text: "nghĩa hiệp", correct: "nghĩa hiệp" },
      { text: "nhân nghỉa", correct: "nhân nghĩa" },
      { text: "nghĩ ngơi", correct: "nghỉ ngơi" },
      { text: "nghỉ ngợi", correct: "nghĩ ngợi" },
      { text: "quân ngủ", correct: "quân ngũ" }
    ]
  },
  {
    id: 13, rule: "Từ Hán Việt nhóm 2 (ngoại lệ)",
    words: [
      { text: "kỉ năng", correct: "kĩ năng" },
      { text: "bải khóa", correct: "bãi khóa" },
      { text: "bỉ cực", correct: "bĩ cực" },
      { text: "phẩu thuật", correct: "phẫu thuật" },
      { text: "linh cửu", correct: "linh cữu" },
      { text: "tống tiển", correct: "tống tiễn" },
      { text: "thực tiển", correct: "thực tiễn" },
      { text: "hỏa tiễn", correct: "hỏa tiễn" }
    ]
  },
  {
    id: 14, rule: "Từ Hán Việt nhóm 2 (ngoại lệ)",
    words: [
      { text: "tiểu trừ", correct: "tiễu trừ" },
      { text: "ấu trĩ", correct: "ấu trĩ" },
      { text: "huyển tưởng", correct: "huyễn tưởng" },
      { text: "tích trử", correct: "tích trữ" },
      { text: "hổ trợ", correct: "hỗ trợ" },
      { text: "hổn hợp", correct: "hỗn hợp" },
      { text: "hỗn chiến", correct: "hỗn chiến" },
      { text: "hãm tài", correct: "hãm tài" }
    ]
  },
  {
    id: 15, rule: "Từ Hán Việt nhóm 2 (ngoại lệ)",
    words: [
      { text: "phóng đãng", correct: "phóng đãng" },
      { text: "cùng quẩn", correct: "cùng quẫn" },
      { text: "hửu dụng", correct: "hữu dụng" },
      { text: "hửu ích", correct: "hữu ích" },
      { text: "phái hửu", correct: "phái hữu" },
      { text: "trì hoản", correct: "trì hoãn" },
      { text: "công quỷ", correct: "công quỹ" },
      { text: "cưởng đoạt", correct: "cưỡng đoạt" },
      { text: "thi sỉ", correct: "thi sĩ" }
    ]
  }
];

// ===== PUNCTUATION EXERCISES DATA =====
const punctuationExercises = [
  {
    id: 1,
    original: "Bộ đội đánh đồn giặc chết như ngả rạ.",
    corrected: "Bộ đội đánh đồn, giặc chết như ngả rạ.",
    explanation: "Tách 2 vế câu ghép"
  },
  {
    id: 2,
    original: "Các đồng chí mải mê nghe Hảo nói quên cả giờ nghỉ.",
    corrected: "Các đồng chí mải mê nghe Hảo nói, quên cả giờ nghỉ.",
    explanation: "Tách các thành phần đồng chức"
  },
  {
    id: 3,
    original: "Quân ta giật sập cầu tiêu diệt được 20 quân địch.",
    corrected: "Quân ta giật sập cầu, tiêu diệt được 20 quân địch.",
    explanation: "Tách các thành phần đồng chức"
  },
  {
    id: 4,
    original: "Con gái rượu của bố đâu rồi?",
    corrected: "Con gái, rượu của bố đâu rồi?",
    explanation: "Tách thành phần phụ chú"
  },
  {
    id: 5,
    original: "Xin ghi thêm nếu còn chỗ linh hồn ông sẽ được lên thiên đàng.",
    corrected: "Xin ghi thêm, nếu còn chỗ: \u201clinh hồn ông sẽ được lên thiên đàng.\u201d",
    explanation: "Phần trích dẫn đặt trong dấu ngoặc kép và đặt trước dấu hai chấm"
  },
  {
    id: 6,
    original: "Cơ quan an ninh đang điều tra xem trước giải phóng ông làm gì ở đâu",
    corrected: "Cơ quan an ninh đang điều tra xem trước giải phóng ông làm gì, ở đâu.",
    explanation: "Tách các thành phần đồng chức"
  },
  {
    id: 7,
    original: "Tham sân si là ba liều độc dược làm hại con người.",
    corrected: "Tham, sân, si là ba liều độc dược làm hại con người.",
    explanation: "Tách các thành phần đồng chức"
  },
  {
    id: 8,
    original: "Tôi đã đọc nhiều loại báo Nhân dân Hà Nội mới Quân đội nhân dân nhiều loại tạp chí Văn học Sinh viên Văn nghệ quân đội…",
    corrected: "Tôi đã đọc nhiều loại báo: Nhân dân Hà Nội mới, Quân đội nhân dân; nhiều loại tạp chí: Văn học, Sinh viên, Văn nghệ quân đội…",
    explanation: "Liệt kê phải có dấu hai chấm"
  },
  {
    id: 9,
    original: "Mặc dù chúng tôi đã cố gắng đầu tư cơ sở vật chất trang thiết bị đầy đủ điều kiện mà Sở Giáo dục đề ra nhưng phụ huynh vẫn chưa thật sự đặt niềm tin mặn mà với những cơ sở mầm non tư thục.",
    corrected: "Mặc dù chúng tôi đã cố gắng đầu tư cơ sở vật chất, trang thiết bị, đầy đủ điều kiện mà Sở Giáo dục đề ra nhưng phụ huynh vẫn chưa thật sự đặt niềm tin, mặn mà với những cơ sở mầm non tư thục.",
    explanation: "Tách các thành phần đồng chức"
  },
  {
    id: 10,
    original: "Rèn luyện đạo đức trước tiếp thu kiến thức sau tiên học lễ hậu học văn là một truyền thống cần kế thừa và phát huy của giáo dục Việt Nam.",
    corrected: "Rèn luyện đạo đức trước, tiếp thu kiến thức sau (tiên học lễ, hậu học văn) là một truyền thống cần kế thừa và phát huy của giáo dục Việt Nam.",
    explanation: "Dấu phẩy tách vế đồng chức; dấu ngoặc đơn cho thành phần chú thích"
  },
  {
    id: 11,
    original: "Tôi thấy trong văn hóa Việt Nam có bốn vấn đề không thay đổi để công thức hóa nó cho tiện tôi gọi là văn hóa bốn F tương ứng với bốn từ trong tiếng Anh bắt đầu bằng F Fatherland (Tổ quốc) Family (Gia đình) Face (Diện mạo) Fate (Thân phận).",
    corrected: "Tôi thấy trong văn hóa Việt Nam có bốn vấn đề không thay đổi. Để công thức hóa nó cho tiện tôi gọi là văn hóa bốn F, tương ứng với bốn từ trong tiếng Anh bắt đầu bằng F: Fatherland (Tổ quốc), Family (Gia đình), Face (Diện mạo), Fate (Thân phận).",
    explanation: "Dấu chấm ngắt câu; dấu phẩy và dấu hai chấm cho liệt kê"
  },
  {
    id: 12,
    original: "Tây Bắc hòn ngọc của Tổ quốc vẫn đang chờ đợi chúng ta lên đường xây dựng kiến thiết",
    corrected: "Tây Bắc, hòn ngọc của Tổ quốc, vẫn đang chờ đợi chúng ta lên đường xây dựng kiến thiết.",
    explanation: "Dấu phẩy tách thành phần phụ chú (đồng vị ngữ)"
  },
  {
    id: 13,
    original: "Chính phủ Việt Nam cần đưa ra những kích thích ban đầu có ba lĩnh vực chủ chốt cần thực hiện động tác trên đó là vấn đề đào tạo đội ngũ cán bộ đảm bảo cơ sở hạ tầng và xây dựng khuôn khổ pháp lý.",
    corrected: "Chính phủ Việt Nam cần đưa ra những kích thích ban đầu. Có ba lĩnh vực chủ chốt cần thực hiện động tác trên, đó là: vấn đề đào tạo đội ngũ cán bộ, đảm bảo cơ sở hạ tầng và xây dựng khuôn khổ pháp lý.",
    explanation: "Dấu chấm ngắt câu; dấu phẩy và dấu hai chấm cho liệt kê"
  },
  {
    id: 14,
    original: "Thu hút đầu tư nhưng cần nhớ ba điều một là phải có chính sách đầu tư sao cho ít gây ảnh hưởng xấu cho nền văn hóa việc cả tin rằng đầu tư nước ngoài sẽ không làm văn hóa bên ngoài tràn vào là điều không tưởng tuy nhiên mục tiêu không phải là ngăn chặn quá trình này mà là khai thác mặt tốt và tìm cách hạn chế tác động xấu hai là phải xem xét mối quan hệ giữa xã hội và kinh tế các nhà kinh doanh vì những lý do hoàn toàn kinh tế thường không chú ý mấy đến tác động lớn hơn về mặt xã hội.",
    corrected: "Thu hút đầu tư nhưng cần nhớ ba điều: một là, phải có chính sách đầu tư sao cho ít gây ảnh hưởng xấu cho nền văn hóa. Việc cả tin rằng đầu tư nước ngoài sẽ không làm văn hóa bên ngoài tràn vào là điều không tưởng. Tuy nhiên, mục tiêu không phải là ngăn chặn quá trình này mà là khai thác mặt tốt và tìm cách hạn chế tác động xấu; hai là, phải xem xét mối quan hệ giữa xã hội và kinh tế. Các nhà kinh doanh vì những lý do hoàn toàn kinh tế thường không chú ý mấy đến tác động lớn hơn về mặt xã hội.",
    explanation: "Dấu hai chấm, dấu phẩy, dấu chấm phẩy phân tách ý"
  },
  {
    id: 15,
    original: "Mà nói vậy: \u201cTrái tim anh đó / Rất chân thật chia ba phần tươi đỏ: / Anh dành riêng cho Đảng phần nhiều, / Phần cho thơ, và phần để em yêu…\u201d",
    corrected: "Mà nói vậy: \u201cTrái tim anh đó / Rất chân thật chia ba phần tươi đỏ: / Anh dành riêng cho Đảng phần nhiều, / Phần cho thơ, và phần để em yêu…\u201d",
    explanation: "Cô cho sẵn rồi nhớ học",
    isStudy: true
  },
  {
    id: 16,
    original: "Nghe hồn Nguyễn Trãi phiêu diêu / Tiếng gươm khua tiếng thơ kêu xé lòng… Tố Hữu",
    corrected: "Nghe hồn Nguyễn Trãi phiêu diêu / Tiếng gươm khua, tiếng thơ kêu xé lòng… (Tố Hữu)",
    explanation: "Dấu phẩy tách thành phần đồng chức; tên tác giả đặt trong ngoặc đơn"
  },
  {
    id: 17,
    original: "Cơm áo vợ con gia đình…bó buộc y.",
    corrected: "Cơm áo, vợ con, gia đình…bó buộc y.",
    explanation: "Dấu phẩy tách thành phần đồng chức (liệt kê)"
  },
  {
    id: 18,
    original: "Hôm qua hôm nay và ngày mai mọi việc chắc vẫn thế.",
    corrected: "Hôm qua, hôm nay và ngày mai, mọi việc chắc vẫn thế.",
    explanation: "Dấu phẩy tách các thành phần đồng chức và trạng ngữ"
  },
  {
    id: 19,
    original: "Hồi còn trẻ học ở trường này ông là học sinh xuất sắc nhất.",
    corrected: "Hồi còn trẻ, học ở trường này, ông là học sinh xuất sắc nhất.",
    explanation: "Dấu phẩy tách trạng ngữ"
  },
  {
    id: 20,
    original: "Trong Đại hội VI Đảng đã đề ra chủ trương chuyển đổi từ cơ chế tập trung bao cấp sang nền kinh tế thị trường theo định hướng xã hội chủ nghĩa.",
    corrected: "Trong Đại hội VI, Đảng đã đề ra chủ trương chuyển đổi từ cơ chế tập trung bao cấp sang nền kinh tế thị trường theo định hướng xã hội chủ nghĩa.",
    explanation: "Dấu phẩy tách trạng ngữ"
  },
  {
    id: 21,
    original: "Việt Nam đã và đang đổi mới tình hình kinh tế chính trị xã hội trên con đường công nghiệp hóa hiện đại hóa đất nước.",
    corrected: "Việt Nam đã và đang đổi mới tình hình kinh tế, chính trị, xã hội trên con đường công nghiệp hóa, hiện đại hóa đất nước.",
    explanation: "Dấu phẩy tách các thành phần đồng chức"
  }
];

// ===== WORD USAGE EXERCISES DATA =====
const wordUsageExercises = [
  {
    id: 1,
    original: "Tôi sẵn sàng khuất phục khó khăn.",
    errorWord: "khuất phục",
    errorType: "Lỗi về âm thanh",
    correctedWord: "khắc phục",
    corrected: "Tôi sẵn sàng khắc phục khó khăn."
  },
  {
    id: 2,
    original: "Người thợ săn bị một chú hổ tấn công.",
    errorWord: "chú hổ",
    errorType: "Lỗi về nghĩa biểu thái",
    correctedWord: "con hổ",
    corrected: "Người thợ săn bị một con hổ tấn công."
  },
  {
    id: 3,
    original: "Tỉnh Long An hân hạnh được đón tiếp Bộ trưởng và bà vợ đến tham dự lễ cắt băng khánh thành cầu vượt mới.",
    errorWord: "bà vợ",
    errorType: "Lỗi về phong cách dùng từ",
    correctedWord: "phu nhân",
    corrected: "Tỉnh Long An hân hạnh được đón tiếp Bộ trưởng và phu nhân đến tham dự lễ cắt băng khánh thành cầu vượt mới."
  },
  {
    id: 4,
    original: "Chúng ta càng nhân nhượng, bọn thực dân càng tiến tới, với dã tâm xâm lược biên giới của chúng ta.",
    errorWord: "tiến tới",
    errorType: "Lỗi về nghĩa biểu thái",
    correctedWord: "lấn tới",
    corrected: "Chúng ta càng nhân nhượng, bọn thực dân càng lấn tới, với dã tâm xâm lược biên giới của chúng ta."
  },
  {
    id: 5,
    original: "Đây là giải pháp tối ưu nhất để giải quyết khó khăn của chúng ta hiện nay.",
    errorWord: "tối ưu nhất",
    errorType: "Lỗi về thừa từ, lặp từ",
    correctedWord: "tối ưu",
    corrected: "Đây là giải pháp tối ưu để giải quyết khó khăn của chúng ta hiện nay."
  },
  {
    id: 6,
    original: "Bây giờ tôi sẽ đề cập đến vấn đề chính: Ban giám đốc cần phải công bố công khai kế hoạch chi tiêu tháng vừa rồi.",
    errorWord: "công bố công khai",
    errorType: "Lỗi về thừa từ, lặp từ",
    correctedWord: "công bố",
    corrected: "Bây giờ tôi sẽ đề cập đến vấn đề chính: Ban giám đốc cần phải công bố kế hoạch chi tiêu tháng vừa rồi."
  },
  {
    id: 7,
    original: "Yếu điểm của mẫu xe mới là cốp xe quá nhỏ.",
    errorWord: "yếu điểm",
    errorType: "Lỗi về âm thanh",
    correctedWord: "điểm yếu",
    corrected: "Điểm yếu của mẫu xe mới là cốp xe quá nhỏ."
  },
  {
    id: 8,
    original: "Mốt duỗi tóc hiện nay hấp dẫn rất nhiều bạn gái trẻ.",
    errorWord: "hấp dẫn",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "thu hút",
    corrected: "Mốt duỗi tóc hiện nay thu hút rất nhiều bạn gái trẻ."
  },
  {
    id: 9,
    original: "Vì trình độ còn thiếu sót, họ không quản lý được công ty.",
    errorWord: "thiếu sót",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "yếu kém",
    corrected: "Vì trình độ còn yếu kém, họ không quản lý được công ty."
  },
  {
    id: 10,
    original: "Anh ta đã xâm phạm gia cư bất hợp pháp.",
    errorWord: "xâm phạm",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "xâm nhập",
    corrected: "Anh ta đã xâm nhập gia cư bất hợp pháp."
  },
  {
    id: 11,
    original: "Tiêu đề của buổi hội thảo là phương pháp bình ổn thị trường.",
    errorWord: "tiêu đề",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "chủ đề",
    corrected: "Chủ đề của buổi hội thảo là phương pháp bình ổn thị trường."
  },
  {
    id: 12,
    original: "Nhà văn phải xâm nhập thực tế để tích tụ vốn sống.",
    errorWord: "xâm nhập",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "thâm nhập",
    corrected: "Nhà văn phải thâm nhập thực tế để tích tụ vốn sống."
  },
  {
    id: 13,
    original: "Trong suốt quá trình trưởng thành và lớn lên, con người cần có một thần tượng lý tưởng để vươn tới.",
    errorWord: "trưởng thành và lớn lên",
    errorType: "Lỗi về thừa từ, lặp từ",
    correctedWord: "trưởng thành",
    corrected: "Trong suốt quá trình trưởng thành, con người cần có một thần tượng lý tưởng để vươn tới."
  },
  {
    id: 14,
    original: "Những thiệt hại do nạn ô nhiễm môi trường gây ra không thể kể bằng những số liệu hay con số cụ thể.",
    errorWord: "số liệu hay con số",
    errorType: "Lỗi về thừa từ, lặp từ",
    correctedWord: "số liệu",
    corrected: "Những thiệt hại do nạn ô nhiễm môi trường gây ra không thể kể bằng những số liệu cụ thể."
  },
  {
    id: 15,
    original: "Nhiều người dân vẫn có thói quen sử dụng phế thải không hợp lý, như tự tiện vứt rác ra đường, xuống ao hồ…",
    errorWord: "sử dụng",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "xử lí",
    corrected: "Nhiều người dân vẫn có thói quen xử lí phế thải không hợp lý, như tự tiện vứt rác ra đường, xuống ao hồ…"
  },
  {
    id: 16,
    original: "Chị Sứ là một người phụ nữ anh hùng quá xá cỡ. Dù đang nằm trong sự thâm độc của bọn giặc, nhưng chị không hề tiếc cái chết của mình, chỉ nghĩ đến đồng đội.",
    errorWord: "anh hùng quá xá cỡ",
    errorType: "Lỗi về phong cách dùng từ",
    correctedWord: "rất anh hùng",
    corrected: "Chị Sứ là một người phụ nữ rất anh hùng. Dù đang nằm trong sự thâm độc của bọn giặc, nhưng chị không hề tiếc cái chết của mình, chỉ nghĩ đến đồng đội."
  },
  {
    id: 17,
    original: "Họ nguyện chiến đấu đến cùng cho đến chết.",
    errorWord: "đến cùng cho đến chết",
    errorType: "Lỗi về thừa từ, lặp từ",
    correctedWord: "đến cùng",
    corrected: "Họ nguyện chiến đấu đến cùng."
  },
  {
    id: 18,
    original: "Tính đến tháng 8 năm 2007, chương trình Partner in Learning đã đào tạo cho khoảng 25 000 cán bộ giáo dục, giảng viên sư phạm và giáo viên khối phổ thông; tương đương với khoảng 1 triệu học sinh Việt Nam được hưởng thụ từ chương trình.",
    errorWord: "tương đương với khoảng",
    errorType: "Lỗi về thừa từ, lặp từ",
    correctedWord: "tương đương",
    corrected: "Tính đến tháng 8 năm 2007, chương trình Partner in Learning đã đào tạo cho khoảng 25 000 cán bộ giáo dục, giảng viên sư phạm và giáo viên khối phổ thông; tương đương 1 triệu học sinh Việt Nam được hưởng thụ từ chương trình."
  },
  {
    id: 19,
    original: "Ngay từ khi bước vào năm học lớp 12, tôi đã nhất trí đi vào con đường sư phạm.",
    errorWord: "nhất trí",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "nhất quyết",
    corrected: "Ngay từ khi bước vào năm học lớp 12, tôi đã nhất quyết đi vào con đường sư phạm."
  },
  {
    id: 20,
    original: "Tôi muốn vượt qua chính mình để không thua thiệt ai.",
    errorWord: "thua thiệt",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "thua kém",
    corrected: "Tôi muốn vượt qua chính mình để không thua kém ai."
  },
  {
    id: 21,
    original: "Trong các câu chuyện ấy người nguyên thủy đã được nhân cách hóa rất sinh động.",
    errorWord: "nhân cách hóa",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "miêu tả",
    corrected: "Trong các câu chuyện ấy người nguyên thủy đã được miêu tả rất sinh động."
  },
  {
    id: 22,
    original: "Phụ nữ Việt Nam đã làm nên những chiến công oanh liệt được bạn bè ngợi ca và kẻ thù khuất phục.",
    errorWord: "khuất phục",
    errorType: "Lỗi về nghĩa biểu thái",
    correctedWord: "khiếp sợ",
    corrected: "Phụ nữ Việt Nam đã làm nên những chiến công oanh liệt được bạn bè ngợi ca và kẻ thù khiếp sợ."
  },
  {
    id: 23,
    original: "Hà Tây hiện có 2388 di tích. Xấp xỉ gần một nghìn dân có một di tích. Đây là những địa điểm tốt thuận lợi để tổ chức các diễn xướng dân gian.",
    errorWord: "xấp xỉ gần",
    errorType: "Lỗi về thừa từ, lặp từ",
    correctedWord: "xấp xỉ",
    corrected: "Hà Tây hiện có 2388 di tích. Xấp xỉ một nghìn dân có một di tích. Đây là những địa điểm tốt thuận lợi để tổ chức các diễn xướng dân gian."
  },
  {
    id: 24,
    original: "Hoạt động y tế cơ sở là hoạt động thầm kín.",
    errorWord: "thầm kín",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "thầm lặng",
    corrected: "Hoạt động y tế cơ sở là hoạt động thầm lặng."
  },
  {
    id: 25,
    original: "Nó có thái độ bàng quang trước thời cuộc.",
    errorWord: "bàng quang",
    errorType: "Lỗi về âm thanh",
    correctedWord: "bàng quan",
    corrected: "Nó có thái độ bàng quan trước thời cuộc."
  },
  {
    id: 26,
    original: "Hiện nay, hầu hết các trường mầm non đều kết hợp giữa hai việc: chăm sóc và học tập cho trẻ.",
    errorWord: "học tập",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "dạy dỗ",
    corrected: "Hiện nay, hầu hết các trường mầm non đều kết hợp giữa hai việc: chăm sóc và dạy dỗ cho trẻ."
  },
  {
    id: 27,
    original: "Yếu điểm của anh ấy là thiếu quyết đoán trong công việc.",
    errorWord: "yếu điểm",
    errorType: "Lỗi về âm thanh",
    correctedWord: "điểm yếu",
    corrected: "Điểm yếu của anh ấy là thiếu quyết đoán trong công việc."
  },
  {
    id: 28,
    original: "Công ty chúng tôi xin phiền các anh ở sở giúp giải quyết cho ngay vấn đề này. Được như thế chúng tôi rất lấy làm cám ơn.",
    errorWord: "cám ơn",
    errorType: "Lỗi về phong cách dùng từ",
    correctedWord: "cảm ơn",
    corrected: "Công ty chúng tôi xin phiền các anh ở sở giúp giải quyết cho ngay vấn đề này. Được như thế chúng tôi rất cảm ơn."
  },
  {
    id: 29,
    original: "Hạnh phúc là đấu tranh, lời nói của Marx thật vĩ đại. Mỗi thanh niên chúng ta phải chiêm ngưỡng và thực hiện.",
    errorWord: "chiêm ngưỡng",
    errorType: "Lỗi về nghĩa biểu niệm",
    correctedWord: "chiêm nghiệm",
    corrected: "Hạnh phúc là đấu tranh, lời nói của Marx thật vĩ đại. Mỗi thanh niên chúng ta phải chiêm nghiệm và thực hiện."
  }
];
