// ===== RULE DESCRIPTIONS (from MẸO LUẬT CHÍNH TẢ.pdf) =====
const ruleDescriptions = {
  "Mẹo luật cho từ láy": {
    title: "Mẹo luật cho từ láy",
    mnemonic: '"Chị Huyền mang nặng ngã đau — Hỏi không sức thuộc lấy dấu mà lành"',
    detail: "Trong từ láy, thanh điệu đi theo cặp:\n• Huyền + Ngã (nhóm \"nặng\")\n• Nặng + Ngã (nhóm \"nặng\")\n• Ngang + Hỏi (nhóm \"nhẹ\")\n• Sắc + Hỏi (nhóm \"nhẹ\")\n\nVí dụ: bỏng bẻo (sắc-hỏi), dễ dãi (nặng-ngã), lững lờ (ngã-huyền)."
  },
  "Từ láy trường hợp ngoại lệ": {
    title: "Từ láy — Ngoại lệ",
    mnemonic: "Một số từ láy KHÔNG tuân theo mẹo luật thông thường",
    detail: "Các trường hợp ngoại lệ phổ biến: khe khẽ, se sẽ, ngoan ngoãn, bền bỉ, vỏn vẹn, trống trải, lam lũ, trơ trẽn, ve vãn.\n\nNhững từ này cần học thuộc vì chúng không theo quy tắc cặp thanh điệu."
  },
  "Từ láy / Từ Hán Việt nhóm 1": {
    title: "Từ láy + Từ Hán Việt nhóm 1",
    mnemonic: 'Áp dụng cả mẹo từ láy và mẹo "Mình Nên Nhớ Viết Là Dấu Ngã"',
    detail: "Bài này kết hợp:\n• Từ láy: theo mẹo cặp thanh điệu\n• Từ Hán Việt nhóm 1: từ HV bắt đầu bằng M, N, NH, V, L, D, NG thường dùng dấu NGÃ"
  },
  "Từ Hán Việt nhóm 1": {
    title: "Từ Hán Việt nhóm 1 — Dấu NGÃ",
    mnemonic: '"Mình Nên Nhớ Viết Là Dấu Ngã" (M-N-NH-V-L-D-NG)',
    detail: "Các từ Hán Việt có âm đầu thuộc nhóm M, N, NH, V, L, D, NG thường viết dấu NGÃ.\n\n• Mình → M: mẫu, mãn, miễn, mĩ...\n• Nên → N: não, nã, nỗ...\n• Nhớ → NH: nhãn, nhũng, nhã, nhưỡng...\n• Viết → V: vĩ, vãng, viễn...\n• Là → L: lễ, liễu, lũy...\n• Dấu → D: dã, diễm...\n• Ngã → NG: nghĩa, ngũ..."
  },
  "Từ Hán Việt nhóm 2 (ngoại lệ)": {
    title: "Từ Hán Việt nhóm 2 — Ngoại lệ viết dấu NGÃ",
    mnemonic: "Từ HV bắt đầu bằng chữ cái KHÁC nhóm 1, lẽ ra dấu HỎI, nhưng ngoại lệ viết dấu NGÃ",
    detail: "Thông thường từ HV bắt đầu bằng B, C, Đ, G, H, K, KH, PH, Q, S, T, TH, TR, X, Y... viết dấu HỎI.\n\nNhưng có một số ngoại lệ viết dấu NGÃ:\n• B: bãi khóa, bĩ cực, hoài bão...\n• C: cưỡng bức, linh cữu...\n• H: hỗ trợ, hỗn hợp, hữu ích...\n• K: kĩ năng, kĩ thuật...\n• PH: phẫu thuật, phẫn nộ...\n• Q: quẫn, quỹ...\n• S: sĩ...\n• T: tiễn, tiễu, trữ, tĩnh..."
  }
};

