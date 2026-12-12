/**
 * =========================================================================
 * DỮ LIỆU LỘ TRÌNH TIẾNG NHẬT JLPT N1 — THÁNG 03/2027 (01/03/2027 – 31/03/2027)
 * Chặng 1 → Chặng 2: Cán mốc 600 mục hoàn tất Chặng 1 & Mở màn Chặng 2 N1
 * Quy mô: 31 ngày (18 buổi học mới × 10 mục = 180 mục N1 + 13 ngày ôn/drill)
 * Tích lũy cuối tháng: 440 (T2) + 180 (T3) = 620 / 1.800 mục N1
 * =========================================================================
 */
window.registerLessonChunk("ja", [
  {
    id: "ja-2027-03-01",
    date: "2027-03-01",
    session: 78,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Phó từ N1 tần suất cao 5 — Sắc thái tinh tế & Ngữ cảnh văn viết",
    summary: "Mở màn Tháng 03/2027 tiến tới mốc 600 mục Chặng 1 với 10 phó từ N1 chuyên bẫy Mondai 2 & 4.",
    vocab: [
      { word: "あながち・まんざら・さしずめ", reading: "sashizume", meaning: "Nói một cách đại khái thì chẳng khác nào, có thể xem như là", example: "この4言語学習計画は、さしずめ自分専用の語学大学だ。" },
      { word: "しいて・あわよくば", reading: "awayokuba", meaning: "Nếu may mắn gặp cơ hội thì (nhắm tới lợi ích lớn hơn)", example: "合格だけでなく、あわよくば満点近くを狙いたい。" },
      { word: "おおかた", reading: "ookata", meaning: "Phần lớn, hầu như đã xong / Chắc hẳn là", example: "来月の発表資料はおおかた出来上がっている。" },
      { word: "つとに", reading: "tsutoni", meaning: "Từ rất sớm, nổi tiếng từ lâu (つとに知られている)", example: "この地域の伝統工芸は海外でもつとに知られている。" },
      { word: "すべからく・あまねく", reading: "amaneku", meaning: "Rộng khắp mọi nơi, bao trùm tất thảy", example: "良質な教育の機会が世界中の子供にあまねく行き渡るべきだ。" },
      { word: "しぶしぶ", reading: "shibushibu", meaning: "Miễn cưỡng, bất đắc dĩ không cam lòng", example: "納得はしていなかったが、多数決なのでしぶしぶ同意した。" },
      { word: "まざまざと", reading: "mazamazato", meaning: "Rõ mồn một như ngay trước mắt (cảnh tượng/thực tế phũ phàng)", example: "試合の結果は両チームの戦力差をまざまざと見せつけた。" },
      { word: "まんべんなく", reading: "manbennaku", meaning: "Đồng đều khắp mọi phần, không bỏ sót chỗ nào", example: "語彙・文法・読解・聴解をまんべんなく対策する。" },
      { word: "いとも", reading: "itomo", meaning: "Vô cùng, hết sức (thường đi với 簡単に / 容易に)", example: "熟練の職人は複雑な作業をいとも簡単にこなした。" },
      { word: "やにわに", reading: "yaniwani", meaning: "Bất thình lình, đột ngột không báo trước", example: "彼は席を立つや否や、やにわに大きな声で反論を始めた。" }
    ],
    grammar: [
      "～そばから / ～が早いか (Vừa mới A xong thì lập tức B — sắc thái hành động tức thì nối tiếp). VD: 授業が終わるが早いか、学生たちは教室を飛び出した。",
      "Cụm collocation phó từ N1 cực hay thi: まざまざと見せつける (phơi bày rõ mồn một), まんべんなく配る/学ぶ (phân bổ/học đồng đều không thiên lệch), いとも簡単に (dễ như trở bàn tay)."
    ],
    practice: [
      { q: "Chọn phó từ đúng: '苦手分野を作らないよう、全科目を（　　）勉強した。' (1) まんべんなく (2) しぶしぶ (3) やにわに (4) つとに", a: "(1) まんべんなく (đồng đều khắp mọi phần)." },
      { q: "Chọn cụm kết hợp đúng với 'いとも': (A) いとも簡単に (B) いとも難しい", a: "(A) いとも簡単に / いとも容易に (cực kỳ dễ dàng)." }
    ],
    matrix4: [
      { kr: "골고루 / 빠짐없이", zh: "均匀地 (jūnyún)", en: "evenly / thoroughly", ja: "まんべんなく" },
      { kr: "생생하게 / 여실히", zh: "历历在目 / 清楚地", en: "vividly", ja: "まざまざと" },
      { kr: "마지못해", zh: "勉强 / 不情愿地", en: "reluctantly", ja: "しぶしぶ" }
    ]
  },
  {
    id: "ja-2027-03-02",
    date: "2027-03-02",
    session: 79,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Drill Thứ Ba: Phân biệt nhóm 'Vừa mới A thì lập tức B' (N1)",
    summary: "Chốt dứt điểm sự khác nhau giữa 4 mẫu ngữ pháp hay bẫy nhau nhất trong Mondai 5 JLPT N1.",
    vocab: [],
    grammar: [
      "So sánh 4 mẫu 'Vừa mới... thì lập tức...': (1) Vる + や否や (tự nhiên, hành động tức thì); (2) Vる + が早いか (tốc độ cực nhanh, thường là hành động của con người); (3) Vた + そばから (cứ lặp đi lặp lại nhiều lần theo hướng bất lực); (4) Vる + なり (người làm A rồi bất ngờ chuyển sang B ngay, cùng chủ ngữ).",
      "Ôn lại 10 phó từ Buổi 78 (đặc biệt: まんべんなく, まざまざと, おおかた, しぶしぶ)."
    ],
    practice: [
      { q: "Chọn mẫu đúng cho sắc thái lặp đi lặp lại bất lực: 'メモを取る（　　）、どこに置いたか忘れてしまう。' (1) そばから (2) が早いか (3) や否や", a: "(1) そばから (cứ ghi xong là lại quên mất để đâu)." },
      { q: "Nghĩa của 'おおかた完成した' là gì?", a: "Đã hoàn thành đại khái phần lớn (~80–90%)." }
    ],
    matrix4: [
      { kr: "~하자마자", zh: "一…就…", en: "as soon as", ja: "〜が早いか / 〜や否や" },
      { kr: "대체로 / 거의", zh: "大概 / 大半", en: "mostly / largely", ja: "おおかた" }
    ]
  },
  {
    id: "ja-2027-03-03",
    date: "2027-03-03",
    session: 80,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Động từ Hán-Nhật N1 (Phần 4) — Cải cách, Khắc phục & Kiểm soát",
    summary: "Nạp 10 động từ Hán-Nhật hai chữ tần suất cao nhất trong các bài xã luận kinh tế – xã hội JLPT N1.",
    vocab: [
      { word: "打開・打破する", reading: "だはする", meaning: "Phá bỏ, đập tan (định kiến/tình trạng trì trệ)", example: "これまでの固定観念を打破する大胆な改革が必要だ。" },
      { word: "是正・是認する", reading: "ぜにんする", meaning: "Thừa nhận là đúng, tán thành (trái với 否認)", example: "一部の専門家は今回の金融緩和策を是認している。" },
      { word: "否認する", reading: "ひにんする", meaning: "Phủ nhận, chối bỏ (cáo buộc/trách nhiệm)", example: "容疑者は取り調べに対し、関与を一貫して否認した。" },
      { word: "黙認する", reading: "もくにんする", meaning: "Làm ngơ chấp nhận ngầm (sai phạm)", example: "ルール違反を黙認していては組織の規律が乱れる。" },
      { word: "容認する", reading: "ようにんする", meaning: "Chấp nhận, dung thứ (ở mức độ nhất định)", example: "一定の範囲内で副業を容認する企業が増えている。" },
      { word: "駆逐する", reading: "くちくする", meaning: "Đánh bật, quét sạch (đối thủ/hàng giả/sâu bệnh)", example: "市場から悪質な偽造品を徹底的に駆逐する。" },
      { word: "翻弄される", reading: "ほんろうされる", meaning: "Bị xoay như chong chóng, bị chi phối bởi (tin đồn/tỷ giá)", example: "中小企業は急激な為替変動に翻弄されている。" },
      { word: "凌駕・凌ぐ・頓挫・瓦解・低迷・停滞・萎縮する", reading: "いしゅくする", meaning: "Co rúm lại, chùn bước, suy giảm (tâm lý/tiêu dùng)", example: "将来への不安から個人消費が大きく萎縮している。" },
      { word: "露呈・露見する", reading: "ろけんする", meaning: "Bị bại lộ, lộ tẩy (bí mật/âm mưu)", example: "内部告発により不正取引の実態が露見した。" },
      { word: "掌握する", reading: "しょうあくする", meaning: "Nắm trọn quyền kiểm soát (tổ chức/tình hình)", example: "新経営陣が迅速に現場の主導権を掌握した。" }
    ],
    grammar: [
      "Nhóm 4 động từ đuôi 認 (にん) cực hay đối chiếu Mondai 2: 是認する (công nhận là đúng) ↔ 否認する (phủ nhận); 容認する (cho phép/dung nhận) vs 黙認する (làm ngơ cho qua).",
      "Bẫy đọc Kanji Mondai 1: 駆逐 (くちく), 翻弄 (ほんろう), 萎縮 (いしゅく), 掌握 (しょうあく)."
    ],
    practice: [
      { q: "Điền 容認 / 黙認 / 否認: '不正を気づきながら（　　）した。' / '関与を完全に（　　）した。'", a: "黙認 (làm ngơ) / 否認 (phủ nhận)." },
      { q: "Cách đọc chuẩn của '為替に翻弄される' và '消費が萎縮する' là gì?", a: "かわせにほんろうされる / しょうひがいしゅくする." }
    ],
    matrix4: [
      { kr: "타파하다 (打破)", zh: "打破 (dǎpò)", en: "break through", ja: "打破する (だは)" },
      { kr: "묵인하다 (默認)", zh: "默许 (mòxǔ)", en: "turn a blind eye to", ja: "黙認する (もくにん)" },
      { kr: "위축되다 (萎縮)", zh: "萎缩 (wěisuō)", en: "shrink / contract", ja: "萎縮する (いしゅく)" }
    ]
  },
  {
    id: "ja-2027-03-04",
    date: "2027-03-04",
    session: 81,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Drill Thứ Năm: Nhóm chữ Hán đồng bộ thủ & Ngữ pháp ～を禁じ得ない",
    summary: "Củng cố 4 động từ đuôi 認 (Buổi 80) và mẫu ngữ pháp bộc lộ cảm xúc trang trọng ～を禁じ得ない.",
    vocab: [],
    grammar: [
      "～を禁じ得ない (きんじえない — Không thể kìm nén nổi cảm xúc mạnh mẽ — đi với 驚き, 怒り, 涙, 同情). VD: その悲報に接し、驚きと悲しみを禁じ得ない。",
      "Ôn lại: 打破する (phá bỏ rào cản), 掌握する (nắm quyền kiểm soát), 翻弄される (bị xoay vần)."
    ],
    practice: [
      { q: "Chọn từ đi với '～を禁じ得ない': (A) 憤りを禁じ得ない (B) 食事を禁じ得ない", a: "(A) 憤りを禁じ得ない (không kìm nổi sự phẫn nộ — chỉ đi với danh từ cảm xúc)." },
      { q: "Phân biệt '露見する' và '発覚する'.", a: "Cả hai đều là 'bị bại lộ/phanh phui chuyện xấu', trong đó 発覚 thiên về bị cơ quan điều tra phát hiện bằng chứng, 露見 thiên về bí mật tự lộ ra ánh sáng." }
    ],
    matrix4: [
      { kr: "금할 수 없다", zh: "禁不住 (jīnbuzhù)", en: "cannot help feeling", ja: "〜を禁じ得ない" },
      { kr: "장악하다 (掌握)", zh: "掌握 (zhǎngwò)", en: "seize control of", ja: "掌握する (しょうあく)" }
    ]
  },
  {
    id: "ja-2027-03-05",
    date: "2027-03-05",
    session: 82,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Động từ ghép (複合動詞) N1 (Phần 2) — Xu hướng & Trạng thái",
    summary: "Nạp 10 động từ ghép tần suất cao nhất trong phần Đọc hiểu và Mondai 4 JLPT N1.",
    vocab: [
      { word: "踏み切る", reading: "ふみきる", meaning: "Quyết đoán bắt tay thực hiện (quyết định lớn/mạo hiểm)", example: "慎重な議論の末、ついに海外進出に踏み切った。" },
      { word: "踏みとどまる", reading: "ふみとどまる", meaning: "Đứng vững bám trụ, không lùi bước/không trượt ngã", example: "厳しい不況の中でも赤字転落の瀬戸際で踏みとどまった。" },
      { word: "乗り切る", reading: "のりきる", meaning: "Vượt qua trọn vẹn (giai đoạn khó khăn/bận rộn)", example: "チーム一丸となって繁忙期のピークを乗り切った。" },
      { word: "乗り出す", reading: "のりだす", meaning: "Chính thức dấn thân, nhảy vào (lĩnh vực/thị trường mới)", example: "大手IT企業が電気自動車の開発に乗り出した。" },
      { word: "打ち切る", reading: "うちきる", meaning: "Chấm dứt ngang, cắt đứt (hỗ trợ/phát sóng/đàm phán)", example: "採算が合わず、不採算事業への投資を打ち切った。" },
      { word: "打ち明ける", reading: "うちあける", meaning: "Thổ lộ tâm sự thật lòng (bí mật/nỗi lòng)", example: "信頼できる先輩に進路の悩みを打ち明けた。" },
      { word: "見直す・見過ごす", reading: "みすごす", meaning: "Bỏ qua làm ngơ không xử lý (lỗi sai/hành vi xấu)", example: "小さな安全違反も決して見過ごしてはならない。" },
      { word: "見合わせる", reading: "みあわせる", meaning: "Tạm hoãn chưa làm để nghe ngóng / Nhìn nhau", example: "台風接近のため、電車の運転を当面見合わせる。" },
      { word: "引き受ける", reading: "ひきうける", meaning: "Đảm nhận, nhận lời gánh vác (nhiệm vụ/trách nhiệm)", example: "難しい案件だったが、成長の機会と捉えて引き受けた。" },
      { word: "引き出す", reading: "ひきだす", meaning: "Khơi gợi lôi ra được (tiềm năng/ý kiến) / Rút tiền", example: "優れた指導者はメンバーの潜在能力を引き出す。" }
    ],
    grammar: [
      "Mẹo học theo cặp tiền tố động từ ghép: 踏み切る (bước qua quyết làm) vs 踏みとどまる (đứng trụ lại); 乗り切る (vượt qua khó khăn) vs 乗り出す (dấn thân vào lĩnh vực mới); 打ち切る (cắt đứt) vs 打ち明ける (thổ lộ).",
      "Cụm tin tức giao thông cực hay gặp: 運転を見合わせる (tạm ngừng chạy tàu)."
    ],
    practice: [
      { q: "Chọn động từ ghép đúng: '同社は新たに再生可能エネルギー事業に（　　）。' (1) 乗り出した (2) 乗り切った (3) 打ち切った (4) 打ち明けた", a: "(1) 乗り出した (chính thức dấn thân vào lĩnh vực mới)." },
      { q: "Nghĩa của '強風のため運転を見合わせています' ở ga tàu Nhật là gì?", a: "Do gió lớn nên tàu đang tạm ngừng vận hành (chờ an toàn)." }
    ],
    matrix4: [
      { kr: "단행하다 (斷行)", zh: "果断实施", en: "take the plunge", ja: "踏み切る (ふみきる)" },
      { kr: "진출하다 (進出)", zh: "进军 / 涉足", en: "embark on / enter", ja: "乗り出す (のりだす)" },
      { kr: "잠재력을 끌어내다", zh: "发掘潜力", en: "bring out potential", ja: "潜在能力を引き出す" }
    ]
  },
  {
    id: "ja-2027-03-06",
    date: "2027-03-06",
    session: 83,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Danh từ N1 mô tả Cấu trúc, Giới hạn & Mối quan hệ",
    summary: "Nạp 10 danh từ Hán-Nhật tần suất cao hay xuất hiện trong các câu hỏi tìm ý chính bài đọc luận thuyết N1.",
    vocab: [
      { word: "枠組み", reading: "わくぐみ", meaning: "Khung khổ, khuôn khổ (hợp tác/chính sách)", example: "国際的な連携の新たな枠組みを構築する。" },
      { word: "一端", reading: "いったん", meaning: "Một phần nhỏ hé lộ (一端を担う / 一端を垣間見る)", example: "展示を通じて古代文化の豊かさの一端に触れた。" },
      { word: "局面", reading: "きょくめん", meaning: "Cục diện, giai đoạn bước ngoặt", example: "交渉は今まさに最も重要な局面を迎えている。" },
      { word: "余波・波紋", reading: "はもん", meaning: "Làn sóng dư luận, tác động lan rộng (波紋を広げる)", example: "トップの突然の辞任発表が業界に大きな波紋を広げた。" },
      { word: "亀裂", reading: "きれつ", meaning: "Vết rạn nứt (tường/mối quan hệ/đoàn kết)", example: "方針の違いから経営陣の間に深い亀裂が生じた。" },
      { word: "溝", reading: "みぞ", meaning: "Khoảng cách ngăn cách, hố sâu bất đồng", example: "度重なる対話によって双方の意見の溝が埋まった。" },
      { word: "足かせ", reading: "あしかせ", meaning: "Gông cùm, vật cản kìm hãm bước tiến", example: "古い社内規定が迅速な意思決定の足かせとなっている。" },
      { word: "起爆剤", reading: "きばくざい", meaning: "Chất kích nổ, cú hích tạo bùng nổ (kinh tế/địa phương)", example: "国際博覧会を地域経済活性化の起爆剤にしたい。" },
      { word: "試金石", reading: "しきんせき", meaning: "Hòn đá thử vàng, phép thử năng lực thật sự", example: "今回の大型プロジェクトは新体制にとっての試金石だ。" },
      { word: "盲点", reading: "もうてん", meaning: "Điểm mù, chỗ sơ hở không ai ngờ tới", example: "外部の専門家の指摘でセキュリティ上の盲点に気づいた。" }
    ],
    grammar: [
      "Cụm collocation ẩn dụ cực đắt giá trong báo chí & Đọc hiểu N1: 波紋を広げる (gây xôn xao dư luận), 亀裂が生じる (nảy sinh rạn nứt), 溝を埋める (lấp đầy khoảng cách bất đồng), 盲点を突く (đánh trúng điểm mù).",
      "～と相まって / ～を皮切りに / ～を余儀なくされる (ôn lồng ghép với 局面・足かせ)."
    ],
    practice: [
      { q: "Chọn từ đúng: '双方の認識の（　　）を埋めるために丁寧な対話を重ねた。' (1) 溝 (2) 盲点 (3) 起爆剤 (4) 試金石", a: "(1) 溝 (みぞ — lấp đầy khoảng cách bất đồng)." },
      { q: "Nghĩa bóng của '試金石' (しきんせき) là gì?", a: "Phép thử quan trọng để đánh giá năng lực/giá trị thật sự (hòn đá thử vàng)." }
    ],
    matrix4: [
      { kr: "틀 / 프레임워크", zh: "框架 (kuàngjià)", en: "framework", ja: "枠組み (わくぐみ)" },
      { kr: "시금석 (試金石)", zh: "试金石 (shìjīnshí)", en: "litmus test", ja: "試金石 (しきんせき)" },
      { kr: "맹점 / 사각지대", zh: "盲点 (mángdiǎn)", en: "blind spot", ja: "盲点 (もうてん)" }
    ]
  },
  {
    id: "ja-2027-03-07",
    date: "2027-03-07",
    session: 84,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Tổng ôn Tuần 1 Tháng 3 (480 mục N1) & Mini-test Mondai 2–4",
    summary: "Chốt 40 mục N1 Tuần 1 (Phó từ 5, Động từ 認, Động từ ghép 2, Danh từ ẩn dụ) — đạt 80% Chặng 1!",
    vocab: [],
    grammar: [
      "Hệ thống ngữ pháp Tuần 1: ～が早いか vs ～や否や vs ～そばから; ～を禁じ得ない.",
      "Tự kiểm tra nhanh 6 cụm ẩn dụ Buổi 83: 枠組みを構築する, 局面を迎える, 波紋を広げる, 亀裂が生じる, 足かせとなる, 盲点を突く."
    ],
    practice: [
      { q: "Hoàn thành câu: '新しい制度が現場の（　　）にならないよう柔軟に運用する。' (trở thành vật cản)", a: "足かせ (あしかせ)." },
      { q: "Điền động từ đúng: '長年温めてきた新ブランドの立ち上げに（　　）。' (quyết đoán bắt tay làm)", a: "踏み切った (ふみきった)." }
    ],
    matrix4: [
      { kr: "걸림돌 / 족쇄", zh: "绊脚石 / 束缚", en: "hindrance / drag", ja: "足かせ (あしかせ)" },
      { kr: "파장을 일으키다", zh: "引起波澜 (bōlán)", en: "cause ripples / stir", ja: "波紋を広げる" }
    ]
  },
  {
    id: "ja-2027-03-08",
    date: "2027-03-08",
    session: 85,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Quán dụng ngữ & Biểu hiện sắc bén N1 (Phần 4)",
    summary: "Nạp 10 quán dụng ngữ tần suất cao tiếp theo giúp ăn trọn điểm Đọc hiểu và Nghe hiểu hội thoại N1.",
    vocab: [
      { word: "目処・目算が狂う", reading: "もくさんがくるう", meaning: "Tính toán bị trật nhịp, vỡ kế hoạch dự tính", example: "原材料の高騰により、当初の収支の目算が大きく狂った。" },
      { word: "手塩にかける", reading: "てしおにかける", meaning: "Chăm bẵm tận tay đầy tâm huyết (nuôi con/dự án)", example: "手塩にかけて育てたブランドが世界へ羽ばたいた。" },
      { word: "息を呑む", reading: "いきをのむ", meaning: "Nín thở kinh ngạc (trước cảnh đẹp/sự việc chấn động)", example: "山頂から見た朝日の美しさに思わず息を呑んだ。" },
      { word: "肩透かしを食らう", reading: "かたすかしをくらう", meaning: "Bị hẫng, cụt hứng (vì thực tế khác xa kỳ vọng lớn)", example: "大発表を期待していただけに、些細な内容で肩透かしを食らった。" },
      { word: "頭角を現す", reading: "とうかくをあらわす", meaning: "Lộ rõ tài năng xuất chúng, nổi bật hẳn lên", example: "入社2年目にして早くも営業部門で頭角を現した。" },
      { word: "揚げ足を取る", reading: "あげあしをとる", meaning: "Bắt bẻ từng câu chữ nhỏ nhặt để công kích", example: "人の発言の揚げ足を取るより、建設的な代替案を出そう。" },
      { word: "お茶を濁す", reading: "おちゃをにごす", meaning: "Nói lảng cho qua chuyện, đối phó qua loa", example: "厳しい質問に対し、曖昧な笑顔でお茶を濁した。" },
      { word: "二の舞を演じる", reading: "にのまいをえんじる", meaning: "Đi vào vết xe đổ, lặp lại sai lầm cũ", example: "他社の失敗を分析し、同じ二の舞を演じないようにする。" },
      { word: "根回しをする", reading: "ねまわしをする", meaning: "Vận động hành lang/trao đổi ngầm trước để họp suôn sẻ", example: "重要な提案の前には関係者へ丁寧に根回しをしておく。" },
      { word: "太鼓判を押す", reading: "たいこばんをおす", meaning: "Đóng dấu đảm bảo chắc chắn 100% chất lượng", example: "味に厳しい料理評論家が太鼓判を押した名店だ。" }
    ],
    grammar: [
      "～べからず / ～べからざる (Cấm tuyệt đối — văn phong biển báo/châm ngôn cổ: 芝生に入るべからず, 欠くべからざる存在 = nhân vật không thể thiếu).",
      "Từ khóa văn hóa công sở Nhật Bản: 根回し (ねまわし — trao đổi thống nhất trước với các bên liên quan trước khi đưa ra họp chính thức)."
    ],
    practice: [
      { q: "Chọn quán dụng ngữ đúng: '過去の失敗から学び、二度と同じ（　　）たくない。' (1) 二の舞を演じ (2) 太鼓判を押し (3) 息を呑み (4) 頭角を現し", a: "(1) 二の舞を演じたくない (không muốn lặp lại vết xe đổ)." },
      { q: "Nghĩa của '会議の前に根回しをする' trong công ty Nhật là gì?", a: "Trao đổi, thuyết phục trước các bên liên quan để buổi họp chính thức diễn ra suôn sẻ." }
    ],
    matrix4: [
      { kr: "전철을 밟다", zh: "重蹈覆辙 (fùzhé)", en: "repeat the same mistake", ja: "二の舞を演じる" },
      { kr: "사전 조율", zh: "提前打招呼 / 铺垫", en: "lay the groundwork", ja: "根回しをする" },
      { kr: "보증하다 (保證)", zh: "打包票 (dǎbāopiào)", en: "vouch for / guarantee", ja: "太鼓判を押す" }
    ]
  },
  {
    id: "ja-2027-03-09",
    date: "2027-03-09",
    session: 86,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Drill Thứ Ba: Nghe hiểu Mondai 2 (ポイント理解 — Bắt điểm mấu chốt)",
    summary: "Luyện nghe chọn lý do/nguyên nhân chính xác trong Mondai 2 Nghe hiểu N1 (có sẵn 4 đáp án in trên đề).",
    vocab: [],
    grammar: [
      "Mẹo ăn trọn 7/7 câu Mondai 2: Trong 15 giây trước khi băng chạy, đọc nhanh 4 đáp án in sẵn và gạch chân từ khóa phân biệt giữa 4 câu → khi băng chạy, loại ngay 3 đáp án bị phủ định bằng '～と思ったけど', '～じゃなくて', '～は別の話で'.",
      "Ôn lại 10 quán dụng ngữ Buổi 85 (đặc biệt: 揚げ足を取る, お茶を濁す, 肩透かしを食らう, 根回し)."
    ],
    practice: [
      { q: "Nếu trong hội thoại người nói bảo '彼はいつも人の揚げ足ばかり取るから困る', người đó đang phàn nàn điều gì?", a: "Anh ta lúc nào cũng chỉ săm soi bắt bẻ lỗi câu chữ nhỏ nhặt của người khác." },
      { q: "Hoàn thành cụm trang trọng: 'チームの成功に欠く（　　）人材だ。' (nhân tài không thể thiếu)", a: "べからざる (欠くべからざる = なくてはならない)." }
    ],
    matrix4: [
      { kr: "트집을 잡다", zh: "挑刺 / 找茬", en: "nitpick", ja: "揚げ足を取る" },
      { kr: "필수 불가결한", zh: "不可或缺的", en: "indispensable", ja: "欠くべからざる" }
    ]
  },
  {
    id: "ja-2027-03-10",
    date: "2027-03-10",
    session: 87,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "CÁN MỐC 500 MỤC N1 — Từ vựng Truyền thông, Báo chí & Dư luận",
    summary: "Chính thức chạm mốc 500 mục N1! Nạp 10 từ vựng báo chí – truyền thông xuất hiện liên tục trong Đọc hiểu N1.",
    vocab: [
      { word: "報道", reading: "ほうどう", meaning: "Việc đưa tin báo chí (mở rộng: 論調 = giọng điệu/khuynh hướng bài báo)", example: "新政策をめぐり、各紙の論調は賛否両論に分かれた。" },
      { word: "賛否両論", reading: "さんぴりょうろん", meaning: "Hai luồng ý kiến tán thành và phản đối ngang nhau", example: "週休3日制の導入については賛否両論がある。" },
      { word: "憶測", reading: "おくそく", meaning: "Sự suy đoán vô căn cứ, đồn đoán", example: "公式発表が出るまで根拠のない憶測を広めるべきではない。" },
      { word: "信憑性", reading: "しんぴょうせい", meaning: "Tính xác thực, độ đáng tin cậy (của thông tin)", example: "SNS上の情報は必ず複数のソースで信憑性を確認する。" },
      { word: "風潮", reading: "ふうちょう", meaning: "Trào lưu, xu hướng thịnh hành trong xã hội", example: "効率ばかりを追い求める現代の風潮に疑問を呈する。" },
      { word: "呈する", reading: "ていする", meaning: "Nêu lên (nghi vấn: 疑問を呈する) / Mang dáng vẻ (tình trạng)", example: "会議は紛糾し、収拾のつかない様相を呈してきた。" },
      { word: "拡散", reading: "かくさん", meaning: "Lan truyền rộng rãi (trên mạng xã hội)", example: "誤った情報がわずか数時間で世界中に拡散された。" },
      { word: "炎上", reading: "えんじょう", meaning: "Bùng nổ chỉ trích dữ dội trên mạng (vạ miệng)", example: "不適切な広告表現がSNSで炎上し、企業は謝罪した。" },
      { word: "脚光を浴びる", reading: "きゃっこうをあびる", meaning: "Được chú ý rực rỡ, bước lên ánh đèn sân khấu", example: "環境に優しい新素材が国際展示会で一躍脚光を浴びた。" },
      { word: "風化する", reading: "ふうかする", meaning: "Phai nhòa dần theo thời gian (ký ức về thảm họa/lịch sử)", example: "震災の教訓を決して風化させてはならない。" }
    ],
    grammar: [
      "Cụm báo chí chuẩn mực N1: 疑問を呈する (đặt dấu hỏi/nêu nghi vấn), 脚光を浴びる (được dư luận chú ý mạnh mẽ), 記憶が風化する (ký ức phai nhòa theo năm tháng).",
      "Chúc mừng bạn chính thức chạm mốc 500 mục N1 (đạt 83,3% Chặng 1)!"
    ],
    practice: [
      { q: "Chọn từ đúng: 'このニュースの（　　）を確かめるため、一次資料を調べた。' (1) 信憑性 (2) 風潮 (3) 炎上 (4) 憶測", a: "(1) 信憑性 (しんぴょうせい — độ xác thực)." },
      { q: "Cách đọc chuẩn của '脚光を浴びる' và '根拠のない憶測' là gì?", a: "きゃっこうをあびる / こんきょのないおくそく." }
    ],
    matrix4: [
      { kr: "신빙성 (信憑性)", zh: "可信度 (kěxìndù)", en: "credibility", ja: "信憑性 (しんぴょうせい)" },
      { kr: "억측 (臆測)", zh: "臆测 / 猜测", en: "speculation", ja: "憶測 (おくそく)" },
      { kr: "각광을 받다", zh: "备受瞩目", en: "be in the spotlight", ja: "脚光を浴びる" }
    ]
  },
  {
    id: "ja-2027-03-11",
    date: "2027-03-11",
    session: 88,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Drill Thứ Năm: Sắp xếp sao (Mondai 6 ★) & Ngữ pháp ～を皮切りに / ～をもって",
    summary: "Luyện ghép cụm từ dài cho Mondai 6 và rà soát 10 từ truyền thông Buổi 87.",
    vocab: [],
    grammar: [
      "Rà soát các cấu trúc hay tạo khung dài trong Mondai 6: ～を問わず (không phân biệt), ～にかかわらず (bất kể), ～をよそに (bỏ mặc), ～を契機に (lấy làm cơ hội).",
      "Ôn nhanh cặp 憶測 (đồn đoán không căn cứ) ↔ 信憑性 (tính xác thực)."
    ],
    practice: [
      { q: "Sắp xếp vị trí dấu ★: SNSの普及により、 ___  ___  ★  ___ 拡散されるようになった。(1) 情報までもが (2) 瞬く間に (3) 信憑性の (4) 低い", a: "Thứ tự: (3) 信憑性の → (4) 低い → (1) 情報までもが → (2) 瞬く間に. Vậy ★ là (1) 情報までもが." },
      { q: "Nghĩa của cụm '現代の風潮に疑問を呈する' là gì?", a: "Đặt nghi vấn/bày tỏ sự hoài nghi đối với trào lưu hiện đại." }
    ],
    matrix4: [
      { kr: "찬반양론 (贊反兩論)", zh: "褒贬不一 / 正反意见", en: "pros and cons", ja: "賛否両論 (さんぴりょうろん)" },
      { kr: "순식간에", zh: "转眼间 (zhuǎnyǎn)", en: "in the blink of an eye", ja: "瞬く間に (またたくまに)" }
    ]
  },
  {
    id: "ja-2027-03-12",
    date: "2027-03-12",
    session: 89,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Tính từ Na nâng cao N1 (Phần 2) — Độ phức tạp, Quy mô & Thái độ",
    summary: "Nạp 10 tính từ đuôi な (Na) xuất hiện liên tục trong đề thi JLPT N1 Mondai 1–4.",
    vocab: [
      { word: "膨大・莫大な", reading: "ばくだいな", meaning: "Khổng lồ, cực kỳ lớn (chi phí/tài sản/thiệt hại)", example: "新空港の建設には莫大な資金と年月が投じられた。" },
      { word: "些細な", reading: "ささいな", meaning: "Nhỏ nhặt, vụn vặt không đáng kể", example: "些細な誤解が大きなトラブルに発展することがある。" },
      { word: "顕著・熾烈・過酷な", reading: "かこくな", meaning: "Khắc nghiệt, tàn khốc (điều kiện/môi trường/lao động)", example: "極寒という過酷な環境下で調査隊は任務を遂行した。" },
      { word: "精緻な", reading: "せいちな", meaning: "Tinh xảo, tỉ mỉ cực độ (mô hình/lập luận)", example: "日本の時計製造は極めて精緻な技術に支えられている。" },
      { word: "簡素な", reading: "かんそな", meaning: "Giản dị, đơn sơ, tối giản không cầu kỳ", example: "無駄を省いた簡素な生活スタイルが注目されている。" },
      { word: "華美な", reading: "かびな", meaning: "Lòe loẹt, xa hoa phô trương (trái với 簡素な)", example: "華美な装飾を避け、機能性を重視したデザインにした。" },
      { word: "毅然とした", reading: "きぜんとした", meaning: "Kiên quyết, hiên ngang không nao núng", example: "不当な圧力に対して毅然とした態度で拒否した。" },
      { word: "真摯な", reading: "しんしな", meaning: "Chân thành, nghiêm túc cầu thị", example: "顧客のクレームに真摯に向き合う姿勢が信頼を生む。" },
      { word: "傲慢な", reading: "ごうまんな", meaning: "Ngạo mạn, kiêu căng hống hách", example: "成功に酔って傲慢な態度を取ると人が離れていく。" },
      { word: "肝心な", reading: "かんじんな", meaning: "Cốt yếu, quan trọng sống còn (dễ quên lúc gấp)", example: "準備は万全だったのに、肝心な場面で緊張してしまった。" }
    ],
    grammar: [
      "4 cặp trái nghĩa tính từ Na cực chất: 莫大な (khổng lồ) ↔ 些細な (nhỏ nhặt); 簡素な (giản dị) ↔ 華美な (xa hoa lòe loẹt); 真摯な (chân thành) ↔ 傲慢な (ngạo mạn).",
      "Bẫy đọc Kanji Mondai 1: 莫大な (ばくだいな), 些細な (ささいな), 精緻な (せいちな), 毅然とした (きぜんとした), 真摯な (しんしな)."
    ],
    practice: [
      { q: "Chọn từ đúng: '被害者からの批判に（　　）に向き合い、改善策を示した。' (1) 真摯 (2) 傲慢 (3) 華美 (4) 些細", a: "(1) 真摯 (しんし — nghiêm túc, chân thành)." },
      { q: "Cách đọc chuẩn của '些細なミス' và '莫大な費用' là gì?", a: "ささいなミス / ばくだいなひよう." }
    ],
    matrix4: [
      { kr: "막대한 (莫大)", zh: "庞大的 / 巨额", en: "enormous / huge", ja: "莫大な (ばくだい)" },
      { kr: "사소한 (些細)", zh: "微小的 / 琐碎", en: "trivial / minor", ja: "些細な (ささい)" },
      { kr: "진지한 (眞摯)", zh: "诚挚 / 认真", en: "sincere / earnest", ja: "真摯な (しんし)" }
    ]
  },
  {
    id: "ja-2027-03-13",
    date: "2027-03-13",
    session: 90,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Tứ tự thục ngữ (四字熟語) tần suất cao JLPT N1 (Phần 4)",
    summary: "Nạp 10 tứ tự thục ngữ nâng cao tiếp theo giúp bứt tốc điểm Mondai 2 và đọc bình luận sắc bén.",
    vocab: [
      { word: "適材適所", reading: "てきざいてきしょ", meaning: "Đúng người đúng việc (bố trí nhân sự hợp sở trường)", example: "メンバーの個性を活かした適材適所の配置が成功の鍵だ。" },
      { word: "自問自答", reading: "じもんじとう", meaning: "Tự hỏi tự trả lời (tự suy ngẫm nội tâm)", example: "本当にこの道でいいのか、夜遅くまで自問自答した。" },
      { word: "言語道断・奇想天外", reading: "きそうてんがい", meaning: "Kỳ lạ ngoài sức tưởng tượng, phá cách táo bạo", example: "彼の奇想天外な発想が停滞していた会議を活性化させた。" },
      { word: "電光石火", reading: "でんこうせっか", meaning: "Nhanh như chớp nhoáng", example: "不具合の報告を受けるや否や、電光石火の速さで修正した。" },
      { word: "一念発起", reading: "いちねんほっき", meaning: "Hạ quyết tâm lớn bắt đầu một bước ngoặt mới", example: "30歳を前に一念発起して4か国語の同時習得に挑んだ。" },
      { word: "孤軍奮闘", reading: "こぐんふんとう", meaning: "Đơn thương độc mã chiến đấu hết mình không ai trợ giúp", example: "人手不足の支店で、彼女がたった一人で孤軍奮闘している。" },
      { word: "不言実行", reading: "ふげんじっこう", meaning: "Không nói nhiều mà âm thầm làm cho ra kết quả", example: "口先だけでなく不言実行を貫く彼の姿は信頼できる。" },
      { word: "有言実行", reading: "ゆうげんじっこう", meaning: "Nói được làm được (tuyên bố mục tiêu rồi thực hiện bằng được)", example: "周囲に合格を宣言し、見事に有言実行してみせた。" },
      { word: "右往左往", reading: "うおうさおう", meaning: "Chạy ngược chạy xuôi tán loạn mất phương hướng", example: "突然のシステムダウンに現場の担当者が右往左往した。" },
      { word: "諸行無常", reading: "しょぎょうむじょう", meaning: "Vạn vật vô thường (mọi thứ luôn đổi thay không ngừng)", example: "栄華を誇った大企業も時代と共に変わる、まさに諸行無常だ。" }
    ],
    grammar: [
      "Cặp đối lập rất hay gặp trong phỏng vấn/đọc hiểu Nhật Bản: 不言実行 (không nói mà làm) vs 有言実行 (nói được làm được).",
      "～ならでは / ～に至っては / ～の極み (ôn kết hợp với 適材適所・一念発起)."
    ],
    practice: [
      { q: "Chọn tứ tự thục ngữ đúng: '自分の強みを活かせる部署へ配属され、（　　）の人事だと評価された。' (1) 適材適所 (2) 右往左往 (3) 孤軍奮闘 (4) 自問自答", a: "(1) 適材適所 (đúng người đúng việc)." },
      { q: "Phân biệt '有言実行' và '不言実行'.", a: "有言実行 = nói ra rồi làm đúng như lời nói; 不言実行 = không nói phô trương mà lặng lẽ làm thành công." }
    ],
    matrix4: [
      { kr: "적재적소 (適材適所)", zh: "人尽其才", en: "right person in the right place", ja: "適材適所 (てきざいてきしょ)" },
      { kr: "우왕좌왕 (右往左往)", zh: "手足无措 / 乱作一团", en: "run around in confusion", ja: "右往左往 (うおうさおう)" },
      { kr: "고군분투 (孤軍奮闘)", zh: "孤军奋战", en: "fight a lone battle", ja: "孤軍奮闘 (こぐんふんとう)" }
    ]
  },
  {
    id: "ja-2027-03-14",
    date: "2027-03-14",
    session: 91,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Tổng ôn Tuần 2 Tháng 3 (520 mục N1) & Bẫy Kanji khó",
    summary: "Chốt 40 mục N1 Tuần 2 (Quán dụng ngữ 4, Truyền thông, Tính từ Na 2, Tứ tự thục ngữ 4) — còn đúng 80 mục là hoàn tất Chặng 1!",
    vocab: [],
    grammar: [
      "Kiểm tra nhanh 6 chữ Kanji đọc khó Tuần 2: 莫大 (ばくだい), 些細 (ささい), 精緻 (せいち), 真摯 (しんし), 憶測 (おくそく), 信憑性 (しんぴょうせい).",
      "Mở tab Flashcard nhánh Nhật quét lại 40 mục Tuần 2 trong 8 phút."
    ],
    practice: [
      { q: "Hoàn thành câu: '周囲に2027年の目標を宣言し、見事に（　　）を果たした。' (nói được làm được)", a: "有言実行 (ゆうげんじっこう)." },
      { q: "Chọn từ trái nghĩa của '華美な服装':", a: "簡素な服装 (hoặc 地味な服装)." }
    ],
    matrix4: [
      { kr: "유언실행 (有言實行)", zh: "言出必行", en: "walk the talk", ja: "有言実行 (ゆうげんじっこう)" },
      { kr: "의연하게", zh: "毅然决然", en: "resolutely", ja: "毅然とした (きぜん)" }
    ]
  },
  {
    id: "ja-2027-03-15",
    date: "2027-03-15",
    session: 92,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Từ vựng Đô thị, Dân số & Chính sách phúc lợi N1",
    summary: "Nạp 10 từ vựng xã hội Nhật Bản hiện đại (già hóa dân số, thiếu nhân lực, địa phương hóa) — đề tài số 1 của JLPT N1.",
    vocab: [
      { word: "過疎化", reading: "かそか", meaning: "Tình trạng thưa dân dần (ở vùng nông thôn)", example: "若者の流出に伴い、山間部の過疎化が深刻だ。" },
      { word: "一極集中", reading: "いっきょくしゅうちゅう", meaning: "Tập trung cực độ vào một cực duy nhất (Tokyo)", example: "東京への人口一極集中を是正する地方創生策が進む。" },
      { word: "少子高齢化", reading: "しょうしこうれいか", meaning: "Già hóa dân số và giảm tỷ lệ sinh", example: "少子高齢化により社会保障費の負担が増大している。" },
      { word: "社会保障", reading: "しゃかいほしょう", meaning: "An sinh xã hội (lương hưu, y tế, phúc lợi)", example: "持続可能な社会保障制度の設計が急務となっている。" },
      { word: "格差", reading: "かくさ", meaning: "Khoảng cách chênh lệch (giàu nghèo/vùng miền)", example: "都市部と地方の所得格差を縮小する施策が求められる。" },
      { word: "貧困", reading: "ひんこん", meaning: "Sự nghèo đói", example: "子供の貧困問題を解決するため学習支援を拡充した。" },
      { word: "就労", reading: "しゅうろう", meaning: "Việc làm, tham gia lao động", example: "シニア世代や外国人材の就労環境を整備する。" },
      { word: "定住", reading: "ていじゅう", meaning: "Định cư lâu dài", example: "リモートワークの普及で地方へ定住する人が増えた。" },
      { word: "自治体", reading: "じちたい", meaning: "Chính quyền địa phương (tỉnh/thành phố)", example: "各自治体が独自の移住支援金制度を設けている。" },
      { word: "共生社会", reading: "きょうせいしゃかい", meaning: "Xã hội cộng sinh (đa văn hóa, mọi người cùng chung sống)", example: "多様な背景を持つ人々が互いを認め合う共生社会を目指す。" }
    ],
    grammar: [
      "～に伴う / ～に伴って (Đi kèm theo sự biến đổi A thì B cũng thay đổi tương ứng — văn viết N1). VD: 少子高齢化に伴い、労働力不足が顕在化している。",
      "Cụm báo chí xã hội Nhật: 地方創生 (chấn hưng địa phương), 一極集中 (tập trung một cực), 急務となっている (đang trở thành nhiệm vụ cấp bách)."
    ],
    practice: [
      { q: "Chọn từ đúng: '東京への人口（　　）を緩和するため、本社機能を地方へ移す企業もある。' (1) 一極集中 (2) 過疎化 (3) 貧困 (4) 定住", a: "(1) 一極集中 (tập trung cực độ về một điểm)." },
      { q: "Cách đọc chuẩn của '過疎化' và '地方自治体' là gì?", a: "かそか / ちほうじちたい." }
    ],
    matrix4: [
      { kr: "저출산 고령화", zh: "少子老龄化", en: "aging population & low birthrate", ja: "少子高齢化" },
      { kr: "사회보장 (社會保障)", zh: "社会保障", en: "social security", ja: "社会保障 (しゃかいほしょう)" },
      { kr: "격차 (隔差)", zh: "差距 (chājù)", en: "disparity / gap", ja: "格差 (かくさ)" }
    ]
  },
  {
    id: "ja-2027-03-16",
    date: "2027-03-16",
    session: 93,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Drill Thứ Ba: Đọc hiểu so sánh 2 bài (Mondai 11) — Chủ đề Xã hội",
    summary: "Luyện xử lý dạng đề so sánh quan điểm A–B về chính sách đô thị/lao động trong đúng 6 phút.",
    vocab: [],
    grammar: [
      "Mẹo đọc Mondai 11 nhanh và chuẩn xác: Gạch chân ngay các cụm thể hiện giải pháp của tác giả A (VD: 自治体の支援が必要) và tác giả B (VD: 企業側の意識改革が先決) → trả lời ngay câu 1 (Điểm giống) và câu 2 (Điểm khác).",
      "Ôn lại mẫu ～に伴い và 10 từ xã hội Buổi 92."
    ],
    practice: [
      { q: "Trong câu '人口減少に伴い、空き家問題が深刻化している', mẫu 'に伴い' mang nghĩa gì?", a: "Đi kèm theo / Cùng với sự sụt giảm dân số (2 sự biến đổi diễn ra song hành)." },
      { q: "Nghĩa của '急務となっている' là gì?", a: "Đang trở thành nhiệm vụ cấp bách cần giải quyết ngay." }
    ],
    matrix4: [
      { kr: "시급한 과제", zh: "当务之急", en: "urgent task", ja: "急務 (きゅうむ)" },
      { kr: "공생 사회", zh: "共生社会", en: "inclusive/coexisting society", ja: "共生社会" }
    ]
  },
  {
    id: "ja-2027-03-17",
    date: "2027-03-17",
    session: 94,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Từ láy tượng thanh/tượng hình (オノマトペ) N1 (Phần 3)",
    summary: "Nạp 10 từ láy sắc nét tiếp theo giúp nghe bắt trọn cảm xúc nhân vật trong phần Nghe hiểu N1.",
    vocab: [
      { word: "うとうとと", reading: "utoutoto", meaning: "Ngủ gật gà gật, lim dim thiu thiu ngủ", example: "暖かい電車に揺られて、ついウトウトしてしまった。" },
      { word: "くよくよと", reading: "kuyokuyoto", meaning: "Cứ dằn vặt lo nghĩ mãi chuyện đã qua", example: "終わった失敗をいつまでもくよくよ悩んでも仕方ない。" },
      { word: "ひそひそと", reading: "hisohisoto", meaning: "Thì thầm to nhỏ (không muốn ai nghe thấy)", example: "会議の途中で隣の人とひそひそ話すのはマナー違反だ。" },
      { word: "しみじみと", reading: "shimijimito", meaning: "Thấm thía sâu sắc từ tận đáy lòng", example: "合格通知を見て、1年間の努力の重みをしみじみ感じた。" },
      { word: "きょろきょろと", reading: "kyorokyoroto", meaning: "Nhìn ngó dáo dác xung quanh", example: "初めての駅で出口が分からずきょろきょろ見回した。" },
      { word: "すっぱりと", reading: "supparito", meaning: "Dứt khoát cắt đứt hoàn toàn không lưu luyến (bỏ thói quen xấu)", example: "健康のため、夜更かしする習慣をすっぱりやめた。" },
      { word: "こつこつと", reading: "kotsukotsuto", meaning: "Cần mẫn từng chút một bền bỉ mỗi ngày", example: "毎日こつこつ積み上げた語彙力が本番で最大の武器になる。" },
      { word: "ばったりと", reading: "battarito", meaning: "Tình cờ chạm mặt bất ngờ / Đột ngột dừng hẳn", example: "出張先の空港で大学時代の恩師にばったり出会った。" },
      { word: "ずばりと", reading: "zubarito", meaning: "Nói thẳng trúng tim đen, trúng phóc bản chất", example: "コンサルタントが経営課題の本質をずばりと指摘した。" },
      { word: "さっぱりと", reading: "sapparito", meaning: "Sảng khoái nhẹ nhàng / Thanh đạm / Hoàn toàn không (+ phủ định)", example: "専門用語が多すぎて、この論文はさっぱり分からない。" }
    ],
    grammar: [
      "Phân biệt 2 nghĩa của さっぱり: (1) Khẳng định = thanh đạm, sảng khoái (さっぱりした味 / 気分がさっぱりした); (2) Phủ định = hoàn toàn không (さっぱり分からない = とんと分からない).",
      "Từ láy mô tả tinh thần học tập chuẩn Nhật: こつこつと積み上げる (tích lũy bền bỉ từng ngày), しみじみ感じる (cảm nhận thấm thía)."
    ],
    practice: [
      { q: "Chọn từ láy đúng: '過去のミスをいつまでも（　　）考えず、次に活かそう。' (1) くよくよ (2) こつこつ (3) ずばり (4) ばったり", a: "(1) くよくよ (dằn vặt lo nghĩ mãi chuyện cũ)." },
      { q: "Giải thích 2 nghĩa của 'さっぱり' trong: (A) さっぱりしたスープ vs (B) 意味がさっぱり分からない。", a: "(A) Súp có vị thanh đạm / (B) Hoàn toàn không hiểu nghĩa." }
    ],
    matrix4: [
      { kr: "꾸준히 / 차곡차곡", zh: "踏踏实实 / 一点一滴", en: "steadily / diligently", ja: "こつこつと" },
      { kr: "절실히 / 깊이", zh: "深切地 (shēnqiè)", en: "deeply / keenly", ja: "しみじみと" },
      { kr: "정곡을 찔러", zh: "一针见血", en: "point-blank / spot-on", ja: "ずばりと" }
    ]
  },
  {
    id: "ja-2027-03-18",
    date: "2027-03-18",
    session: 95,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Drill Thứ Năm: Ngữ pháp văn viết ～ずにはおかない / ～ないではおかない",
    summary: "Củng cố 10 từ láy Buổi 94 và nắm chắc mẫu ngữ pháp nhấn mạnh kết quả tất yếu ～ずにはおかない.",
    vocab: [],
    grammar: [
      "～ずにはおかない / ～ないではおかない: (1) Nhất định sẽ khiến người ta phải cảm thấy (tác động mạnh mẽ tự nhiên: 見る者を感動させずにはおかない); (2) Quyết tâm nhất định sẽ làm cho bằng được (必ずやり遂げずにはおかない).",
      "Phân biệt với ～ずにはいられない (bản thân người nói không kìm được cảm xúc/hành động: 笑わずにはいられない)."
    ],
    practice: [
      { q: "Chọn mẫu đúng: '彼女の迫力ある演奏は、聴く人の心を（　　）。' (1) 揺さぶらずにはおかない (2) 揺さぶるにはあたらない", a: "(1) 揺さぶらずにはおかない (chắc chắn lay động trái tim người nghe)." },
      { q: "Điền từ láy thích hợp: '長年の悪習慣を（　　）断ち切った。' (cắt đứt dứt khoát)", a: "すっぱりと." }
    ],
    matrix4: [
      { kr: "~하지 않을 수 없게 하다", zh: "必然令人…", en: "bound to make one...", ja: "〜ずにはおかない" },
      { kr: "단호히 끊다", zh: "干脆戒掉", en: "quit cold turkey", ja: "すっぱりやめる" }
    ]
  },
  {
    id: "ja-2027-03-19",
    date: "2027-03-19",
    session: 96,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Động từ thuần Nhật N1 (Phần 3) — Giao tiếp & Tương tác tinh tế",
    summary: "Nạp 10 động từ thuần Nhật (Wago) có nghĩa ẩn sâu hay làm bẫy ở Mondai 1 và Mondai 4 JLPT N1.",
    vocab: [
      { word: "諭す", reading: "さとす", meaning: "Khuyên nhủ ôn tồn, chỉ bảo cho hiểu lẽ phải", example: "先輩は落ち込む後輩を優しく諭して励ました。" },
      { word: "嗜める・窘める", reading: "たしなめる", meaning: "Nhắc nhở răn đe nhẹ nhàng (khi ai đó thất lễ/quá lời)", example: "感情的になった同僚を上司が静かに窘めた。" },
      { word: "煽る", reading: "あおる", meaning: "Kích động, thổi phồng (lo âu/cạnh tranh/ngọn lửa)", example: "過度な不安を煽るような見出しは控えるべきだ。" },
      { word: "蔑ろにする", reading: "ないがしろにする", meaning: "Xem nhẹ, coi thường, bỏ bê (quyền lợi/cơ bản)", example: "目先の利益を追って基本の品質を蔑ろにしてはならない。" },
      { word: "疎んじる", reading: "うとんじる", meaning: "Xa lánh, ghẻ lạnh, coi nhẹ", example: "周囲と協調せず、次第に仲間から疎んじられた。" },
      { word: "労る", reading: "いたわる", meaning: "Chăm sóc ân cần, quan tâm dịu dàng (người mệt/lớn tuổi)", example: "長旅で疲れた両親の体を優しく労った。" },
      { word: "慈しむ", reading: "いつくしむ", meaning: "Yêu thương nâng niu trân quý (con cái/thiên nhiên)", example: "四季の移ろいと小さな命を慈しむ心を忘れない。" },
      { word: "捗る", reading: "はかどる", meaning: "Tiến triển nhanh chóng trôi chảy (công việc/học tập)", example: "スマホを別室に置いたら、驚くほど勉強が捗った。" },
      { word: "滞る・嵩む", reading: "かさむ", meaning: "Chồng chất tăng lên nhiều (chi phí/hành lý)", example: "仕様変更が重なり、当初より開発費が大きく嵩んだ。" },
      { word: "凌ぐ・遜色ない", reading: "そんしょくない", meaning: "Không hề thua kém (so với hàng đầu/đối thủ)", example: "新製品の性能は世界トップブランドと比べても遜色ない。" }
    ],
    grammar: [
      "Bẫy đọc Kanji siêu hay thi Mondai 1: 捗る (はかどる), 嵩む (かさむ), 諭す (さとす), 蔑ろにする (ないがしろにする), 慈しむ (いつくしむ), 遜色ない (そんしょくない).",
      "Phân biệt 労う (ねぎらう — ghi nhận công lao vất vả sau khi làm xong) vs 労る (いたわる — chăm sóc dịu dàng người yếu/mệt)."
    ],
    practice: [
      { q: "Chọn động từ đúng: '静かな図書館だと作業がとても（　　）。' (1) 捗る (2) 嵩む (3) 煽る (4) 諭す", a: "(1) 捗る (はかどる — công việc tiến triển nhanh trôi chảy)." },
      { q: "Cách đọc chuẩn của '経費が嵩む' và '品質を蔑ろにする' là gì?", a: "けいひがかさむ / ひんしつをないがしろにする." }
    ],
    matrix4: [
      { kr: "진척되다 / 술술 풀리다", zh: "进展顺利 (jìnzhǎn)", en: "make good progress", ja: "捗る (はかどる)" },
      { kr: "비용이 불어나다", zh: "费用累积增加", en: "pile up / mount up", ja: "嵩む (かさむ)" },
      { kr: "손색이 없다 (遜色)", zh: "毫不逊色 (xùnsè)", en: "compare favorably with", ja: "遜色ない (そんしょくない)" }
    ]
  },
  {
    id: "ja-2027-03-20",
    date: "2027-03-20",
    session: 97,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Cặp từ gần nghĩa dễ nhầm N1 (Phần 4) — Chính xác tuyệt đối Mondai 2–4",
    summary: "Nạp 10 từ N1 chuyên bẫy ngữ cảnh để bảo vệ điểm tuyệt đối phần Kiến thức ngôn ngữ (chạm mốc 560 mục!).",
    vocab: [
      { word: "緻密・厳格な", reading: "げんかくな", meaning: "Nghiêm khắc, chặt chẽ tuyệt đối (tiêu chuẩn/kiểm tra)", example: "食品衛生法に基づく厳格な品質検査をクリアした。" },
      { word: "緩やかな", reading: "ゆるやかな", meaning: "Thoai thoải, từ từ nhẹ nhàng (đà tăng/dốc/quy định)", example: "国内経済は緩やかな回復基調を維持している。" },
      { word: "急激な", reading: "きゅうげきな", meaning: "Đột ngột, dốc đứng (trái với 緩やかな)", example: "急激な気温低下により体調を崩す人が増えた。" },
      { word: "暫定・恒常的", reading: "こうじょうてき", meaning: "Thường trực, diễn ra liên tục như thường lệ", example: "恒常的な残業を減らすため業務プロセスを見直す。" },
      { word: "一過性", reading: "いっかせい", meaning: "Nhất thời, thoáng qua rồi tắt (trào lưu/lạm phát)", example: "このブームが一過性で終わらぬよう定番化を図る。" },
      { word: "実態", reading: "じったい", meaning: "Thực trạng, tình hình thực tế ẩn bên trong", example: "アンケートだけでなく現場を訪問して実態を把握する。" },
      { word: "建前", reading: "たてまえ", meaning: "Bề ngoài nguyên tắc xã giao (trái với 本音)", example: "建前だけでなく、現場の本音を率直に聞かせてほしい。" },
      { word: "本音", reading: "ほんね", meaning: "Tiếng lòng thật sự, ý nghĩ thật bên trong", example: "信頼関係ができて初めて相手の本音を引き出せる。" },
      { word: "前例", reading: "ぜんれい", meaning: "Tiền lệ trước đó (前例のない = chưa từng có)", example: "前例にとらわれず、今の時代に合う解決策を選ぶ。" },
      { word: "例外", reading: "れいがい", meaning: "Ngoại lệ (例外なく = không trừ một ai)", example: "このセキュリティ規則は役員も含め例外なく適用される。" }
    ],
    grammar: [
      "3 cặp trái nghĩa vàng của Đọc hiểu N1: 緩やかな (từ từ) ↔ 急激な (đột ngột); 恒常的 (thường trực) ↔ 一過性 (nhất thời thoáng qua); 建前 (nguyên tắc bề ngoài) ↔ 本音 (suy nghĩ thật).",
      "Cụm collocation kinh tế: 緩やかな回復基調 (đà phục hồi từ từ), 実態を把握する (nắm bắt thực trạng)."
    ],
    practice: [
      { q: "Nối 3 cặp trái nghĩa: 恒常的 ↔ ____ ; 緩やかな ↔ ____ ; 建前 ↔ ____.", a: "一過性 / 急激な / 本音." },
      { q: "Chọn từ đúng: '一時の（　　）な流行に流されず、本質的な価値を磨く。' (nhất thời thoáng qua)", a: "一過性 (いっかせい)." }
    ],
    matrix4: [
      { kr: "일과성 (一過性)", zh: "一时的 / 短暂的", en: "transient / temporary", ja: "一過性 (いっかせい)" },
      { kr: "실태 파악", zh: "掌握实情 (shíqíng)", en: "grasp the actual state", ja: "実態を把握する" },
      { kr: "속마음 / 겉치레", zh: "真心话 / 场面话", en: "true feelings / facade", ja: "本音 / 建前" }
    ]
  },
  {
    id: "ja-2027-03-21",
    date: "2027-03-21",
    session: 98,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Tổng ôn Tuần 3 Tháng 3 (560 mục N1) — Chỉ còn 40 mục chốt Chặng 1!",
    summary: "Chốt 40 mục N1 Tuần 3 (Xã hội Nhật, Từ láy 3, Động từ thuần Nhật 3, Cặp từ đối lập) — đạt 93,3% Chặng 1!",
    vocab: [],
    grammar: [
      "Rà soát ngữ pháp Tuần 3: ～に伴い, ～ずにはおかない vs ～ずにはいられない.",
      "Tự kiểm tra 6 chữ đọc khó: 過疎化 (かそか), 捗る (はかどる), 嵩む (かさむ), 蔑ろ (ないがしろ), 遜色 (そんしょく), 一過性 (いっかせい)."
    ],
    practice: [
      { q: "Điền vào chỗ trống: 'ネット環境が整ったおかげで、在宅での作業がぐんと（　　）。' (tiến triển rất nhanh)", a: "捗った (はかどった)." },
      { q: "Phân biệt '本音' và '建前' trong văn hóa giao tiếp Nhật Bản.", a: "建前 = lời nói/nguyên tắc lịch sự xã giao bề ngoài; 本音 = cảm nghĩ thật sự sâu bên trong." }
    ],
    matrix4: [
      { kr: "완만한 회복", zh: "温和复苏 (fùsū)", en: "gradual recovery", ja: "緩やかな回復" },
      { kr: "항상적 (恒常的)", zh: "常态化 (chángtài)", en: "constant / perpetual", ja: "恒常的 (こうじょうてき)" }
    ]
  },
  {
    id: "ja-2027-03-22",
    date: "2027-03-22",
    session: 99,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Từ vựng Nghệ thuật lập luận & Nghiên cứu học thuật N1",
    summary: "Nạp 10 từ vựng nghị luận học thuật giúp giải mượt nhóm bài đọc bình luận khó nhất (Mondai 10) JLPT N1.",
    vocab: [
      { word: "仮説", reading: "かせつ", meaning: "Giả thuyết khoa học", example: "データをもとに立てた仮説を現場実験で検証する。" },
      { word: "論拠", reading: "ろんきょ", meaning: "Luận cứ, cơ sở lập luận", example: "主張を通すには客観的で説得力のある論拠が必要だ。" },
      { word: "矛盾", reading: "むじゅん", meaning: "Sự mâu thuẫn tự phủ định nhau", example: "発言の前半と後半で主張が完全に矛盾している。" },
      { word: "帰結", reading: "きけつ", meaning: "Kết cục tất yếu (logic/lịch sử)", example: "準備不足による失敗は当然の帰結と言わざるを得ない。" },
      { word: "前提", reading: "ぜんてい", meaning: "Tiền đề (～を前提として)", example: "相互信頼を大前提として業務提携を進める。" },
      { word: "逆説的", reading: "ぎゃくせつてき", meaning: "Mang tính nghịch lý (tưởng ngược đời nhưng lại đúng)", example: "急がば回れとは、実に逆説的ながら真理を突いた言葉だ。" },
      { word: "盲目的", reading: "もうもくてき", meaning: "Mù quáng (tin theo mà không tự kiểm chứng)", example: "ネットの評判を盲目的に信じるのは危険だ。" },
      { word: "多角的", reading: "たかくてき", meaning: "Đa chiều, nhiều góc độ", example: "一つの問題を一面でなく多角的に分析する習慣をつける。" },
      { word: "体系的", reading: "たいけいてき", meaning: "Có hệ thống bài bản", example: "語彙を分野別に体系的に整理すると記憶に定着しやすい。" },
      { word: "精査する", reading: "せいさする", meaning: "Rà soát thẩm định cực kỳ kỹ lưỡng", example: "契約書に不利な条項がないか法務部が精査している。" }
    ],
    grammar: [
      "～ざるを得ない (Đành phải, không thể không làm — gắn sau thể ない bỏ ない; する→せざるを得ない). VD: 当然の帰結と言わざるを得ない.",
      "Cụm lập luận vàng: 多角的に分析する (phân tích đa chiều), 体系的に学ぶ (học có hệ thống), 細部まで精査する (thẩm định kỹ tới từng chi tiết)."
    ],
    practice: [
      { q: "Chia '変更する + ざるを得ない' đúng chuẩn ngữ pháp N1:", a: "変更せざるを得ない (する → せざるを得ない)." },
      { q: "Chọn từ đúng: '物事を（　　）な視点から捉え直すことで新しい発見がある。' (1) 多角的 (2) 盲目的 (3) 矛盾 (4) 帰結", a: "(1) 多角的 (đa chiều)." }
    ],
    matrix4: [
      { kr: "논거 (論據)", zh: "论据 (lùnjù)", en: "grounds / basis of argument", ja: "論拠 (ろんきょ)" },
      { kr: "다각적 (多角的)", zh: "多角度 (duōjiǎodù)", en: "multifaceted", ja: "多角的 (たかくてき)" },
      { kr: "정밀 조사", zh: "详细审查 (shěnchá)", en: "scrutinize", ja: "精査する (せいさ)" }
    ]
  },
  {
    id: "ja-2027-03-23",
    date: "2027-03-23",
    session: 100,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "BUỔI SỐ 100 — Tổng duyệt Ngữ pháp N1 (Mondai 5–7) & Mốc 570 mục",
    summary: "Kỷ niệm Buổi 100 nhánh Tiếng Nhật! Hệ thống hóa 25 mẫu ngữ pháp N1 cốt lõi đã học từ Tháng 12 đến nay.",
    vocab: [],
    grammar: [
      "Bảng kiểm tra nhanh 10 mẫu ngữ pháp N1 tần suất cao nhất đề thi thật: ～を踏まえて, ～を余儀なくされる, ～にほかならない, ～をもってしても, ～と相まって, ～や否や, ～をものともせず, ～きらいがある, ～に留まらず, ～ずにはおかない.",
      "Tự bấm giờ 15 phút làm 20 câu Mondai 5–6–7 trong kho Drills Tiếng Nhật (tab Đề thi thử & Drills)."
    ],
    practice: [
      { q: "Chọn mẫu ngữ pháp đúng: 'データに明らかな不備があるため、再調査（　　）。' (1) せざるを得ない (2) すべく (3) たりともない", a: "(1) せざるを得ない (buộc phải điều tra lại)." },
      { q: "Nghĩa của '逆説的だが真実だ' là gì?", a: "Nghe có vẻ nghịch lý nhưng lại là sự thật." }
    ],
    matrix4: [
      { kr: "역설적 (逆說的)", zh: "悖论的 / 看似矛盾", en: "paradoxical", ja: "逆説的 (ぎゃくせつてき)" },
      { kr: "체계화 (體系化)", zh: "系统化 (xìtǒnghuà)", en: "systematize", ja: "体系化 (たいけいか)" }
    ]
  },
  {
    id: "ja-2027-03-24",
    date: "2027-03-24",
    session: 101,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Từ vựng Nghiệp vụ dự án, Rủi ro & Đánh giá hiệu suất N1",
    summary: "Nạp 10 từ quản trị dự án thực chiến trong doanh nghiệp Nhật Bản (thường xuyên gặp ở bài đọc thông tin & nghe hiểu công sở).",
    vocab: [
      { word: "進捗", reading: "しんちょく", meaning: "Tiến độ công việc (進捗状況)", example: "週次ミーティングで各タスクの進捗状況を共有する。" },
      { word: "納期", reading: "のうき", meaning: "Thời hạn giao hàng / Bàn giao", example: "突発的なトラブルがあったが、何とか納期に間に合わせた。" },
      { word: "稟議", reading: "りんぎ", meaning: "Quy trình trình duyệt nội bộ theo từng cấp (đặc trưng công ty Nhật)", example: "新規ツール導入の稟議書がようやく承認された。" },
      { word: "前倒し", reading: "まえだおし", meaning: "Đẩy sớm tiến độ lên trước kế hoạch", example: "リスクを避けるため、テスト日程を1週間前倒しした。" },
      { word: "後ろ倒し", reading: "うしろだおし", meaning: "Lùi lịch trình sang muộn hơn (trái với 前倒し)", example: "仕様追加により、公開日が来月へ後ろ倒しになった。" },
      { word: "ボトルネック", reading: "botorunekku", meaning: "Nút thắt cổ chai (điểm nghẽn tiến độ)", example: "承認プロセスのボトルネックを解消して速度を上げた。" },
      { word: "見通し", reading: "みとおし", meaning: "Triển vọng, dự báo tình hình sắp tới", example: "来期の売上見通しについて慎重に試算している。" },
      { word: "採択する", reading: "さいたくする", meaning: "Chấp thuận chọn dùng (phương án/nghị quyết/đề tài)", example: "審査委員会で私たちの研究計画が無事に採択された。" },
      { word: "周知する", reading: "しゅうちする", meaning: "Phổ biến rộng rãi cho toàn thể mọi người biết", example: "新しい防災マニュアルを全社員へ徹底的に周知する。" },
      { word: "是正措置", reading: "ぜせいそち", meaning: "Biện pháp khắc phục chỉnh sửa sai sót", example: "監査の指摘事項に対して速やかに是正措置を講じた。" }
    ],
    grammar: [
      "Cặp từ quản trị tiến độ cực thông dụng tại công ty Nhật: 前倒し (đẩy sớm lên) ↔ 後ろ倒し (lùi muộn lại).",
      "Bẫy đọc Kanji công sở: 進捗 (しんちょく — hay bị đọc nhầm thành しんぽ), 稟議 (りんぎ)."
    ],
    practice: [
      { q: "Ghi cách đọc chuẩn của '進捗状況' và '稟議書':", a: "しんちょくじょうきょう / りんぎしょ." },
      { q: "Nối cặp trái nghĩa: 前倒し ↔ ____.", a: "後ろ倒し (うしろだおし — lùi lịch lại)." }
    ],
    matrix4: [
      { kr: "진척 (進陟)", zh: "进展 / 进度", en: "progress", ja: "進捗 (しんちょく)" },
      { kr: "납기 (納期)", zh: "交货期 (jiāohuòqī)", en: "delivery deadline", ja: "納期 (のうき)" },
      { kr: "앞당기다", zh: "提前 (tíqián)", en: "move up (schedule)", ja: "前倒し (まえだおし)" }
    ]
  },
  {
    id: "ja-2027-03-25",
    date: "2027-03-25",
    session: 102,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Drill Thứ Năm: Đọc hiểu thực chiến & Tốc độ xử lý đề N1",
    summary: "Luyện kỹ năng kiểm soát thời gian cho phần Đọc hiểu JLPT N1 (110 phút chung cho Ngôn ngữ + Đọc hiểu).",
    vocab: [],
    grammar: [
      "Công thức phân bổ vàng 110 phút phần Đọc & Ngôn ngữ N1: Kiến thức ngôn ngữ (30–35 phút) + Đọc ngắn Mondai 8 (10 phút) + Đọc trung bình Mondai 9 (20 phút) + Đọc dài Mondai 10 (15 phút) + So sánh A–B Mondai 11 (10 phút) + Tra cứu Mondai 12 (8 phút) + Soát lại (7 phút).",
      "Ôn lại 10 từ nghiệp vụ Buổi 101: 進捗, 納期, 稟議, 前倒し, 後ろ倒し, 採択, 周知."
    ],
    practice: [
      { q: "Nghĩa của '社内全体に周知徹底する' là gì?", a: "Phổ biến rộng rãi và triệt để đến toàn bộ nội bộ công ty." },
      { q: "Trong đề JLPT N1, bài đọc nào nên ưu tiên làm chắc điểm trước nếu còn ít thời gian?", a: "Mondai 12 (Tra cứu thông tin — chỉ cần scan bảng/điều kiện, rất dễ lấy điểm tuyệt đối) và Mondai 8 (Đoạn ngắn)." }
    ],
    matrix4: [
      { kr: "주지시키다 (周知)", zh: "周知 / 广泛告知", en: "make widely known", ja: "周知する (しゅうち)" },
      { kr: "채택하다 (採擇)", zh: "采纳 (cǎinà)", en: "adopt (a proposal)", ja: "採択する (さいたく)" }
    ]
  },
  {
    id: "ja-2027-03-26",
    date: "2027-03-26",
    session: 103,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Biểu hiện nâng cao từ Văn học & Triết lý đời sống N1",
    summary: "Nạp 10 từ vựng giàu sức gợi hình/gợi cảm thường xuất hiện ở bài tùy bút và tiểu thuyết ngắn JLPT N1.",
    vocab: [
      { word: "佇む", reading: "たたずむ", meaning: "Đứng lặng yên một lúc (nhìn ngắm/suy tư)", example: "夕暮れの海辺にしばらく佇み、波の音に耳を傾けた。" },
      { word: "滲む", reading: "にじむ", meaning: "Loang ra (mực/nước mắt) / Toát lên (nhân cách/cảm xúc)", example: "彼女の丁寧な言葉遣いには誠実な人柄が滲み出ている。" },
      { word: "揺らぐ", reading: "ゆらぐ", meaning: "Lung lay, dao động (niềm tin/nền tảng)", example: "どれほど批判されても、彼の信念は微塵も揺らがなかった。" },
      { word: "培う・宿る", reading: "やどる", meaning: "Ẩn chứa, ngự trị bên trong (tâm hồn/sức sống)", example: "細部にまでこだわった作品には職人の魂が宿っている。" },
      { word: "燻る・煌めく", reading: "きらめく", meaning: "Lấp lánh, tỏa sáng rực rỡ", example: "夜の湾岸に街の明かりが宝石のように煌めいている。" },
      { word: "憂う", reading: "うれう", meaning: "Lo âu, ưu tư sâu sắc (cho tương lai/đất nước)", example: "伝統文化の担い手不足を深く憂う声が高まっている。" },
      { word: "湛える", reading: "たたえる", meaning: "Đầy ắp (nước hồ) / Nở (nụ cười dịu dàng trên môi)", example: "彼女は穏やかな笑みを湛えながら静かに頷いた。" },
      { word: "辿る", reading: "たどる", meaning: "Lần theo dấu vết, trải qua (lịch sử/con đường)", example: "古い記録を辿りながら、町の成り立ちを調査した。" },
      { word: "紡ぐ・噛み締める", reading: "かみしめる", meaning: "Nghiền ngẫm thấm thía (niềm vui/lời khuyên/hương vị)", example: "目標を達成した喜びを静かに噛み締めた。" },
      { word: "俯く", reading: "うつむく", meaning: "Cúi gằm mặt xuống (vì ngại/buồn)", example: "失敗を責められて俯いていたが、すぐに顔を上げた。" }
    ],
    grammar: [
      "Bẫy đọc Kanji văn học N1 (Mondai 1): 佇む (たたずむ), 滲む (にじむ), 憂う (うれう), 湛える (たたえる), 辿る (たどる), 俯く (うつむく).",
      "Cụm hay dùng: 喜びを噛み締める (thấm thía niềm vui), 人柄が滲み出る (nhân cách toát ra tự nhiên), 微塵も揺らがない (không hề lung lay dù chỉ một hạt bụi)."
    ],
    practice: [
      { q: "Ghi cách đọc Hiragana của 4 động từ sau: 佇む, 滲む, 辿る, 俯く.", a: "たたずむ / にじむ / たどる / うつむく." },
      { q: "Chọn động từ thích hợp: '歴史の足跡を（　　）。' (lần theo dấu chân lịch sử)", a: "辿る (たどる)." }
    ],
    matrix4: [
      { kr: "배어 나오다", zh: "流露出来 (liúlù)", en: "exude / shine through", ja: "滲み出る (にじみでる)" },
      { kr: "흔들리다", zh: "动摇 (dòngyáo)", en: "waver / be shaken", ja: "揺らぐ (ゆらぐ)" },
      { kr: "되새기다", zh: "细细品味 (pǐnwèi)", en: "savor / reflect deeply", ja: "噛み締める (かみしめる)" }
    ]
  },
  {
    id: "ja-2027-03-27",
    date: "2027-03-27",
    session: 104,
    type: "new",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "CÁN MỐC 600 MỤC — HOÀN TẤT CHẶNG 1 JLPT N1!",
    summary: "Chính thức hoàn thành 100% Chặng 1 (đạt đúng 600/1.800 mục N1) với 10 danh từ/biểu đạt tổng kết sắc nét!",
    vocab: [
      { word: "真価", reading: "しんか", meaning: "Giá trị đích thực (真価が問われる)", example: "困難な状況に直面した時こそ、その人の真価が問われる。" },
      { word: "醍醐味・本領", reading: "ほんりょう", meaning: "Sở trường thực lực vốn có (本領を発揮する)", example: "国際会議の場で彼女は通訳としての本領を発揮した。" },
      { word: "飛躍的", reading: "ひやくてき", meaning: "Mang tính nhảy vọt vượt bậc", example: "基礎が固まると読解スピードが飛躍的に向上する。" },
      { word: "揺るぎない", reading: "ゆるぎない", meaning: "Vững chắc không gì lay chuyển nổi", example: "毎日継続した事実が揺るぎない自信の源になる。" },
      { word: "盤石", reading: "ばんじゃく", meaning: "Vững như bàn thạch (nền tảng/thể chế)", example: "第1フェーズを終え、N1合格への盤石な土台ができた。" },
      { word: "研鑽", reading: "けんさん", meaning: "Sự mài giũa học hỏi không ngừng (研鑽を積む)", example: "プロとして常に最新の知識を吸収し研鑽を積む。" },
      { word: "邁進・精進", reading: "しょうじん", meaning: "Tinh tấn nỗ lực hết mình tu dưỡng chuyên môn", example: "今後も現状に満足せず、さらなる高みを目指し精進します。" },
      { word: "矜持", reading: "きょうじ", meaning: "Niềm tự hào và tự trọng nghề nghiệp", example: "専門職としての矜持を胸に、一つ一つの仕事に向き合う。" },
      { word: "到達点", reading: "とうたつてん", meaning: "Điểm đạt tới, cột mốc chinh phục", example: "600語突破は通過点であり、さらなる到達点を目指す。" },
      { word: "幕開け", reading: "まくあけ", meaning: "Mở màn, khởi đầu cho chặng mới", example: "いよいよ第2フェーズ、実戦演習の幕開けだ。" }
    ],
    grammar: [
      "Cụm collocation đỉnh cao N1: 真価が問われる (giá trị thật được kiểm chứng), 本領を発揮する (phát huy hết sở trường), 研鑽を積む (không ngừng mài giũa), 盤石な土台 (nền tảng vững như bàn thạch).",
      "Chúc mừng bạn chính thức cán mốc 600 mục N1 — hoàn tất trọn vẹn Chặng 1!"
    ],
    practice: [
      { q: "Chọn từ đúng: '本番の舞台でこれまでの練習の成果を出し、（　　）を発揮した。' (1) 本領 (2) 盤石 (3) 幕開け (4) 研鑽", a: "(1) 本領 (ほんりょう — phát huy hết thực lực sở trường)." },
      { q: "Cách đọc chuẩn của '盤石な体制' và '研鑽を積む' là gì?", a: "ばんじゃくなたいせい / けんさんをつむ." }
    ],
    matrix4: [
      { kr: "진가 (眞價)", zh: "真正价值", en: "true worth", ja: "真価 (しんか)" },
      { kr: "반석 (盤石)", zh: "磐石般稳固", en: "rock-solid", ja: "盤石 (ばんじゃく)" },
      { kr: "연찬 / 정진", zh: "刻苦钻研 (zuānyán)", en: "diligent study", ja: "研鑽 (けんさん)" }
    ]
  },
  {
    id: "ja-2027-03-28",
    date: "2027-03-28",
    session: 105,
    type: "review",
    phase: "Chặng 1: N1 Cốt lõi & Sắc thái",
    title: "Tổng duyệt Chặng 1 (600 mục N1) — Làm thử phần Đọc & Ngôn ngữ Đề 02",
    summary: "Đo năng lực thực tế sau khi hoàn tất 600 mục Chặng 1 bằng phần Kiến thức ngôn ngữ + Đọc hiểu của Đề 02 Tiếng Nhật.",
    vocab: [],
    grammar: [
      "Nhiệm vụ Chủ Nhật: Mở tab Đề thi thử → bấm giờ 110 phút làm trọn phần Từ vựng + Ngữ pháp + Đọc hiểu của Đề 02 Tiếng Nhật để kiểm tra bước tiến so với đầu năm.",
      "Ghi nhận điểm từng phần (Mục tiêu N1: tối thiểu >= 19/60 mỗi phần và tổng >= 120–135/180)."
    ],
    practice: [
      { q: "Kiểm tra lại 4 cụm đỉnh cao Buổi 104: '真価が____', '本領を____', '研鑽を____', '盤石な____'.", a: "問われる / 発揮する / 積む / 土台(体制)." },
      { q: "Dịch sang tiếng Nhật dùng '揺るぎない' và '幕開け': 'Hoàn thành 600 mục tạo nền tảng vững chắc, mở màn cho Chặng 2.'", a: "600語の達成が揺るぎない土台となり、第2フェーズの幕開けを迎えた。" }
    ],
    matrix4: [
      { kr: "1단계 완료", zh: "第一阶段圆满完成", en: "Phase 1 milestone", ja: "第1フェーズ達成" },
      { kr: "실력 검증", zh: "实力检验", en: "skill verification", ja: "実力検証" }
    ]
  },
  {
    id: "ja-2027-03-29",
    date: "2027-03-29",
    session: 106,
    type: "new",
    phase: "Chặng 2: Thành ngữ, Kinh tế & Nghiệp vụ N1",
    title: "Mở màn Chặng 2 — Tài chính, Chứng khoán & Kinh tế vĩ mô N1",
    summary: "Chính thức bước vào Chặng 2 (600 → 1.200 mục N1) với 10 thuật ngữ kinh tế – tài chính chuyên sâu của báo Nikkei và JLPT N1.",
    vocab: [
      { word: "金融緩和", reading: "きんゆうかんわ", meaning: "Chính sách nới lỏng tiền tệ", example: "長期にわたる金融緩和政策の出口戦略が議論されている。" },
      { word: "金利", reading: "きんり", meaning: "Lãi suất", example: "中央銀行の金利引き上げが住宅ローンに影響する。" },
      { word: "為替相場", reading: "かわせそうば", meaning: "Tỷ giá hối đoái ngoại tệ", example: "急激な為替相場の変動が輸出企業の収益を左右する。" },
      { word: "インフレ / デフレ", reading: "infure / defure", meaning: "Lạm phát / Giảm phát", example: "賃金上昇を伴う緩やかなインフレが望ましいとされる。" },
      { word: "上場する", reading: "じょうじょうする", meaning: "Niêm yết lên sàn chứng khoán (IPO)", example: "創業5年目のAIベンチャーが東証へ新規上場を果たした。" },
      { word: "株価", reading: "かぶか", meaning: "Giá cổ phiếu", example: "好決算の発表を受けて同社の株価が急伸した。" },
      { word: "配当", reading: "はいとう", meaning: "Cổ tức chia cho cổ đông", example: "株主還元を強化するため、期末配当を増額する方針だ。" },
      { word: "融資", reading: "ゆうし", meaning: "Khoản vay vốn, cấp tín dụng (của ngân hàng)", example: "新工場の建設資金を地方銀行からの融資で調達した。" },
      { word: "債務", reading: "さいむ", meaning: "Nghĩa vụ nợ phải trả", example: "過剰な債務を圧縮し、財務体質の健全化を図る。" },
      { word: "破綻", reading: "はたん", meaning: "Phá sản, vỡ trận (tài chính/kế hoạch/lập luận)", example: "無謀な拡大路線が祟り、ついに資金繰りが破綻した。" }
    ],
    grammar: [
      "～を左右する (Chi phối, quyết định trực tiếp đến kết quả tốt/xấu của...). VD: 為替変動が輸出企業の収益を左右する。",
      "Cụm kinh tế chuẩn N1: 資金を調達する (huy động vốn), 財務体質を健全化する (lành mạnh hóa tài chính), 新規上場を果たす (niêm yết thành công)."
    ],
    practice: [
      { q: "Chọn từ đúng: '海外展開の成否が今後5年間の業績を大きく（　　）する。' (1) 左右 (2) 破綻 (3) 上場 (4) 融資", a: "(1) 左右する (quyết định, chi phối)." },
      { q: "Cách đọc chuẩn của '為替相場' và '過剰な債務' là gì?", a: "かわせそうば / かじょうなさいむ." }
    ],
    matrix4: [
      { kr: "금리 (金利)", zh: "利率 (lìlǜ)", en: "interest rate", ja: "金利 (きんり)" },
      { kr: "상장하다 (上場)", zh: "上市 (shàngshì)", en: "go public / list", ja: "上場する (じょうじょう)" },
      { kr: "파탄 (破綻)", zh: "破产 / 破裂", en: "bankruptcy / collapse", ja: "破綻 (はたん)" }
    ]
  },
  {
    id: "ja-2027-03-30",
    date: "2027-03-30",
    session: 107,
    type: "new",
    phase: "Chặng 2: Thành ngữ, Kinh tế & Nghiệp vụ N1",
    title: "Chặng 2 — Quán dụng ngữ & Thành ngữ kinh doanh N1 (Chốt 620 mục!)",
    summary: "Nạp 10 quán dụng ngữ đàm phán – chiến lược chốt trọn bộ 180 mục mới Tháng 03/2027 (tổng 620/1.800 mục N1).",
    vocab: [
      { word: "活路を見出す", reading: "かつろをみいだす", meaning: "Tìm ra lối thoát sinh tồn trong tình cảnh bế tắc", example: "国内市場の縮小を受け、アジア展開に活路を見出した。" },
      { word: "機先を制する", reading: "きせんをせいする", meaning: "Ra tay trước giành thế chủ động áp đảo đối thủ", example: "競合より半年早く新技術を発表し、市場の機先を制した。" },
      { word: "一石を投じる", reading: "いっせきをとうじる", meaning: "Ném viên đá tạo sóng (nêu vấn đề gây tranh luận sâu rộng)", example: "彼女の論文は従来の教育論に大きな一石を投じた。" },
      { word: "血肉となる", reading: "けつにくとなる", meaning: "Thấm vào máu thịt (kiến thức trở thành bản năng của mình)", example: "毎日音読した表現は必ず自分の血肉となって残る。" },
      { word: "日の目を見る", reading: "ひのめをみる", meaning: "Được ra mắt công chúng (sau thời gian dài ấp ủ)", example: "3年間開発を続けた試作品がついに日の目を見た。" },
      { word: "足並みを揃える", reading: "あしなみをそろえる", meaning: "Đồng bộ nhịp bước, thống nhất hành động chung", example: "全拠点が足並みを揃えてデジタル移行を完了させた。" },
      { word: "白黒をつける", reading: "しろくろをつける", meaning: "Làm rõ trắng đen đúng sai dứt khoát", example: "責任の所在を曖昧にせず、きちんと白黒をつけるべきだ。" },
      { word: "矛先を向ける", reading: "ほこさきをむける", meaning: "Chĩa mũi dùi (chỉ trích/tấn công) về phía ai", example: "世論の批判の矛先が監督官庁の対応に向けられた。" },
      { word: "手綱を締める", reading: "たづなをしめる", meaning: "Siết chặt dây cương (tăng cường kỷ luật, không để lơi lỏng)", example: "好調な時こそ気を引き締め、コスト管理の手綱を締める。" },
      { word: "有終の美を飾る", reading: "ゆうしゅうのびをかざる", meaning: "Khép lại trọn vẹn đẹp đẽ nhất (kết thúc mỹ mãn)", example: "12月のN1合格で2027年の有終の美を飾りたい。" }
    ],
    grammar: [
      "Tổng kết Tháng 03/2027: Bạn đã tích lũy **620 / 1.800 mục N1**, chính thức vượt ngưỡng 600 mục hoàn tất Chặng 1 và mở màn Chặng 2 đầy khí thế!",
      "Cụm hay dùng trong phỏng vấn/bài phát biểu: 有終の美を飾る (khép lại một cách mỹ mãn nhất), 血肉となる (thấm vào máu thịt)."
    ],
    practice: [
      { q: "Chọn quán dụng ngữ đúng: '長年温めていた企画がようやく承認され、（　　）。' (1) 日の目を見た (2) 矛先を向けた (3) 手綱を締めた (4) 白黒をつけた", a: "(1) 日の目を見た (cuối cùng cũng được ra mắt công chúng)." },
      { q: "Cách đọc chuẩn của '活路を見出す' và '有終の美を飾る' là gì?", a: "かつろをみいだす / ゆうしゅうのびをかざる." }
    ],
    matrix4: [
      { kr: "활로를 찾다 (活路)", zh: "找到出路 (chūlù)", en: "find a way out", ja: "活路を見出す" },
      { kr: "보폭을 맞추다", zh: "步调一致 (bùdiào)", en: "keep in step", ja: "足並みを揃える" },
      { kr: "유종의 미를 거두다", zh: "善始善终", en: "finish on a high note", ja: "有終の美を飾る" }
    ]
  },
  {
    id: "ja-2027-03-31",
    date: "2027-03-31",
    session: 108,
    type: "review",
    phase: "Chặng 2: Thành ngữ, Kinh tế & Nghiệp vụ N1",
    title: "Tổng kết Quý 1 & Tháng 03/2027 (620 mục N1) — Chốt nhịp sang Tháng 4",
    summary: "Đúc kết 180 mục N1 Tháng 3, phân tích câu sai Đề 02 (Buổi 105) và sao lưu tiến độ toàn bộ Quý 1/2027.",
    vocab: [],
    grammar: [
      "Tổng kết Quý 1/2027 (14/12/2026 – 31/03/2027): 108 ngày liên tục, 620 mục N1, hoàn tất 100% Chặng 1 và mở màn Chặng 2!",
      "Nhiệm vụ cuối tháng: Quét nhanh Flashcard các mục N1 chưa thuộc trong Tháng 3 và bấm nút ⬇️ Sao lưu (.json) trên web để lưu an toàn toàn bộ dấu tích Quý 1."
    ],
    practice: [
      { q: "Kiểm tra nhanh 4 cụm thành ngữ Buổi 107: '活路を____', '一石を____', '足並みを____', '有終の美を____'.", a: "見出す / 投じる / 揃える / 飾る." },
      { q: "Dịch sang tiếng Nhật dùng '血肉となる': 'Những từ vựng N1 tích lũy trong 3 tháng đầu năm chắc chắn sẽ thấm vào máu thịt.'", a: "最初の3か月で積み上げたN1語彙は、必ず自分の血肉となるはずだ。" }
    ],
    matrix4: [
      { kr: "1분기 총결산", zh: "第一季度总结", en: "Q1 wrap-up", ja: "第1四半期総括" },
      { kr: "피와 살이 되다", zh: "融会贯通", en: "become second nature", ja: "血肉となる" }
    ]
  }
]);