// ===== PER-WORD EXPLANATIONS =====
// Patched into spellingExercises after load
const wordExplains = [
  // Exercise 1: Mẹo luật cho từ láy
  [
    "\"vơ\" (ngang) → \"vẩn\" (hỏi). Cặp Ngang-Hỏi ✓",
    "\"đang\" (ngang) → \"đảm\" (hỏi). Cặp Ngang-Hỏi ✓",
    "\"bao\" (ngang) → cần HỎI \"bảnh\", không phải ngã \"bãnh\". Cặp Ngang-Hỏi",
    "\"nhen\" (ngang) → cần HỎI \"nhỏ\", không phải ngã \"nhõ\". Cặp Ngang-Hỏi"
  ],
  // Exercise 2: Mẹo luật cho từ láy
  [
    "\"ngớ\" (sắc) → cần HỎI \"ngẩn\", không phải ngã \"ngẫn\". Cặp Sắc-Hỏi",
    "\"sáng\" (sắc) → cần HỎI \"sủa\", không phải ngã \"sũa\". Cặp Sắc-Hỏi",
    "\"gắt\" (sắc) → \"gỏng\" (hỏi). Cặp Sắc-Hỏi ✓",
    "\"đắt\" (sắc) → \"đỏ\" (hỏi). Cặp Sắc-Hỏi ✓",
    "\"vất\" (sắc) → cần HỎI \"vả\", không phải ngã \"vã\". Cặp Sắc-Hỏi",
    "\"hối\" (sắc) → cần HỎI \"hả\", không phải ngã \"hã\". Cặp Sắc-Hỏi",
    "\"hắt\" (sắc) → cần HỎI \"hủi\", không phải ngã \"hũi\". Cặp Sắc-Hỏi",
    "\"ngán\" (sắc) → cần HỎI \"ngẩm\", không phải ngã \"ngẫm\". Cặp Sắc-Hỏi",
    "\"vắng\" (sắc) → \"vẻ\" (hỏi). Cặp Sắc-Hỏi ✓",
    "\"mát\" (sắc) → cần HỎI \"mẻ\", không phải ngã \"mẽ\". Cặp Sắc-Hỏi",
    "\"phấp\" (sắc) → cần HỎI \"phỏng\", không phải ngã \"phõng\". Cặp Sắc-Hỏi"
  ],
  // Exercise 3: Mẹo luật cho từ láy
  [
    "\"lộng\" (nặng) → cần NGÃ \"lẫy\", không phải hỏi \"lẩy\". Cặp Nặng-Ngã",
    "\"rộn\" (nặng) → \"rã\" (ngã). Cặp Nặng-Ngã ✓",
    "\"vật\" (nặng) → cần NGÃ \"vã\", không phải hỏi \"vả\". Cặp Nặng-Ngã",
    "\"sạch\" (nặng) → \"sẽ\" (ngã). Cặp Nặng-Ngã ✓",
    "\"gọn\" (nặng) → \"ghẽ\" (ngã). Cặp Nặng-Ngã ✓",
    "\"vội\" (nặng) → cần NGÃ \"vã\", không phải hỏi \"vả\". Cặp Nặng-Ngã",
    "\"tấp\" (sắc) → cần HỎI \"tểnh\", không phải ngã \"tễnh\". Cặp Sắc-Hỏi",
    "\"tập\" (nặng) → \"tễnh\" (ngã). Cặp Nặng-Ngã ✓",
    "\"hậu\" (nặng) → cần NGÃ \"hĩnh\", không phải hỏi \"hỉnh\". Cặp Nặng-Ngã"
  ],
  // Exercise 4: Từ láy / Từ Hán Việt nhóm 1
  [
    "\"hãi\" (ngã) + \"hùng\" (huyền). Cặp Ngã-Huyền ✓",
    "\"ngàng\" (huyền) → cần NGÃ \"ngỡ\", không phải hỏi \"ngở\". Cặp Huyền-Ngã (từ láy)",
    "\"dễ\" (ngã) + \"dàng\" (huyền). Cặp Ngã-Huyền ✓",
    "\"dành\" (huyền) → cần NGÃ \"dỗ\", không phải hỏi \"dổ\". Cặp Huyền-Ngã (từ láy)",
    "Ngoại lệ HV nhóm 1: \"trễ\" (TR → ngã, ngoại lệ nhóm 2); \"nải\" (N → lẽ ra ngã nhưng dùng hỏi, ngoại lệ nhóm 1)",
    "HV nhóm 1: \"mĩ\" bắt đầu bằng M → viết NGÃ, không phải hỏi \"mỉ\"",
    "HV nhóm 1: \"mĩ\" bắt đầu bằng M → viết NGÃ, không phải hỏi \"mỉ\"",
    "\"sàng\" (huyền) → cần NGÃ \"sỗ\", không phải hỏi \"sổ\". Cặp Huyền-Ngã (từ láy)",
    "\"làng\" (huyền) → cần NGÃ \"lỡ\", không phải hỏi \"lở\". Cặp Huyền-Ngã (từ láy)",
    "\"kĩ\" (ngã) + \"càng\" (huyền). Cặp Ngã-Huyền ✓",
    "\"vòi\" (huyền) → cần NGÃ \"vĩnh\", không phải hỏi \"vỉnh\". Cặp Huyền-Ngã (từ láy)"
  ],
  // Exercise 5: Từ láy ngoại lệ
  [
    "Ngoại lệ: \"vỏn vẹn\" — cả hai đều hỏi. Học thuộc ✓",
    "Ngoại lệ: cần NGÃ \"ngoãn\", không phải hỏi \"ngoản\". Từ láy ngoại lệ cần nhớ",
    "Ngoại lệ: cần NGÃ \"khẽ\", không phải hỏi \"khẻ\". Từ láy ngoại lệ cần nhớ",
    "Ngoại lệ: cần NGÃ \"sẽ\", không phải hỏi \"sẻ\". Từ láy ngoại lệ cần nhớ",
    "Ngoại lệ: \"bền bỉ\" — huyền-hỏi thay vì huyền-ngã. Học thuộc ✓"
  ],
  // Exercise 6: Từ Hán Việt nhóm 1
  [
    "HV nhóm 1: \"mẫu\" bắt đầu bằng M → viết NGÃ, không phải hỏi \"mẩu\"",
    "HV nhóm 1: \"mãn\" bắt đầu bằng M → viết NGÃ ✓",
    "HV nhóm 1: theo tài liệu, \"thõa\" viết NGÃ (T — ngoại lệ trong nhóm 1)",
    "HV nhóm 1: \"miễn\" bắt đầu bằng M → viết NGÃ ✓"
  ],
  // Exercise 7: Từ Hán Việt nhóm 1
  [
    "HV nhóm 1: \"não\" bắt đầu bằng N → viết NGÃ, không phải hỏi \"nảo\"",
    "HV nhóm 1: \"nỗ\" bắt đầu bằng N → viết NGÃ, không phải hỏi \"nổ\"",
    "HV nhóm 1: \"nã\" bắt đầu bằng N → viết NGÃ, không phải hỏi \"nả\"",
    "HV nhóm 1: \"nã\" bắt đầu bằng N → viết NGÃ, không phải hỏi \"nả\""
  ],
  // Exercise 8: Từ Hán Việt nhóm 1
  [
    "HV nhóm 1: \"nhãn\" bắt đầu bằng NH → viết NGÃ, không phải hỏi \"nhản\"",
    "HV nhóm 1: \"nhãn\" bắt đầu bằng NH → viết NGÃ ✓",
    "HV nhóm 1: \"nhũng\" bắt đầu bằng NH → viết NGÃ; \"tham\" thay \"nham\" (lỗi cả từ)",
    "HV nhóm 1: \"nhã\" bắt đầu bằng NH → viết NGÃ, không phải hỏi \"nhả\"",
    "HV nhóm 1: \"lãm\" bắt đầu bằng L → viết NGÃ, không phải hỏi \"lảm\"",
    "HV nhóm 1: \"nhưỡng\" bắt đầu bằng NH → viết NGÃ, không phải hỏi \"nhưởng\""
  ],
  // Exercise 9: Từ Hán Việt nhóm 1
  [
    "HV nhóm 1: \"vĩ\" bắt đầu bằng V → viết NGÃ, không phải hỏi \"vỉ\"",
    "HV nhóm 1: \"vãng\" bắt đầu bằng V → viết NGÃ, không phải hỏi \"vảng\"",
    "HV nhóm 1: \"viễn\" bắt đầu bằng V → viết NGÃ. \"viễn vông\" là ngoại lệ (vẫn dùng ngã)",
    "HV nhóm 1: \"viễn\" bắt đầu bằng V → viết NGÃ, không phải hỏi \"viển\"",
    "HV nhóm 1: \"viễn\" bắt đầu bằng V → viết NGÃ ✓"
  ],
  // Exercise 10: Từ Hán Việt nhóm 1
  [
    "HV nhóm 1: \"lễ\" bắt đầu bằng L → viết NGÃ, không phải hỏi \"lể\"",
    "HV nhóm 1: \"lễ\" bắt đầu bằng L → viết NGÃ ✓",
    "HV nhóm 1: \"liễu\" bắt đầu bằng L → viết NGÃ, không phải hỏi \"liểu\"",
    "HV nhóm 1: \"lũy\" bắt đầu bằng L → viết NGÃ ✓"
  ],
  // Exercise 11: Từ Hán Việt nhóm 1
  [
    "HV nhóm 1: \"diễm\" bắt đầu bằng D → viết NGÃ, không phải hỏi \"diểm\"",
    "HV nhóm 1: \"dã\" bắt đầu bằng D → viết NGÃ, không phải hỏi \"dả\"",
    "HV nhóm 1: \"dã\" bắt đầu bằng D → viết NGÃ, không phải hỏi \"dả\"",
    "HV nhóm 1: \"dã\" bắt đầu bằng D → viết NGÃ, không phải hỏi \"dả\""
  ],
  // Exercise 12: Từ Hán Việt nhóm 1
  [
    "HV nhóm 1: \"nghĩa\" bắt đầu bằng NG → viết NGÃ ✓",
    "HV nhóm 1: \"nghĩa\" bắt đầu bằng NG → viết NGÃ, không phải hỏi \"nghỉa\"",
    "Từ láy: \"nghỉ ngơi\" — \"ngơi\" (ngang) → cần HỎI \"nghỉ\" (Ngang-Hỏi)",
    "Từ láy: \"nghĩ ngợi\" — \"ngợi\" (nặng) → cần NGÃ \"nghĩ\" (Nặng-Ngã)",
    "HV nhóm 1: \"ngũ\" bắt đầu bằng NG → viết NGÃ, không phải hỏi \"ngủ\""
  ],
  // Exercise 13: Từ Hán Việt nhóm 2 (ngoại lệ)
  [
    "HV nhóm 2 ngoại lệ: K — \"kĩ\" viết NGÃ (ngoại lệ: kĩ năng, kĩ thuật, kĩ sư...)",
    "HV nhóm 2 ngoại lệ: B — \"bãi\" viết NGÃ (ngoại lệ: bãi khóa, bãi công...)",
    "HV nhóm 2 ngoại lệ: B — \"bĩ\" viết NGÃ (ngoại lệ: bĩ cực, hoài bão...)",
    "HV nhóm 2 ngoại lệ: PH — \"phẫu\" viết NGÃ (ngoại lệ: phẫu thuật, phẫn nộ...)",
    "HV nhóm 2 ngoại lệ: C — \"cữu\" viết NGÃ (ngoại lệ: linh cữu, cưỡng bức...)",
    "HV nhóm 2 ngoại lệ: T — \"tiễn\" viết NGÃ (ngoại lệ: tiễn biệt, thực tiễn...)",
    "HV nhóm 2 ngoại lệ: T — \"tiễn\" viết NGÃ (ngoại lệ: thực tiễn, tiễn biệt...)",
    "HV nhóm 2: \"hỏa tiễn\" — \"hỏa\" (hỏi) đúng quy tắc nhóm 2 (H); \"tiễn\" (ngã) là ngoại lệ ✓"
  ],
  // Exercise 14: Từ Hán Việt nhóm 2 (ngoại lệ)
  [
    "HV nhóm 2 ngoại lệ: T — \"tiễu\" viết NGÃ, không phải hỏi \"tiểu\"",
    "HV nhóm 2: \"trĩ\" — TR + hỏi. Đúng quy tắc nhóm 2 ✓",
    "HV nhóm 2 ngoại lệ: H — \"huyễn\" viết NGÃ, không phải hỏi \"huyển\"",
    "HV nhóm 2 ngoại lệ: TR — \"trữ\" viết NGÃ (ngoại lệ: tích trữ, trữ lượng...)",
    "HV nhóm 2 ngoại lệ: H — \"hỗ\" viết NGÃ (ngoại lệ: hỗ trợ, hỗn hợp...)",
    "HV nhóm 2 ngoại lệ: H — \"hỗn\" viết NGÃ, không phải hỏi \"hổn\"",
    "HV nhóm 2: \"hỗn chiến\" — \"hỗn\" (ngã) ngoại lệ ✓",
    "HV nhóm 2: \"hãm\" — H + ngã. Đây cũng là ngoại lệ nhóm 2 ✓"
  ],
  // Exercise 15: Từ Hán Việt nhóm 2 (ngoại lệ)
  [
    "HV nhóm 2: \"đãng\" — Đ + ngã. Ngoại lệ nhóm 2 ✓",
    "HV nhóm 2 ngoại lệ: Q — \"quẫn\" viết NGÃ, không phải hỏi \"quẩn\"",
    "HV nhóm 2 ngoại lệ: H — \"hữu\" viết NGÃ (ngoại lệ: hữu ích, hữu dụng...)",
    "HV nhóm 2 ngoại lệ: H — \"hữu\" viết NGÃ, không phải hỏi \"hửu\"",
    "HV nhóm 2 ngoại lệ: H — \"hữu\" viết NGÃ, không phải hỏi \"hửu\"",
    "HV nhóm 2 ngoại lệ: H — \"hoãn\" viết NGÃ (ngoại lệ: trì hoãn...)",
    "HV nhóm 2 ngoại lệ: Q — \"quỹ\" viết NGÃ (ngoại lệ: công quỹ, quỹ đạo...)",
    "HV nhóm 2 ngoại lệ: C — \"cưỡng\" viết NGÃ (ngoại lệ: cưỡng bức, cưỡng đoạt...)",
    "HV nhóm 2 ngoại lệ: S — \"sĩ\" viết NGÃ (ngoại lệ: bác sĩ, chiến sĩ, thi sĩ...)"
  ]
];

// Patch explanations into spellingExercises
function patchExplanations() {
  for (let i = 0; i < spellingExercises.length && i < wordExplains.length; i++) {
    const ex = spellingExercises[i];
    const explains = wordExplains[i];
    for (let j = 0; j < ex.words.length && j < explains.length; j++) {
      ex.words[j].explain = explains[j];
    }
    // Add rule detail
    const rd = ruleDescriptions[ex.rule];
    if (rd) {
      ex.ruleDetail = rd;
    }
  }
}
patchExplanations();
