import type { ToeicQuestion } from '../types/toeic';

export const READING_BANK: ToeicQuestion[] = [
  // ============================================================================
  // PART 5: INCOMPLETE SENTENCES (40 Questions: R-P5-01 .. R-P5-40)
  // ============================================================================

  // --- Group 1: Word Form, Action vs Linking Verb, find+O+Adj, Compound Nouns (10 Qs) ---
  {
    id: 'R-P5-01',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Word Form (Action Verb + Adv)',
    difficulty: 2,
    prompt: 'After the firmware patch was installed, the automated sorting machines operated much more _______ during peak shipping hours.',
    signalHtml: 'the automated sorting machines <mark class="signal-hl">operated</mark> (động từ thường) much more <mark class="signal-hl">_______</mark> (cần Adv bổ nghĩa động từ)',
    options: ['rely', 'reliable', 'reliably', 'reliability'],
    correctIndex: 2,
    explanationVi: 'Động từ "operated" là động từ hành động (Action Verb), không phải Linking Verb, nên cần trạng từ "reliably" đứng sau "much more" để bổ nghĩa cho cách thức vận hành.',
    optionReasonsVi: [
      'A. rely (v): động từ nguyên mẫu, không thể đứng sau "much more" để bổ nghĩa cho "operated".',
      'B. reliable (adj): bẫy kinh điển! Chỉ dùng tính từ sau Linking Verb (be/seem/remain), không dùng sau động từ thường "operate".',
      'C. reliably (adv): ĐÚNG — trạng từ bổ nghĩa trực tiếp cho động từ hành động "operated".',
      'D. reliability (n): danh từ, sai chức năng ngữ pháp ở vị trí so sánh hơn của trạng từ.',
    ],
    trapTag: 'Action Verb vs Linking Verb',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V014'],
    targetSeconds: 20,
  },
  {
    id: 'R-P5-02',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Word Form (Linking Verb + Adj)',
    difficulty: 2,
    prompt: 'Despite rising freight charges across the region, Meridian Electronics has remained _______ in the commercial display market.',
    signalHtml: 'Meridian Electronics has <mark class="signal-hl">remained</mark> (Linking Verb) <mark class="signal-hl">_______</mark> (cần Adj bổ nghĩa chủ ngữ)',
    options: ['competitive', 'competitively', 'compete', 'competition'],
    correctIndex: 0,
    explanationVi: '"remain" là động từ nối (Linking Verb: be, become, remain, seem, stay), vì vậy theo sau phải là một tính từ ("competitive") để mô tả trạng thái của chủ ngữ.',
    optionReasonsVi: [
      'A. competitive (adj): ĐÚNG — đứng sau Linking Verb "remained" để mô tả chủ ngữ Meridian Electronics.',
      'B. competitively (adv): bẫy trạng từ! Sau "remain" không dùng trạng từ mà dùng tính từ.',
      'C. compete (v): động từ nguyên mẫu, không thể đi trực tiếp sau "has remained".',
      'D. competition (n): danh từ "sự cạnh tranh", không hợp nghĩa ("vẫn là sự cạnh tranh").',
    ],
    trapTag: 'Linking Verb + Adj',
    errorCategory: 'Grammar',
    targetSeconds: 20,
  },
  {
    id: 'R-P5-03',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Word Form (find + O + Adj)',
    difficulty: 2,
    prompt: 'Several regional managers found the redesigned expense-tracking dashboard remarkably _______ during last week’s pilot test.',
    signalHtml: '<mark class="signal-hl">found</mark> + <mark class="signal-hl">the redesigned... dashboard</mark> (O) + remarkably <mark class="signal-hl">_______</mark> (cần Adj theo cấu trúc find + O + Adj)',
    options: ['intuitively', 'intuitive', 'intuition', 'intuit'],
    correctIndex: 1,
    explanationVi: 'Cấu trúc "find + Object + (Adv) + Adjective" có nghĩa là "nhận thấy cái gì như thế nào". Trạng từ "remarkably" chỉ đóng vai trò bổ nghĩa cho tính từ "intuitive".',
    optionReasonsVi: [
      'A. intuitively (adv): sai vì sau "find + O" cần tính từ làm bổ ngữ cho tân ngữ, không dùng 2 trạng từ đứng cuối mà thiếu Adj.',
      'B. intuitive (adj): ĐÚNG — khớp cấu trúc "find + O + (remarkably) + Adj" (nhận thấy bảng điều khiển cực kỳ trực quan).',
      'C. intuition (n): danh từ "trực giác", không thể đứng sau trạng từ chỉ mức độ "remarkably".',
      'D. intuit (v): động từ, sai hoàn toàn cấu trúc câu.',
    ],
    trapTag: 'find/make/keep + O + Adj',
    errorCategory: 'Grammar',
    targetSeconds: 22,
  },
  {
    id: 'R-P5-04',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Word Form (Compound Noun)',
    difficulty: 2,
    prompt: 'All traveling consultants are advised to review the updated _______ guidelines before booking airfare or hotel rooms.',
    signalHtml: 'the updated <mark class="signal-hl">_______ guidelines</mark> (Cụm danh từ ghép: Noun + Noun)',
    options: ['reimburse', 'reimbursed', 'reimbursing', 'reimbursement'],
    correctIndex: 3,
    explanationVi: 'Trong tiếng Anh thương mại TOEIC, "reimbursement guidelines" (hướng dẫn hoàn trả chi phí) là cụm danh từ ghép (Compound Noun) cực kỳ phổ biến, trong đó danh từ đứng trước định loại cho danh từ chính "guidelines".',
    optionReasonsVi: [
      'A. reimburse (v): động từ nguyên mẫu, không thể đứng giữa tính từ "updated" và danh từ "guidelines".',
      'B. reimbursed (adj/V3): mang nghĩa "được hoàn tiền", nhưng "guidelines" (hướng dẫn) không thể bị hoàn tiền.',
      'C. reimbursing (V-ing): không dùng làm tính từ bổ nghĩa cho "guidelines" trong collocation chuẩn.',
      'D. reimbursement (n): ĐÚNG — tạo thành danh từ ghép chuẩn TOEIC "reimbursement guidelines".',
    ],
    trapTag: 'Compound Noun (N + N)',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V016'],
    targetSeconds: 20,
  },
  {
    id: 'R-P5-05',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Word Form (Adj + Noun)',
    difficulty: 2,
    prompt: 'The chief economist presented a _______ analysis of quarterly export trends across six European markets.',
    signalHtml: 'presented <mark class="signal-hl">a _______ analysis</mark> (Mạo từ a + Adj + Danh từ)',
    options: ['comparative', 'compare', 'comparison', 'comparatively'],
    correctIndex: 0,
    explanationVi: 'Giữa mạo từ "a" và danh từ "analysis" cần một tính từ bổ nghĩa. "comparative analysis" (phân tích so sánh) là collocation chuẩn TOEIC.',
    optionReasonsVi: [
      'A. comparative (adj): ĐÚNG — tính từ đứng trước danh từ "analysis" (bài phân tích mang tính so sánh).',
      'B. compare (v): động từ, không thể đứng giữa "a" và "analysis".',
      'C. comparison (n): dù có danh từ ghép, collocation chuẩn trước "analysis" trong TOEIC là tính từ "comparative".',
      'D. comparatively (adv): trạng từ không thể đứng một mình bổ nghĩa trực tiếp cho danh từ "analysis".',
    ],
    trapTag: 'Adj before Noun Collocation',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V013'],
    targetSeconds: 18,
  },
  {
    id: 'R-P5-06',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Word Form (make + O + Adj)',
    difficulty: 2,
    prompt: 'Switching to barcode scanners will make our quarterly warehouse audits considerably more _______ for floor staff.',
    signalHtml: '<mark class="signal-hl">make</mark> + <mark class="signal-hl">our quarterly warehouse audits</mark> (O) + considerably more <mark class="signal-hl">_______</mark> (cần Adj)',
    options: ['manage', 'management', 'manageable', 'manageably'],
    correctIndex: 2,
    explanationVi: 'Cấu trúc "make + Object + (more) + Adjective" yêu cầu tính từ ("manageable" = dễ quản lý / dễ xử lý) làm bổ ngữ cho tân ngữ "audits".',
    optionReasonsVi: [
      'A. manage (v): động từ nguyên mẫu, không đứng sau "considerably more".',
      'B. management (n): danh từ, không hợp cấu trúc so sánh "more + Adj" sau "make + O".',
      'C. manageable (adj): ĐÚNG — tính từ bổ nghĩa cho "audits" trong cấu trúc "make + O + Adj".',
      'D. manageably (adv): bẫy trạng từ! Động từ "make + O" bắt buộc đi với tính từ, không dùng trạng từ.',
    ],
    trapTag: 'find/make/keep + O + Adj',
    errorCategory: 'Grammar',
    targetSeconds: 20,
  },
  {
    id: 'R-P5-07',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Word Form (Adv + Past Participle Adj)',
    difficulty: 2,
    prompt: 'The aerospace division requires _______ calibrated optical sensors to pass federal aviation checks.',
    signalHtml: 'requires <mark class="signal-hl">_______ calibrated</mark> (V3 đóng vai trò Adj) optical sensors -> cần Adv bổ nghĩa cho Adj',
    options: ['precision', 'precisely', 'precise', 'preciseness'],
    correctIndex: 1,
    explanationVi: '"calibrated" (được hiệu chuẩn) là phân từ đóng vai trò tính từ bổ nghĩa cho "optical sensors". Do đó, từ đứng ngay trước nó phải là trạng từ "precisely" để bổ nghĩa cho tính từ.',
    optionReasonsVi: [
      'A. precision (n): danh từ không thể bổ nghĩa cho tính từ phân từ "calibrated".',
      'B. precisely (adv): ĐÚNG — trạng từ bổ nghĩa cho phân từ tính từ "calibrated" (được hiệu chuẩn chính xác).',
      'C. precise (adj): hai tính từ song song "precise calibrated" không tự nhiên bằng "precisely calibrated" (mức độ hiệu chuẩn).',
      'D. preciseness (n): danh từ, sai vị trí ngữ pháp.',
    ],
    trapTag: 'Adv + V3/Adj + Noun',
    errorCategory: 'Grammar',
    targetSeconds: 20,
  },
  {
    id: 'R-P5-08',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Word Form (Noun vs Gerund before "of")',
    difficulty: 3,
    prompt: 'Routine _______ of all emergency exit doors is conducted by the facilities supervisor on the first Monday of each month.',
    signalHtml: '<mark class="signal-hl">Routine _______ of</mark> (Adj + Danh từ + giới từ of -> không dùng V-ing sau Adj)',
    options: ['inspect', 'inspecting', 'inspector', 'inspection'],
    correctIndex: 3,
    explanationVi: 'Trước chỗ trống là tính từ "Routine" và sau là giới từ "of", nên bắt buộc phải dùng danh từ chỉ hành động/sự việc "inspection" (không dùng danh động từ V-ing sau tính từ, và không dùng danh từ chỉ người "inspector").',
    optionReasonsVi: [
      'A. inspect (v): động từ không thể làm chủ ngữ sau tính từ "Routine".',
      'B. inspecting (V-ing): danh động từ không nhận tính từ "Routine" bổ nghĩa trực tiếp và không đi với "of" khi đã có danh từ thuần "inspection".',
      'C. inspector (n - người): danh từ chỉ người ("thanh tra") không thể "được tiến hành bởi giám sát cơ sở vật chất" ("is conducted by").',
      'D. inspection (n - sự việc): ĐÚNG — "Routine inspection of..." (việc kiểm tra định kỳ đối với...).',
    ],
    trapTag: 'Noun vs Gerund / Person Noun Trap',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V015'],
    targetSeconds: 22,
  },
  {
    id: 'R-P5-09',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Word Form (keep + O + Adj/V3)',
    difficulty: 2,
    prompt: 'Automated text alerts will keep commuters _______ about any unexpected rail delays throughout the winter storm.',
    signalHtml: '<mark class="signal-hl">keep</mark> + <mark class="signal-hl">commuters</mark> (O) + <mark class="signal-hl">_______</mark> about (cấu trúc keep + O + Adj mang nghĩa bị động)',
    options: ['inform', 'informative', 'informed', 'information'],
    correctIndex: 2,
    explanationVi: 'Cấu trúc "keep + người + informed about..." nghĩa là "giúp ai luôn được cập nhật thông tin về...". Phân biệt với "informative" (mang nhiều thông tin hữu ích — dùng cho vật/bài nói).',
    optionReasonsVi: [
      'A. inform (v): động từ nguyên mẫu, sai cấu trúc "keep + O + Adj".',
      'B. informative (adj): bẫy tính từ cùng họ! "informative" dùng cho tài liệu/bài phát biểu (nhiều thông tin), không dùng cho hành khách.',
      'C. informed (adj/V3): ĐÚNG — "keep commuters informed" (giữ cho hành khách luôn nắm bắt được thông tin).',
      'D. information (n): danh từ, sai cấu trúc ngữ pháp.',
    ],
    trapTag: 'Informed vs Informative Trap',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V018'],
    targetSeconds: 20,
  },
  {
    id: 'R-P5-10',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Word Form (Compound Noun)',
    difficulty: 2,
    prompt: 'Please notify the IT help desk immediately if you notice any unusual account _______ on the client portal.',
    signalHtml: 'any unusual <mark class="signal-hl">account _______</mark> (Danh từ chính sau tính từ unusual + danh từ phụ account)',
    options: ['active', 'activity', 'actively', 'activate'],
    correctIndex: 1,
    explanationVi: 'Cụm danh từ "any unusual account _______" đang thiếu danh từ chính ở cuối cụm. "account activity" (hoạt động tài khoản) là danh từ ghép chuẩn trong môi trường công sở/CNTT.',
    optionReasonsVi: [
      'A. active (adj): tính từ, không thể đứng sau danh từ "account" để hoàn thiện cụm danh từ.',
      'B. activity (n): ĐÚNG — tạo thành cụm danh từ chuẩn "unusual account activity" (hoạt động tài khoản bất thường).',
      'C. actively (adv): trạng từ, không thể làm đầu cụm danh từ.',
      'D. activate (v): động từ, sai loại từ trong mệnh đề đã có động từ "notice".',
    ],
    trapTag: 'Compound Noun Head',
    errorCategory: 'Grammar',
    targetSeconds: 18,
  },

  // --- Group 2: Tense, S-V Agreement & Passive Voice (10 Qs) ---
  {
    id: 'R-P5-11',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - S-V Agreement (The number of)',
    difficulty: 2,
    prompt: 'The number of independent contractors working from our regional hub _______ steadily since January.',
    signalHtml: '<mark class="signal-hl">The number of</mark> + N số nhiều -> Động từ <mark class="signal-hl">SỐ ÍT</mark> + <mark class="signal-hl">since January</mark> -> Hiện tại hoàn thành',
    options: ['has grown', 'have grown', 'are growing', 'were grown'],
    correctIndex: 0,
    explanationVi: '"The number of + danh từ số nhiều" mang nghĩa "con số / số lượng của..." nên LUÔN đi với động từ SỐ ÍT. Kết hợp dấu hiệu "since January" -> chọn Hiện tại hoàn thành số ít "has grown".',
    optionReasonsVi: [
      'A. has grown: ĐÚNG — chia số ít theo "The number of" và thì Hiện tại hoàn thành theo "since January".',
      'B. have grown: bẫy số nhiều! Nhầm với "A number of" hoặc bị nhiễu bởi danh từ số nhiều "contractors".',
      'C. are growing: sai cả số nhiều lẫn thì (không dùng hiện tại tiếp diễn với "since January").',
      'D. were grown: sai số nhiều, sai thì và sai bị động ("grow" nghĩa tăng trưởng là nội động từ).',
    ],
    trapTag: 'The number of (+ V số ít)',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V030'],
    targetSeconds: 20,
  },
  {
    id: 'R-P5-12',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - S-V Agreement (A number of)',
    difficulty: 2,
    prompt: 'A number of qualified candidates from the downtown career fair _______ already submitted portfolios for the design role.',
    signalHtml: '<mark class="signal-hl">A number of</mark> qualified candidates (= Many) -> Động từ <mark class="signal-hl">SỐ NHIỀU</mark> + <mark class="signal-hl">already submitted</mark>',
    options: ['is', 'was', 'has', 'have'],
    correctIndex: 3,
    explanationVi: '"A number of + N số nhiều" tương đương với "Many/Several + N số nhiều", nên động từ phải chia SỐ NHIỀU. Với quá khứ phân từ "submitted" và trạng từ "already", chọn trợ động từ "have".',
    optionReasonsVi: [
      'A. is: sai số ít và tạo thể bị động ("được nộp hồ sơ") vô nghĩa.',
      'B. was: sai số ít và sai thể bị động.',
      'C. has: bẫy số ít! Nhầm với "The number of" hoặc bị nhiễu bởi danh từ số ít "career fair" ngay trước chỗ trống.',
      'D. have: ĐÚNG — chia số nhiều theo "A number of qualified candidates" ở thì Hiện tại hoàn thành chủ động.',
    ],
    trapTag: 'A number of (+ V số nhiều)',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V029'],
    targetSeconds: 20,
  },
  {
    id: 'R-P5-13',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - S-V Agreement (along with)',
    difficulty: 3,
    prompt: 'Ms. Delgado, along with two senior quality auditors, _______ scheduled to inspect the Cebu assembly plant next Tuesday.',
    signalHtml: '<mark class="signal-hl">Ms. Delgado</mark>, <mark class="signal-hl">along with</mark> two senior quality auditors, -> Động từ chia theo chủ ngữ ĐẦU TIÊN (số ít)',
    options: ['are', 'is', 'were', 'have'],
    correctIndex: 1,
    explanationVi: 'Khi hai danh từ nối bằng "along with / together with / as well as", động từ LUÔN chia theo chủ ngữ đứng TRƯỚC ("Ms. Delgado" — số ít). Mốc "next Tuesday" -> dùng hiện tại đơn "is scheduled to".',
    optionReasonsVi: [
      'A. are: bẫy chia theo "auditors" đứng gần hoặc gộp thành số nhiều như "and".',
      'B. is: ĐÚNG — chia số ít theo chủ ngữ chính "Ms. Delgado" với cấu trúc "be scheduled to V".',
      'C. were: sai cả số nhiều lẫn thì quá khứ (có "next Tuesday").',
      'D. have: sai cấu trúc ("have scheduled" là chủ động thiếu tân ngữ, và sai số ít).',
    ],
    trapTag: 'S1, along with S2 -> V theo S1',
    errorCategory: 'Grammar',
    targetSeconds: 22,
  },
  {
    id: 'R-P5-14',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - S-V Agreement (Neither...nor)',
    difficulty: 3,
    prompt: 'Neither the logistics coordinator nor the warehouse supervisors _______ informed about the revised loading-dock schedule yesterday.',
    signalHtml: 'Neither ... <mark class="signal-hl">nor the warehouse supervisors</mark> (S2 số nhiều) + <mark class="signal-hl">yesterday</mark> -> Quá khứ bị động số nhiều',
    options: ['was', 'is', 'were', 'has been'],
    correctIndex: 2,
    explanationVi: 'Với cặp liên từ tương quan "Neither A nor B", động từ chia theo chủ ngữ GẦN NHẤT (B = "the warehouse supervisors" — số nhiều). Có "yesterday" -> dùng quá khứ đơn bị động "were informed".',
    optionReasonsVi: [
      'A. was: bẫy chia theo chủ ngữ đầu "coordinator" (số ít).',
      'B. is: sai thì hiện tại (có "yesterday") và sai số ít.',
      'C. were: ĐÚNG — chia số nhiều theo "supervisors" và thì quá khứ đơn theo "yesterday".',
      'D. has been: sai số ít và không dùng Hiện tại hoàn thành với mốc quá khứ xác định "yesterday".',
    ],
    trapTag: 'Neither A nor B -> V theo B',
    errorCategory: 'Grammar',
    targetSeconds: 22,
  },
  {
    id: 'R-P5-15',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Tense & Active Voice Trap (undergo)',
    difficulty: 2,
    prompt: 'The historic north auditorium _______ extensive acoustic upgrades and will reopen to the public on November 1.',
    signalHtml: 'The historic north auditorium <mark class="signal-hl">_______</mark> <mark class="signal-hl">extensive acoustic upgrades</mark> (có tân ngữ!) -> Chủ động Hiện tại tiếp diễn',
    options: ['is currently undergoing', 'is currently undergone', 'currently undergoes to', 'has been undergone'],
    correctIndex: 0,
    explanationVi: 'Động từ "undergo" (trải qua) mang nghĩa tương đương bị động nhưng bản thân nó là ngoại động từ CHỦ ĐỘNG (có tân ngữ "extensive acoustic upgrades" theo sau). Với "currently" và "will reopen", dùng Hiện tại tiếp diễn chủ động.',
    optionReasonsVi: [
      'A. is currently undergoing: ĐÚNG — "undergo + tân ngữ" luôn ở thể chủ động, chia hiện tại tiếp diễn diễn tả việc đang diễn ra.',
      'B. is currently undergone: bẫy dịch tiếng Việt ("đang được trải qua")! Không chia bị động khi có tân ngữ trực tiếp phía sau.',
      'C. currently undergoes to: sai giới từ "to" (undergo không đi với to).',
      'D. has been undergone: sai thể bị động khi đã có tân ngữ "upgrades".',
    ],
    trapTag: 'Active Verb with Passive Meaning (undergo)',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V028', 'V033'],
    targetSeconds: 22,
  },
  {
    id: 'R-P5-16',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Tense (Future Perfect + Passive)',
    difficulty: 3,
    prompt: 'By the time the regional audit team arrives on Friday morning, all payroll records _______ and archived.',
    signalHtml: '<mark class="signal-hl">By the time</mark> + Hiện tại đơn (arrives) -> Mệnh đề chính dùng <mark class="signal-hl">Tương lai hoàn thành</mark> (bị động)',
    options: ['will verify', 'were verified', 'have been verifying', 'will have been verified'],
    correctIndex: 3,
    explanationVi: 'Công thức vàng TOEIC: "By the time + S + V(hiện tại đơn), S + will have (been) + V3". Vì chủ ngữ "all payroll records" là vật và không có tân ngữ sau chỗ trống, ta chọn Tương lai hoàn thành bị động.',
    optionReasonsVi: [
      'A. will verify: sai thể chủ động (hồ sơ lương không thể tự xác minh) và chưa nhấn mạnh hoàn tất trước mốc thời gian.',
      'B. were verified: sai thì quá khứ so với "arrives on Friday morning".',
      'C. have been verifying: sai cả thì lẫn thể chủ động.',
      'D. will have been verified: ĐÚNG — khớp hoàn hảo dấu hiệu "By the time + V(s/es)" và thể bị động.',
    ],
    trapTag: 'By the time + Present -> Future Perfect',
    errorCategory: 'Grammar',
    targetSeconds: 25,
  },
  {
    id: 'R-P5-17',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Tense (since + Past Simple)',
    difficulty: 2,
    prompt: 'Direct-to-consumer coffee subscriptions _______ by more than forty percent since the company launched its mobile app.',
    signalHtml: 'subscriptions <mark class="signal-hl">_______</mark> ... <mark class="signal-hl">since</mark> the company <mark class="signal-hl">launched</mark> (V2) -> Hiện tại hoàn thành',
    options: ['will increase', 'have increased', 'are increased', 'had increased'],
    correctIndex: 1,
    explanationVi: 'Cấu trúc chuẩn "S + have/has + V3 + since + S + V2 (quá khứ đơn)". Chủ ngữ "subscriptions" là số nhiều, và "increase by 40%" dùng chủ động -> "have increased".',
    optionReasonsVi: [
      'A. will increase: sai thì tương lai khi đã có "since + quá khứ đơn".',
      'B. have increased: ĐÚNG — Hiện tại hoàn thành chủ động số nhiều đi với mệnh đề "since... launched".',
      'C. are increased: sai thì hiện tại đơn và không tự nhiên ở thể bị động với "increase by + %".',
      'D. had increased: quá khứ hoàn thành không dùng kèm "since + quá khứ đơn" khi sự việc vẫn nối tới hiện tại.',
    ],
    trapTag: 'Present Perfect + since + Past Simple',
    errorCategory: 'Grammar',
    targetSeconds: 20,
  },
  {
    id: 'R-P5-18',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Passive Voice (No Object After Blank)',
    difficulty: 2,
    prompt: 'Updated cybersecurity protocols _______ across all overseas branches prior to the start of the fourth fiscal quarter.',
    signalHtml: 'Updated cybersecurity protocols <mark class="signal-hl">_______</mark> <mark class="signal-hl">across</mark> (giới từ, không có tân ngữ) <mark class="signal-hl">prior to</mark> Q4 -> Tương lai bị động',
    options: ['will implement', 'are implementing', 'will be implemented', 'have implemented'],
    correctIndex: 2,
    explanationVi: 'Ngay sau chỗ trống là cụm giới từ "across all overseas branches" (không có tân ngữ trực tiếp cho ngoại động từ "implement"). Chủ ngữ là vật ("protocols") -> bắt buộc dùng bị động "will be implemented".',
    optionReasonsVi: [
      'A. will implement: sai thể chủ động vì ngoại động từ "implement" thiếu tân ngữ phía sau.',
      'B. are implementing: sai thể chủ động (các quy trình không tự triển khai).',
      'C. will be implemented: ĐÚNG — thể bị động tương lai (sẽ được triển khai trước Q4).',
      'D. have implemented: sai thể chủ động và không hợp bối cảnh kế hoạch sắp tới.',
    ],
    trapTag: 'Passive Check: Missing Object',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V027', 'V032', 'V086'],
    targetSeconds: 20,
  },
  {
    id: 'R-P5-19',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Time Clause Tense Trap (Once)',
    difficulty: 2,
    prompt: 'Once the procurement committee _______ the final vendor bids, purchase orders will be issued within two business days.',
    signalHtml: '<mark class="signal-hl">Once</mark> (Mệnh đề thời gian) + S + <mark class="signal-hl">V hiện tại đơn</mark>, S + will be issued (KHÔNG dùng will sau Once!)',
    options: ['approves', 'will approve', 'approved', 'approving'],
    correctIndex: 0,
    explanationVi: 'Trong mệnh đề trạng ngữ chỉ thời gian bắt đầu bằng "once / when / as soon as / until / before", TUYỆT ĐỐI KHÔNG dùng "will" mà dùng Hiện tại đơn thay cho tương lai. "committee" là danh từ tập hợp số ít -> "approves".',
    optionReasonsVi: [
      'A. approves: ĐÚNG — Hiện tại đơn trong mệnh đề thời gian "Once" dùng để chỉ hành động tương lai.',
      'B. will approve: bẫy kinh điển! Không bao giờ dùng "will" ngay trong mệnh đề thời gian bắt đầu bằng "Once".',
      'C. approved: sai thì quá khứ, không khớp với mệnh đề chính "will be issued".',
      'D. approving: V-ing không thể làm động từ chính chia thì cho chủ ngữ "the procurement committee".',
    ],
    trapTag: 'No "will" in Time Clauses',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V080'],
    targetSeconds: 20,
  },
  {
    id: 'R-P5-20',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - S-V Agreement (Gerund Subject)',
    difficulty: 3,
    prompt: 'Coordinating customs paperwork across fourteen international distribution hubs _______ meticulous attention to detail.',
    signalHtml: '<mark class="signal-hl">Coordinating</mark> customs paperwork across fourteen... hubs (Cụm V-ing làm chủ ngữ -> luôn <mark class="signal-hl">SỐ ÍT</mark>)',
    options: ['require', 'are requiring', 'have required', 'requires'],
    correctIndex: 3,
    explanationVi: 'Cả cụm danh động từ "Coordinating customs paperwork across fourteen international distribution hubs" làm chủ ngữ luôn được tính là SỐ ÍT. Đừng bị đánh lừa bởi danh từ số nhiều "hubs" ngay trước chỗ trống!',
    optionReasonsVi: [
      'A. require: bẫy số nhiều do nhìn vội từ "hubs" đứng sát chỗ trống.',
      'B. are requiring: sai số nhiều và "require" là động từ trạng thái hiếm dùng ở tiếp diễn.',
      'C. have required: sai số nhiều.',
      'D. requires: ĐÚNG — động từ số ít hòa hợp với chủ ngữ danh động từ "Coordinating...".',
    ],
    trapTag: 'Gerund Subject -> Singular Verb',
    errorCategory: 'Grammar',
    targetSeconds: 22,
  },

  // --- Group 3: Conjunctions vs Prepositions, Relative Clauses & Participle Reduction (10 Qs) ---
  {
    id: 'R-P5-21',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Preposition vs Conjunction (Despite)',
    difficulty: 2,
    prompt: '_______ a brief power outage at the packaging facility, every overnight order left the dock on time.',
    signalHtml: '<mark class="signal-hl">_______</mark> <mark class="signal-hl">a brief power outage...</mark> (Cụm danh từ, KHÔNG có V chia thì) -> cần Giới từ chỉ nhượng bộ',
    options: ['Although', 'Despite', 'Even though', 'Whereas'],
    correctIndex: 1,
    explanationVi: 'Phía sau chỗ trống là một cụm danh từ ("a brief power outage at the packaging facility"), hoàn toàn không có động từ chia thì -> phải chọn giới từ "Despite". Ba đáp án còn lại đều là liên từ cần S + V.',
    optionReasonsVi: [
      'A. Although (conj): liên từ, bắt buộc theo sau là mệnh đề S + V.',
      'B. Despite (prep): ĐÚNG — giới từ chỉ sự nhượng bộ đi trực tiếp với cụm danh từ.',
      'C. Even though (conj): liên từ, yêu cầu mệnh đề S + V phía sau.',
      'D. Whereas (conj): liên từ chỉ sự tương phản, yêu cầu mệnh đề S + V.',
    ],
    trapTag: 'Preposition vs Conjunction',
    errorCategory: 'Grammar',
    targetSeconds: 18,
  },
  {
    id: 'R-P5-22',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Conjunction vs Preposition (While vs During)',
    difficulty: 2,
    prompt: '_______ the elevator bank is undergoing safety inspections, visitors should use the south stairwell to reach the second floor.',
    signalHtml: '<mark class="signal-hl">_______</mark> <mark class="signal-hl">the elevator bank is undergoing</mark> (Mệnh đề S + V) -> cần Liên từ chỉ thời gian',
    options: ['While', 'During', 'Throughout', 'Because of'],
    correctIndex: 0,
    explanationVi: 'Phía sau chỗ trống có đầy đủ chủ ngữ và động từ ("the elevator bank is undergoing"), nên cần một LIÊN TỪ. "While" (trong khi) khớp hoàn hảo cả ngữ pháp lẫn ý nghĩa.',
    optionReasonsVi: [
      'A. While (conj): ĐÚNG — liên từ đi với mệnh đề S + V (trong khi dàn thang máy đang kiểm định).',
      'B. During (prep): bẫy kinh điển! "During" là giới từ, chỉ đi với cụm danh từ ("during the inspection").',
      'C. Throughout (prep): giới từ, chỉ đi với danh từ/cụm danh từ.',
      'D. Because of (prep): giới từ, không đi với mệnh đề S + V.',
    ],
    trapTag: 'While (S+V) vs During (NP)',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V015', 'V033'],
    targetSeconds: 18,
  },
  {
    id: 'R-P5-23',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Conditional Conjunction (Provided that)',
    difficulty: 2,
    prompt: 'Full-time staff may apply for the tuition stipend _______ they have completed at least twelve months of service.',
    signalHtml: 'may apply for the tuition stipend <mark class="signal-hl">_______</mark> <mark class="signal-hl">they have completed...</mark> (Điều kiện "miễn là")',
    options: ['unless', 'despite', 'in case of', 'provided that'],
    correctIndex: 3,
    explanationVi: 'Về ngữ pháp, sau chỗ trống là mệnh đề S + V nên loại các giới từ (B, C). Về nghĩa, nhân viên được xin phụ cấp "miễn là / với điều kiện là" họ đã làm đủ 12 tháng -> "provided that".',
    optionReasonsVi: [
      'A. unless (trừ khi): làm đảo ngược nghĩa câu (được nộp đơn trừ khi đã làm đủ 12 tháng -> vô lý).',
      'B. despite (prep): giới từ, không thể đi trước mệnh đề "they have completed".',
      'C. in case of (prep): giới từ, chỉ đi với cụm danh từ.',
      'D. provided that (conj): ĐÚNG — liên từ điều kiện (= on condition that / as long as).',
    ],
    trapTag: 'Provided that vs Unless',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V054', 'V085'],
    targetSeconds: 20,
  },
  {
    id: 'R-P5-24',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Preposition (Notwithstanding)',
    difficulty: 3,
    prompt: '_______ strict budget ceilings across all municipal departments, the library secured funds for two new reading rooms.',
    signalHtml: '<mark class="signal-hl">_______</mark> <mark class="signal-hl">strict budget ceilings...</mark> (Cụm danh từ, nghĩa nhượng bộ Q125+)',
    options: ['Nevertheless', 'Even if', 'Notwithstanding', 'Whereas'],
    correctIndex: 2,
    explanationVi: 'Sau chỗ trống là cụm danh từ ("strict budget ceilings..."), không có động từ -> cần giới từ mang nghĩa "bất chấp / mặc dù". "Notwithstanding" (= Despite) là giới từ chuẩn level 850+.',
    optionReasonsVi: [
      'A. Nevertheless (adv): trạng từ liên kết, không thể làm giới từ đứng trước cụm danh từ để mở đầu câu như vậy.',
      'B. Even if (conj): liên từ, đòi hỏi mệnh đề S + V phía sau.',
      'C. Notwithstanding (prep): ĐÚNG — giới từ trang trọng đồng nghĩa với "Despite" (+ cụm danh từ).',
      'D. Whereas (conj): liên từ, đòi hỏi mệnh đề S + V.',
    ],
    trapTag: 'Notwithstanding (= Despite)',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V053'],
    targetSeconds: 25,
  },
  {
    id: 'R-P5-25',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Conditional Conjunction (Unless)',
    difficulty: 2,
    prompt: 'Your reserved seminar seat will be released to walk-in guests _______ payment is confirmed by 5:00 P.M. Thursday.',
    signalHtml: 'seat <mark class="signal-hl">will be released</mark> <mark class="signal-hl">_______</mark> payment is confirmed (Nghĩa phủ định: "trừ khi / nếu không")',
    options: ['provided', 'unless', 'whether', 'without'],
    correctIndex: 1,
    explanationVi: 'Ghế sẽ bị nhường lại cho khách vãng lai "trừ khi / nếu không" xác nhận thanh toán trước 5 giờ chiều thứ Năm -> cần liên từ "unless" (= if... not) đi với mệnh đề S + V.',
    optionReasonsVi: [
      'A. provided (miễn là): ngược nghĩa (ghế bị hủy miễn là bạn thanh toán -> sai logic!).',
      'B. unless (trừ khi): ĐÚNG — liên từ điều kiện phủ định hợp logic và ngữ pháp (+ S + V).',
      'C. whether (liệu rằng): không tạo quan hệ điều kiện cho mệnh đề "will be released".',
      'D. without (prep): giới từ, không thể đứng trước mệnh đề "payment is confirmed".',
    ],
    trapTag: 'Unless Logic Check',
    errorCategory: 'Grammar',
    targetSeconds: 20,
  },
  {
    id: 'R-P5-26',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Relative Clause (whose + Noun)',
    difficulty: 2,
    prompt: 'HarborTech recently acquired a robotics startup _______ battery sensors extend drone flight times by thirty percent.',
    signalHtml: 'a robotics startup <mark class="signal-hl">_______ battery sensors</mark> (Sở hữu: cảm biến pin CỦA startup đó -> whose + N)',
    options: ['which', 'who', 'whom', 'whose'],
    correctIndex: 3,
    explanationVi: 'Phía sau chỗ trống là danh từ "battery sensors" đóng vai trò chủ ngữ của "extend", thể hiện quan hệ sở hữu với danh từ đứng trước ("startup’s battery sensors") -> bắt buộc dùng đại từ quan hệ sở hữu "whose".',
    optionReasonsVi: [
      'A. which: nếu dùng "which" thì mệnh đề sau đã đủ S ("battery sensors") + V ("extend") + O ("flight times"), thừa danh từ!',
      'B. who: chỉ dùng cho người làm chủ ngữ, không thể hiện sở hữu.',
      'C. whom: chỉ dùng cho người làm tân ngữ.',
      'D. whose: ĐÚNG — đại từ quan hệ sở hữu dùng được cho cả người và vật/công ty ("whose + Noun").',
    ],
    trapTag: 'Relative Pronoun: whose + N',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V090'],
    targetSeconds: 20,
  },
  {
    id: 'R-P5-27',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Relative Clause (Preposition + which)',
    difficulty: 3,
    prompt: 'The board published a transparent rubric detailing the criteria by _______ grant proposals will be scored.',
    signalHtml: 'the criteria <mark class="signal-hl">by _______</mark> (Giới từ + Đại từ quan hệ chỉ vật -> CHỈ dùng which, KHÔNG dùng that)',
    options: ['which', 'that', 'where', 'what'],
    correctIndex: 0,
    explanationVi: 'Sau giới từ ("by", "in", "for", "at"...) đại diện cho danh từ chỉ vật ("the criteria"), ta CHỈ được dùng "which". Không bao giờ dùng "that" hay "what" ngay sau giới từ trong mệnh đề quan hệ.',
    optionReasonsVi: [
      'A. which: ĐÚNG — "the criteria by which..." (các tiêu chí mà dựa vào đó đề xuất được chấm điểm).',
      'B. that: bẫy ngữ pháp! Đại từ quan hệ "that" không bao giờ đứng ngay sau giới từ.',
      'C. where: bản thân "where" đã chứa giới từ (= in/at which), không đi kèm "by" và không dùng cho "criteria".',
      'D. what: "what" (= the thing that) không dùng sau danh từ tiền ngữ "the criteria".',
    ],
    trapTag: 'Preposition + which (never that)',
    errorCategory: 'Grammar',
    targetSeconds: 22,
  },
  {
    id: 'R-P5-28',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Non-Defining Relative Clause',
    difficulty: 2,
    prompt: 'The annual shareholder briefing will be streamed from the Oslo headquarters, _______ recently earned a green-building certification.',
    signalHtml: 'the Oslo headquarters<mark class="signal-hl">, _______</mark> recently earned (Dấu phẩy + MĐQH không xác định -> dùng which, CẤM dùng that)',
    options: ['that', 'where', 'which', 'what'],
    correctIndex: 2,
    explanationVi: 'Sau dấu phẩy (mệnh đề quan hệ không xác định) không được dùng "that". Phía sau chỗ trống là động từ "earned" (thiếu chủ ngữ), nên phải chọn đại từ quan hệ "which" (không chọn trạng từ "where").',
    optionReasonsVi: [
      'A. that: bẫy kinh điển! Không dùng "that" sau dấu phẩy trong mệnh đề quan hệ không xác định.',
      'B. where: bẫy địa điểm! Thấy "headquarters" dễ chọn "where", nhưng sau chỗ trống là động từ "earned" thiếu chủ ngữ -> cần "which".',
      'C. which: ĐÚNG — làm chủ ngữ cho động từ "earned" trong mệnh đề quan hệ không xác định.',
      'D. what: không dùng "what" làm đại từ quan hệ bổ nghĩa cho danh từ đứng trước.',
    ],
    trapTag: 'Comma + which (not that/where)',
    errorCategory: 'Grammar',
    targetSeconds: 20,
  },
  {
    id: 'R-P5-29',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Participle Reduction (Passive V3)',
    difficulty: 3,
    prompt: '_______ with high-efficiency heat pumps, the renovated distribution center consumes thirty percent less electricity.',
    signalHtml: '<mark class="signal-hl">_______ with</mark> ... , <mark class="signal-hl">the renovated distribution center</mark> (Chủ ngữ bị trang bị -> Rút gọn bị động V3)',
    options: ['Equipping', 'Equipped', 'To equip', 'Equipment'],
    correctIndex: 1,
    explanationVi: 'Rút gọn mệnh đề trạng ngữ cùng chủ ngữ: "Because the renovated distribution center is equipped with..., it consumes...". Vì trung tâm phân phối ĐƯỢC trang bị (bị động, đi với "with"), ta giữ lại quá khứ phân từ "Equipped".',
    optionReasonsVi: [
      'A. Equipping: V-ing mang nghĩa chủ động (tự trang bị cho cái gì), thiếu tân ngữ sau nó.',
      'B. Equipped: ĐÚNG — quá khứ phân từ rút gọn mệnh đề bị động ("Được trang bị máy bơm nhiệt...").',
      'C. To equip: chỉ mục đích ("Để trang bị"), không khớp với giới từ "with" và logic câu.',
      'D. Equipment: danh từ không thể nối trực tiếp với mệnh đề chính bằng dấu phẩy như vậy.',
    ],
    trapTag: 'Participle Reduction (V3 Passive)',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V043'],
    targetSeconds: 22,
  },
  {
    id: 'R-P5-30',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Participle Reduction (Active V-ing)',
    difficulty: 3,
    prompt: '_______ tighter delivery windows from major grocery chains, Meadowbrook Farms added six refrigerated vans to its fleet.',
    signalHtml: '<mark class="signal-hl">_______</mark> <mark class="signal-hl">tighter delivery windows</mark> (có tân ngữ trực tiếp!) , Meadowbrook Farms -> Rút gọn chủ động V-ing',
    options: ['Facing', 'Faced', 'To be faced', 'Faces'],
    correctIndex: 0,
    explanationVi: 'Rút gọn mệnh đề chủ động: "Because Meadowbrook Farms faced tighter delivery windows...". Nhận diện nhanh: ngay sau chỗ trống có tân ngữ trực tiếp ("tighter delivery windows", không có giới từ "with") -> chọn V-ing "Facing".',
    optionReasonsVi: [
      'A. Facing: ĐÚNG — rút gọn chủ động (đối mặt với khung giờ giao hàng khắt khe hơn), có tân ngữ trực tiếp phía sau.',
      'B. Faced: nếu dùng "Faced" phải có giới từ "with" ("Faced with tighter delivery windows").',
      'C. To be faced: sai cấu trúc và sai nghĩa mục đích.',
      'D. Faces: động từ chia thì không thể mở đầu câu không có chủ ngữ và liên từ.',
    ],
    trapTag: 'Participle Reduction (V-ing Active)',
    errorCategory: 'Grammar',
    targetSeconds: 22,
  },

  // --- Group 4: Hard Q125-130 Collocations, Confusable Vocab & Inversion/Subjunctive (10 Qs) ---
  {
    id: 'R-P5-31',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Confusable Vocab (considerable vs considerate)',
    difficulty: 3,
    prompt: 'Consolidating our three regional print vendors yielded _______ cost savings over the past two fiscal years.',
    signalHtml: 'yielded <mark class="signal-hl">_______ cost savings</mark> (khoản tiết kiệm chi phí ĐÁNG KỂ -> considerable, tránh nhầm considerate!)',
    options: ['considerate', 'considering', 'considerable', 'consideration'],
    correctIndex: 2,
    explanationVi: 'Cặp từ dễ nhầm cực kinh điển trong TOEIC 850+: "considerable" = đáng kể, lớn (dùng cho tiền bạc, thời gian, nỗ lực); còn "considerate" = chu đáo, ân cần (dùng cho người).',
    optionReasonsVi: [
      'A. considerate (adj): bẫy từ cùng gốc! Nghĩa là "chu đáo, biết nghĩ cho người khác", không đi với "cost savings".',
      'B. considering (prep/V-ing): mang nghĩa "xét đến việc", sai loại từ giữa "yielded" và "cost savings".',
      'C. considerable (adj): ĐÚNG — "considerable cost savings" (khoản tiết kiệm chi phí đáng kể).',
      'D. consideration (n): danh từ "sự cân nhắc", không bổ nghĩa cho "cost savings".',
    ],
    trapTag: 'Confusable Pair: considerable/considerate',
    errorCategory: 'Vocabulary',
    relatedVocabIds: ['V061', 'V062', 'V086'],
    targetSeconds: 22,
  },
  {
    id: 'R-P5-32',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Confusable Vocab (negligible vs negligent)',
    difficulty: 3,
    prompt: 'Engineers confirmed that the ten-minute router upgrade had a _______ impact on customer checkout speeds.',
    signalHtml: 'had a <mark class="signal-hl">_______ impact</mark> (tác động KHÔNG ĐÁNG KỂ -> negligible, tránh nhầm negligent = cẩu thả!)',
    options: ['negligent', 'neglected', 'neglectful', 'negligible'],
    correctIndex: 3,
    explanationVi: 'Cặp từ dễ nhầm Q125–130: "negligible" = rất nhỏ, không đáng kể (thường đi với impact/effect/cost/difference); còn "negligent / neglectful" = cẩu thả, lơ là trách nhiệm.',
    optionReasonsVi: [
      'A. negligent (adj): bẫy từ cùng gốc! Nghĩa là "cẩu thả, tắc trách" (dùng cho con người/hành vi), không đi với "impact".',
      'B. neglected (adj): mang nghĩa "bị bỏ bê, bị lãng quên", sai ngữ cảnh.',
      'C. neglectful (adj): mang nghĩa "sao nhãng", dùng cho người.',
      'D. negligible (adj): ĐÚNG — "a negligible impact" (một tác động không đáng kể).',
    ],
    trapTag: 'Confusable Pair: negligible/negligent',
    errorCategory: 'Vocabulary',
    relatedVocabIds: ['V063'],
    targetSeconds: 25,
  },
  {
    id: 'R-P5-33',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Subjunctive Mood (recommend that + V0)',
    difficulty: 3,
    prompt: 'The safety inspector recommended that every laboratory technician _______ protective eyewear whenever handling solvents.',
    signalHtml: '<mark class="signal-hl">recommended that</mark> + every laboratory technician + <mark class="signal-hl">V nguyên mẫu không "to"</mark> (Giả định thức!)',
    options: ['wears', 'wear', 'wore', 'wearing'],
    correctIndex: 1,
    explanationVi: 'Câu giả định thức (Subjunctive Mood): sau các động từ đề xuất/yêu cầu ("recommend / suggest / insist / require / propose + that"), động từ ở mệnh đề sau LUÔN ở dạng NGUYÊN MẪU KHÔNG TO (V0), bất kể chủ ngữ số ít hay thì quá khứ!',
    optionReasonsVi: [
      'A. wears: bẫy chia số ít theo "every laboratory technician"! Trong giả định thức KHÔNG thêm -s/-es.',
      'B. wear: ĐÚNG — động từ nguyên mẫu (ngầm hiểu "should wear") sau "recommended that".',
      'C. wore: bẫy hòa hợp thì quá khứ theo "recommended"!',
      'D. wearing: sai cấu trúc, thiếu động từ chia trong mệnh đề "that".',
    ],
    trapTag: 'Subjunctive Mood (that + S + V0)',
    errorCategory: 'Grammar',
    targetSeconds: 24,
  },
  {
    id: 'R-P5-34',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Conditional Inversion (Should + S + V0)',
    difficulty: 3,
    prompt: '_______ any discrepancy arise on your monthly freight statement, please contact our billing desk within ten days.',
    signalHtml: '<mark class="signal-hl">_______</mark> any discrepancy <mark class="signal-hl">arise</mark> (V0!) -> Đảo ngữ câu điều kiện loại 1: <mark class="signal-hl">Should + S + V0</mark>',
    options: ['Should', 'Were', 'Had', 'If'],
    correctIndex: 0,
    explanationVi: 'Đảo ngữ câu điều kiện loại 1 (= "If any discrepancy should arise"): đưa "Should" lên đầu câu, bỏ "If", giữ động từ nguyên mẫu "arise".',
    optionReasonsVi: [
      'A. Should: ĐÚNG — đảo ngữ điều kiện loại 1 ("Should + S + V0", nếu có bất kỳ sai lệch nào phát sinh).',
      'B. Were: đảo ngữ loại 2 cần "to V" ("Were any discrepancy to arise"), không đi với "arise" đứng trần.',
      'C. Had: đảo ngữ loại 3 cần quá khứ phân từ "arisen", không đi với "arise".',
      'D. If: nếu dùng "If" thì chủ ngữ số ít "any discrepancy" phải chia động từ "arises" (có -s), không thể để "arise".',
    ],
    trapTag: 'Conditional Inversion (Should + S + V0)',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V078'],
    targetSeconds: 25,
  },
  {
    id: 'R-P5-35',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Hard Collocation (in compliance with)',
    difficulty: 3,
    prompt: 'All exported medical sensors are tested in strict _______ with European Union electrical safety directives.',
    signalHtml: 'in strict <mark class="signal-hl">_______ with</mark> ... safety directives (Cụm cố định: <mark class="signal-hl">in compliance with</mark> = tuân thủ theo)',
    options: ['reliance', 'allowance', 'assistance', 'compliance'],
    correctIndex: 3,
    explanationVi: 'Cụm giới từ chuẩn TOEIC Q125–130: "in (strict) compliance with + quy định/chỉ thị" = tuân thủ nghiêm ngặt theo.',
    optionReasonsVi: [
      'A. reliance (sự phụ thuộc): đi với giới từ "on", không đi với "in... with".',
      'B. allowance (khoản phụ cấp / sự cho phép): không tạo cụm "in allowance with".',
      'C. assistance (sự hỗ trợ): đi với "in assistance to" hoặc "with the assistance of", không hợp nghĩa tuân thủ chỉ thị.',
      'D. compliance (sự tuân thủ): ĐÚNG — collocation chuẩn "in strict compliance with".',
    ],
    trapTag: 'Fixed Phrase: in compliance with',
    errorCategory: 'Vocabulary',
    relatedVocabIds: ['V055', 'V056'],
    targetSeconds: 22,
  },
  {
    id: 'R-P5-36',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Hard Q125-130 Vocab (feasible)',
    difficulty: 3,
    prompt: 'After reviewing construction quotes, the committee determined that expanding the underground parking garage was not financially _______.',
    signalHtml: 'expanding the garage was not <mark class="signal-hl">financially _______</mark> (khả thi về mặt tài chính -> feasible)',
    options: ['eligible', 'lenient', 'feasible', 'attentive'],
    correctIndex: 2,
    explanationVi: '"financially feasible" (khả thi về mặt tài chính) là collocation kinh điển trong báo cáo dự án TOEIC. Sau khi xem báo giá xây dựng, ủy ban kết luận việc mở rộng hầm gửi xe không khả thi về tài chính.',
    optionReasonsVi: [
      'A. eligible (đủ điều kiện): thường dùng cho người/đơn đăng ký hưởng quyền lợi ("eligible for"), không đi với "financially".',
      'B. lenient (khoan hồng, nới lỏng): dùng cho quy định/hình phạt, không hợp với dự án xây dựng.',
      'C. feasible (khả thi): ĐÚNG — khớp hoàn hảo trạng từ "financially" và ngữ cảnh đánh giá báo giá dự án.',
      'D. attentive (chăm chú, ân cần): dùng cho con người/dịch vụ khách hàng.',
    ],
    trapTag: 'High-Level Adj Collocation',
    errorCategory: 'Vocabulary',
    relatedVocabIds: ['V059'],
    targetSeconds: 24,
  },
  {
    id: 'R-P5-37',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Hard Q125-130 Vocab (unanimous)',
    difficulty: 3,
    prompt: 'Following three hours of deliberation, the seven board members reached a _______ decision to acquire the logistics subsidiary.',
    signalHtml: 'the seven board members reached a <mark class="signal-hl">_______ decision</mark> (quyết định NHẤT TRÍ 100% -> unanimous)',
    options: ['redundant', 'unanimous', 'consecutive', 'anonymous'],
    correctIndex: 1,
    explanationVi: '"reach a unanimous decision" (đạt được quyết định nhất trí hoàn toàn) là cụm từ tủ trong các văn bản hội đồng quản trị TOEIC. Đừng nhầm mặt chữ giữa "unanimous" (nhất trí) và "anonymous" (ẩn danh)!',
    optionReasonsVi: [
      'A. redundant (dư thừa): không hợp với ngữ cảnh hội đồng quản trị bỏ phiếu phê duyệt mua lại.',
      'B. unanimous (nhất trí hoàn toàn): ĐÚNG — "a unanimous decision" (quyết định đồng thuận 100%).',
      'C. consecutive (liên tiếp): dùng cho chuỗi thời gian/sự kiện ("three consecutive years").',
      'D. anonymous (ẩn danh): bẫy nhìn giống mặt chữ với "unanimous"!',
    ],
    trapTag: 'Look-alike Trap: unanimous vs anonymous',
    errorCategory: 'Vocabulary',
    relatedVocabIds: ['V066', 'V067', 'V090'],
    targetSeconds: 24,
  },
  {
    id: 'R-P5-38',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Hard Q125-130 Vocab (tentative)',
    difficulty: 3,
    prompt: 'Please treat the attached conference itinerary as _______ until all keynote speakers confirm their flight arrivals.',
    signalHtml: 'treat the itinerary as <mark class="signal-hl">_______</mark> <mark class="signal-hl">until all keynote speakers confirm</mark> (dự kiến / tạm thời -> tentative)',
    options: ['tentative', 'mandatory', 'permanent', 'excessive'],
    correctIndex: 0,
    explanationVi: 'Dấu hiệu "until all keynote speakers confirm" cho thấy lịch trình chưa chốt chính thức -> chọn "tentative" (tạm thời / dự kiến).',
    optionReasonsVi: [
      'A. tentative (tạm thời, dự kiến): ĐÚNG — khớp hoàn hảo ngữ cảnh chờ diễn giả xác nhận chuyến bay.',
      'B. mandatory (bắt buộc): không hợp logic với vế "cho tới khi diễn giả xác nhận".',
      'C. permanent (vĩnh viễn, cố định): ngược nghĩa hoàn toàn với lịch trình chưa chốt.',
      'D. excessive (quá mức): không hợp ngữ cảnh mô tả lịch trình hội nghị.',
    ],
    trapTag: 'Context Signal Vocab',
    errorCategory: 'Vocabulary',
    relatedVocabIds: ['V042', 'V058'],
    targetSeconds: 22,
  },
  {
    id: 'R-P5-39',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Prepositional Phrase (as opposed to)',
    difficulty: 3,
    prompt: 'The engineering lead opted to train internal analysts on the new cloud platform, _______ hiring an outside consulting firm.',
    signalHtml: 'opted to train internal analysts, <mark class="signal-hl">_______ hiring</mark> an outside firm (đối lập: "thay vì / trái ngược với")',
    options: ['in addition to', 'prior to', 'in accordance with', 'as opposed to'],
    correctIndex: 3,
    explanationVi: 'Hai vế đối lập rõ rệt: đào tạo nhân sự nội bộ ("internal analysts") đối chiếu với thuê tư vấn bên ngoài ("outside consulting firm") -> chọn "as opposed to" (= rather than / instead of).',
    optionReasonsVi: [
      'A. in addition to (ngoài ra): diễn tả sự bổ sung, mâu thuẫn với động từ "opted to" (lựa chọn 1 trong 2).',
      'B. prior to (trước khi): chỉ thời gian, không khớp quan hệ lựa chọn giữa nội bộ và bên ngoài.',
      'C. in accordance with (phù hợp với): dùng cho luật lệ/chính sách, không đi với V-ing "hiring".',
      'D. as opposed to (thay vì / trái ngược với): ĐÚNG — giới từ ghép nối 2 phương án đối lập (+ V-ing/Noun).',
    ],
    trapTag: 'Contrastive Prepositional Phrase',
    errorCategory: 'Vocabulary',
    relatedVocabIds: ['V068'],
    targetSeconds: 24,
  },
  {
    id: 'R-P5-40',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Part 5 - Negative Inversion (Not only did...)',
    difficulty: 3,
    prompt: 'Not only _______ the redesigned packaging cut shipping weight by 18 percent, but it also eliminated plastic foam inserts.',
    signalHtml: '<mark class="signal-hl">Not only _______</mark> the redesigned packaging <mark class="signal-hl">cut</mark> (V0) ..., but it also <mark class="signal-hl">eliminated</mark> (V2) -> Đảo ngữ quá khứ: <mark class="signal-hl">did</mark>',
    options: ['was', 'has', 'did', 'does'],
    correctIndex: 2,
    explanationVi: 'Khi cụm phủ định "Not only" đứng đầu câu, mệnh đề ngay sau phải ĐẢO NGỮ (Trợ động từ + S + V). Mệnh đề sau dùng quá khứ đơn ("eliminated") và động từ chính là "cut" (động từ thường) -> đảo trợ động từ "did".',
    optionReasonsVi: [
      'A. was: động từ "to be" không đi với động từ thường "cut" mang nghĩa chủ động có tân ngữ "shipping weight".',
      'B. has: sai hòa hợp thì với vế sau "eliminated" và không tự nhiên bằng quá khứ đơn song song.',
      'C. did: ĐÚNG — đảo ngữ thì quá khứ đơn ("Not only did S + V0, but S also + V2").',
      'D. does: sai thì hiện tại, không song song với động từ quá khứ "eliminated".',
    ],
    trapTag: 'Negative Inversion (Not only + Aux + S + V)',
    errorCategory: 'Grammar',
    targetSeconds: 25,
  },

  // ============================================================================
  // PART 6: TEXT COMPLETION (4 Passages = 16 Questions: R-P6-01 .. R-P6-16)
  // ============================================================================

  // --- Passage P6-G1: E-mail (Upgrade to Cloud Expense Portal) ---
  {
    id: 'R-P6-01',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Tense & Voice',
    difficulty: 2,
    groupId: 'P6-G1',
    passageTitle: 'E-mail: Launch of CloudFlow Expense Portal',
    passageTexts: [
      {
        label: 'E-mail',
        content: `To: All Northbridge Advisory Staff
From: Finance Operations <finance@northbridge-adv.com>
Date: October 8
Subject: Transition to CloudFlow Expense Portal

Dear Colleagues,

Beginning Monday, October 20, all employee travel and client-meal reimbursement claims [1] to our new CloudFlow web portal. The legacy spreadsheet form will remain accessible only for viewing historical records.

To ensure a smooth rollout, completing a twenty-minute online walkthrough is [2] for everyone who submits monthly expenses. You can access the training module through the staff intranet using your regular sign-in credentials.

[3], please continue attaching scanned receipts to the existing Excel template for any trips taken before October 20. [4]. If you encounter login issues after the switch, reach out to the Finance Help Desk at extension 4410.

Best regards,
Claire Sato
Director of Finance Operations`,
      },
    ],
    prompt: 'Select the best option to fill blank [1].',
    signalHtml: '<mark class="signal-hl">Beginning Monday, October 20</mark>, all... reimbursement claims <mark class="signal-hl">[1] to</mark> our new CloudFlow web portal -> Tương lai bị động',
    options: ['migrated', 'will be migrated', 'have migrated', 'are migrating'],
    correctIndex: 1,
    explanationVi: 'Email gửi ngày 8/10 nói về sự kiện bắt đầu từ thứ Hai 20/10 ("Beginning Monday, October 20") -> thì tương lai. Chủ ngữ "reimbursement claims" (hồ sơ hoàn tiền) là vật và không có tân ngữ trực tiếp phía sau -> dùng bị động tương lai "will be migrated".',
    optionReasonsVi: [
      'A. migrated: sai thì quá khứ (email gửi ngày 8/10 thông báo cho ngày 20/10 sắp tới).',
      'B. will be migrated: ĐÚNG — thì tương lai bị động ("sẽ được chuyển sang cổng CloudFlow mới").',
      'C. have migrated: sai thì hiện tại hoàn thành và sai thể chủ động.',
      'D. are migrating: sai thể chủ động (hồ sơ yêu cầu hoàn tiền không tự di chuyển).',
    ],
    trapTag: 'Date Header Tense Verification',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V016'],
    targetSeconds: 30,
  },
  {
    id: 'R-P6-02',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Context Vocabulary',
    difficulty: 2,
    groupId: 'P6-G1',
    passageTitle: 'E-mail: Launch of CloudFlow Expense Portal',
    passageTexts: [
      {
        label: 'E-mail',
        content: `To: All Northbridge Advisory Staff
From: Finance Operations <finance@northbridge-adv.com>
Date: October 8
Subject: Transition to CloudFlow Expense Portal

Dear Colleagues,

Beginning Monday, October 20, all employee travel and client-meal reimbursement claims [1] to our new CloudFlow web portal. The legacy spreadsheet form will remain accessible only for viewing historical records.

To ensure a smooth rollout, completing a twenty-minute online walkthrough is [2] for everyone who submits monthly expenses. You can access the training module through the staff intranet using your regular sign-in credentials.

[3], please continue attaching scanned receipts to the existing Excel template for any trips taken before October 20. [4]. If you encounter login issues after the switch, reach out to the Finance Help Desk at extension 4410.

Best regards,
Claire Sato
Director of Finance Operations`,
      },
    ],
    prompt: 'Select the best option to fill blank [2].',
    signalHtml: 'To ensure a smooth rollout, completing a twenty-minute online walkthrough is <mark class="signal-hl">[2] for everyone</mark> who submits monthly expenses.',
    options: ['voluntary', 'tentative', 'negligible', 'mandatory'],
    correctIndex: 3,
    explanationVi: 'Ngữ cảnh "To ensure a smooth rollout" (để đảm bảo triển khai suôn sẻ) + "for everyone who submits monthly expenses" -> việc hoàn thành khóa hướng dẫn 20 phút là BẮT BUỘC ("mandatory").',
    optionReasonsVi: [
      'A. voluntary (tự nguyện): trái ngược với mục đích bắt buộc đảm bảo triển khai đồng bộ toàn công ty.',
      'B. tentative (tạm thời / dự kiến): dùng cho lịch trình hoặc kế hoạch chưa chốt, không dùng cho yêu cầu đào tạo.',
      'C. negligible (không đáng kể): sai nghĩa hoàn toàn.',
      'D. mandatory (bắt buộc): ĐÚNG — collocation cực quen thuộc trong email chính sách ("training is mandatory for...").',
    ],
    trapTag: 'Workplace Policy Vocab',
    errorCategory: 'Vocabulary',
    relatedVocabIds: ['V057'],
    targetSeconds: 30,
  },
  {
    id: 'R-P6-03',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Discourse Connector',
    difficulty: 2,
    groupId: 'P6-G1',
    passageTitle: 'E-mail: Launch of CloudFlow Expense Portal',
    passageTexts: [
      {
        label: 'E-mail',
        content: `To: All Northbridge Advisory Staff
From: Finance Operations <finance@northbridge-adv.com>
Date: October 8
Subject: Transition to CloudFlow Expense Portal

Dear Colleagues,

Beginning Monday, October 20, all employee travel and client-meal reimbursement claims [1] to our new CloudFlow web portal. The legacy spreadsheet form will remain accessible only for viewing historical records.

To ensure a smooth rollout, completing a twenty-minute online walkthrough is [2] for everyone who submits monthly expenses. You can access the training module through the staff intranet using your regular sign-in credentials.

[3], please continue attaching scanned receipts to the existing Excel template for any trips taken before October 20. [4]. If you encounter login issues after the switch, reach out to the Finance Help Desk at extension 4410.

Best regards,
Claire Sato
Director of Finance Operations`,
      },
    ],
    prompt: 'Select the best option to fill blank [3].',
    signalHtml: '<mark class="signal-hl">[3]</mark>, please <mark class="signal-hl">continue</mark> attaching scanned receipts to the existing Excel template for any trips taken <mark class="signal-hl">before October 20</mark>.',
    options: ['Meanwhile', 'Otherwise', 'Nevertheless', 'Consequently'],
    correctIndex: 0,
    explanationVi: 'Đoạn trước nói về hệ thống mới bắt đầu từ 20/10 và khóa tập huấn; câu chứa [3] hướng dẫn nhân viên "tiếp tục dùng mẫu Excel cũ cho các chuyến đi TRƯỚC ngày 20/10" -> diễn tả việc làm trong thời gian chờ đợi chuyển đổi -> chọn "Meanwhile" (= In the meantime).',
    optionReasonsVi: [
      'A. Meanwhile (Trong thời gian đó / Trong khi chờ đợi): ĐÚNG — nối hoàn hảo giai đoạn chuyển tiếp trước ngày 20/10.',
      'B. Otherwise (Nếu không thì): dùng để nêu hậu quả khi không làm theo câu trước, sai logic ở đây.',
      'C. Nevertheless (Tuy nhiên): câu này không tương phản với việc truy cập module đào tạo ở câu trước.',
      'D. Consequently (Do đó): dùng mẫu Excel cũ không phải là kết quả của việc đăng nhập module đào tạo.',
    ],
    trapTag: 'Discourse Transition: Interim Period',
    errorCategory: 'Paraphrase',
    relatedVocabIds: ['V072', 'V076'],
    targetSeconds: 32,
  },
  {
    id: 'R-P6-04',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Sentence Insertion (Chèn câu)',
    difficulty: 3,
    groupId: 'P6-G1',
    passageTitle: 'E-mail: Launch of CloudFlow Expense Portal',
    passageTexts: [
      {
        label: 'E-mail',
        content: `To: All Northbridge Advisory Staff
From: Finance Operations <finance@northbridge-adv.com>
Date: October 8
Subject: Transition to CloudFlow Expense Portal

Dear Colleagues,

Beginning Monday, October 20, all employee travel and client-meal reimbursement claims [1] to our new CloudFlow web portal. The legacy spreadsheet form will remain accessible only for viewing historical records.

To ensure a smooth rollout, completing a twenty-minute online walkthrough is [2] for everyone who submits monthly expenses. You can access the training module through the staff intranet using your regular sign-in credentials.

[3], please continue attaching scanned receipts to the existing Excel template for any trips taken before October 20. [4]. If you encounter login issues after the switch, reach out to the Finance Help Desk at extension 4410.

Best regards,
Claire Sato
Director of Finance Operations`,
      },
    ],
    prompt: 'Which sentence best fits in blank [4]?',
    signalHtml: 'Câu trước: "...existing Excel template for any trips taken before October 20." -> <mark class="signal-hl">[4] phải móc nối chủ thể "paper/old claims trước 20/10"</mark> -> Câu sau: "If you encounter login issues after the switch..."',
    options: [
      'The new headquarters café will also open on the first floor next month.',
      'All international flights must be booked exclusively through our partner airline.',
      'Those earlier submissions will be processed under the current five-day payout cycle.',
      'Ms. Sato has worked in corporate accounting for more than fifteen years.',
    ],
    correctIndex: 2,
    explanationVi: 'Kỹ thuật móc nối (Cohesion) cho câu Chèn câu: đại từ chỉ định "Those earlier submissions" (những hồ sơ nộp trước đó) móc nối trực tiếp vào "trips taken before October 20" ở câu ngay trước, rồi câu ngay sau mới chuyển sang xử lý sự cố đăng nhập "after the switch"!',
    optionReasonsVi: [
      'A. Quán cà phê tầng 1: lạc đề hoàn toàn so với chủ đề cổng hoàn trả chi phí.',
      'B. Chính sách đặt vé máy bay quốc tế: thêm quy định ngoài lề không liên kết với câu trước (Excel template) hay câu sau (login issues).',
      'C. "Those earlier submissions...": ĐÚNG — cụm "Those earlier submissions" liên kết trực tiếp với các chuyến đi trước 20/10 vừa nhắc ở câu trước.',
      'D. Thâm niên của cô Sato: không phù hợp trong một email thông báo nghiệp vụ nội bộ do chính cô gửi.',
    ],
    trapTag: 'Chèn câu: Pronoun & Topic Anchor',
    errorCategory: 'Inference',
    targetSeconds: 40,
  },

  // --- Passage P6-G2: Memo (East Wing Laboratory Renovation) ---
  {
    id: 'R-P6-05',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Context Vocabulary',
    difficulty: 2,
    groupId: 'P6-G2',
    passageTitle: 'Memo: East Wing Ventilation & Lab Upgrade',
    passageTexts: [
      {
        label: 'Internal Memo',
        content: `MEMORANDUM
To: Materials Research Team
From: Facilities Management
Date: March 3
Subject: Temporary Lab Relocation

Starting March 16, the East Wing testing laboratories will [1] a three-week ventilation and electrical overhaul. During this period, access to Rooms E-201 through E-208 will be restricted exclusively to licensed contractors.

[2]. Dedicated power outlets and cold-storage lockers have already been reserved there for your ongoing polymer trials.

[3], we ask each lead researcher to label all fragile instruments by 3:00 P.M. on Friday, March 13, so our moving crew can transport them safely over the weekend. Please submit any special handling requests [4] using the Facilities Portal so nothing is overlooked.`,
      },
    ],
    prompt: 'Select the best option to fill blank [1].',
    signalHtml: 'the East Wing testing laboratories will <mark class="signal-hl">[1] a three-week ventilation and electrical overhaul</mark> (collocation: undergo + overhaul/renovation)',
    options: ['undergo', 'undertake', 'overcome', 'oversee'],
    correctIndex: 0,
    explanationVi: 'Chủ ngữ là địa điểm ("testing laboratories" — vật) + tân ngữ "a three-week overhaul" (đợt đại tu 3 tuần) -> collocation chuẩn TOEIC là "undergo + renovation/overhaul/inspection" (trải qua đợt cải tạo/đại tu).',
    optionReasonsVi: [
      'A. undergo (trải qua): ĐÚNG — dùng cho tòa nhà/phòng ốc trải qua sửa chữa, cải tạo.',
      'B. undertake (đảm nhận, tiến hành): bẫy gần mặt chữ! "undertake" phải đi với chủ ngữ là người hoặc tổ chức (người đảm nhận dự án).',
      'C. overcome (vượt qua khó khăn): sai nghĩa.',
      'D. oversee (giám sát): đòi hỏi chủ ngữ là người quản lý.',
    ],
    trapTag: 'undergo vs undertake Trap',
    errorCategory: 'Vocabulary',
    relatedVocabIds: ['V033', 'V043'],
    targetSeconds: 30,
  },
  {
    id: 'R-P6-06',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Sentence Insertion (Chèn câu)',
    difficulty: 3,
    groupId: 'P6-G2',
    passageTitle: 'Memo: East Wing Ventilation & Lab Upgrade',
    passageTexts: [
      {
        label: 'Internal Memo',
        content: `MEMORANDUM
To: Materials Research Team
From: Facilities Management
Date: March 3
Subject: Temporary Lab Relocation

Starting March 16, the East Wing testing laboratories will [1] a three-week ventilation and electrical overhaul. During this period, access to Rooms E-201 through E-208 will be restricted exclusively to licensed contractors.

[2]. Dedicated power outlets and cold-storage lockers have already been reserved there for your ongoing polymer trials.

[3], we ask each lead researcher to label all fragile instruments by 3:00 P.M. on Friday, March 13, so our moving crew can transport them safely over the weekend. Please submit any special handling requests [4] using the Facilities Portal so nothing is overlooked.`,
      },
    ],
    prompt: 'Which sentence best fits in blank [2]?',
    signalHtml: 'Câu ngay sau [2]: "...have already been reserved <mark class="signal-hl">there</mark> for your ongoing polymer trials." -> <mark class="signal-hl">[2] BẮT BUỘC phải nêu tên 1 địa điểm cụ thể!</mark>',
    options: [
      'The contractor submitted the lowest bid among four engineering firms.',
      'New visitor parking permits will take effect on the first of April.',
      'Polymer trials yielded promising durability metrics in last quarter’s review.',
      'All research personnel will temporarily relocate to the West Annex on the second floor.',
    ],
    correctIndex: 3,
    explanationVi: 'Mấu chốt vàng nằm ở trạng từ chỉ nơi chốn "there" (tại đó) trong câu ngay sau [2]! Để từ "there" có nghĩa, câu ở vị trí [2] BẮT BUỘC phải giới thiệu địa điểm chuyển đến mới -> "the West Annex on the second floor".',
    optionReasonsVi: [
      'A. Nhà thầu nộp giá thấp nhất: không nhắc tới địa điểm nào cho từ "there" ở câu sau.',
      'B. Giấy phép đỗ xe cho khách: lạc đề và không phải địa điểm đặt tủ lạnh bảo quản mẫu thí nghiệm.',
      'C. Kết quả thử nghiệm polymer quý trước: lặp từ "polymer trials" để đánh bẫy nhưng KHÔNG có địa điểm cho "there"!',
      'D. Chuyển tạm sang West Annex tầng 2: ĐÚNG — giải thích trực tiếp từ "there" ở câu sau và khớp tiêu đề "Temporary Lab Relocation".',
    ],
    trapTag: 'Chèn câu: Backward Pointer ("there")',
    errorCategory: 'Inference',
    relatedVocabIds: ['V048'],
    targetSeconds: 40,
  },
  {
    id: 'R-P6-07',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Discourse Connector',
    difficulty: 2,
    groupId: 'P6-G2',
    passageTitle: 'Memo: East Wing Ventilation & Lab Upgrade',
    passageTexts: [
      {
        label: 'Internal Memo',
        content: `MEMORANDUM
To: Materials Research Team
From: Facilities Management
Date: March 3
Subject: Temporary Lab Relocation

Starting March 16, the East Wing testing laboratories will [1] a three-week ventilation and electrical overhaul. During this period, access to Rooms E-201 through E-208 will be restricted exclusively to licensed contractors.

[2]. Dedicated power outlets and cold-storage lockers have already been reserved there for your ongoing polymer trials.

[3], we ask each lead researcher to label all fragile instruments by 3:00 P.M. on Friday, March 13, so our moving crew can transport them safely over the weekend. Please submit any special handling requests [4] using the Facilities Portal so nothing is overlooked.`,
      },
    ],
    prompt: 'Select the best option to fill blank [3].',
    signalHtml: 'Phòng lab phải dời sang West Annex cuối tuần này -> <mark class="signal-hl">[3]</mark>, we ask each lead researcher to label all fragile instruments by Friday -> Quan hệ <mark class="signal-hl">nhân quả (Vì vậy)</mark>',
    options: ['However', 'Instead', 'Accordingly', 'Otherwise'],
    correctIndex: 2,
    explanationVi: 'Vì nhóm nghiên cứu phải chuyển phòng lab tạm sang West Annex trước ngày 16/3, "Vì vậy / Theo đó" ("Accordingly") ban quản lý yêu cầu trưởng nhóm dán nhãn thiết bị dễ vỡ trước chiều thứ Sáu 13/3.',
    optionReasonsVi: [
      'A. However (Tuy nhiên): sai vì không có sự tương phản giữa việc chuyển phòng và việc dán nhãn thiết bị.',
      'B. Instead (Thay vào đó): sai vì không thay thế hành động nào ở câu trước.',
      'C. Accordingly (Theo đó / Vì vậy): ĐÚNG — dẫn ra hành động cần làm tương ứng với tình huống chuyển địa điểm vừa nêu.',
      'D. Otherwise (Nếu không thì): sai logic nhân quả.',
    ],
    trapTag: 'Discourse Transition: Cause-Action',
    errorCategory: 'Paraphrase',
    relatedVocabIds: ['V075'],
    targetSeconds: 30,
  },
  {
    id: 'R-P6-08',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Word Form (Adv modifying Verb)',
    difficulty: 2,
    groupId: 'P6-G2',
    passageTitle: 'Memo: East Wing Ventilation & Lab Upgrade',
    passageTexts: [
      {
        label: 'Internal Memo',
        content: `MEMORANDUM
To: Materials Research Team
From: Facilities Management
Date: March 3
Subject: Temporary Lab Relocation

Starting March 16, the East Wing testing laboratories will [1] a three-week ventilation and electrical overhaul. During this period, access to Rooms E-201 through E-208 will be restricted exclusively to licensed contractors.

[2]. Dedicated power outlets and cold-storage lockers have already been reserved there for your ongoing polymer trials.

[3], we ask each lead researcher to label all fragile instruments by 3:00 P.M. on Friday, March 13, so our moving crew can transport them safely over the weekend. Please submit any special handling requests [4] using the Facilities Portal so nothing is overlooked.`,
      },
    ],
    prompt: 'Select the best option to fill blank [4].',
    signalHtml: 'Please <mark class="signal-hl">submit</mark> any special handling requests <mark class="signal-hl">[4]</mark> (động từ + tân ngữ đã đầy đủ -> cần Trạng từ)',
    options: ['prompt', 'promptly', 'promptness', 'prompted'],
    correctIndex: 1,
    explanationVi: 'Cụm "submit any special handling requests" đã đầy đủ động từ + tân ngữ. Vị trí [4] cần trạng từ "promptly" (nhanh chóng / kịp thời) để bổ nghĩa cho động từ "submit".',
    optionReasonsVi: [
      'A. prompt (adj/v): tính từ không thể đứng sau danh từ "requests" để bổ nghĩa cho động từ "submit".',
      'B. promptly (adv): ĐÚNG — trạng từ bổ nghĩa cho hành động "submit" (vui lòng gửi yêu cầu kịp thời).',
      'C. promptness (n): danh từ, không phù hợp đứng liền sau cụm danh từ tân ngữ "requests".',
      'D. prompted (V2/V3): làm sai cấu trúc động từ của câu mệnh lệnh.',
    ],
    trapTag: 'Verb + Object + Adverb',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V017'],
    targetSeconds: 25,
  },

  // --- Passage P6-G3: Notice (Harborview Commuter Ferry Schedule Revision) ---
  {
    id: 'R-P6-09',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Tense & S-V Agreement',
    difficulty: 2,
    groupId: 'P6-G3',
    passageTitle: 'Public Notice: Harborview Commuter Ferry Revision',
    passageTexts: [
      {
        label: 'Transit Notice',
        content: `HARBORVIEW FERRY AUTHORITY — SERVICE UPDATE

Over the past six months, morning commuter ridership between Bayside Terminal and Pier 4 [1] by nearly twenty-two percent. To ease crowding during peak hours, an additional express vessel will enter service on Monday, May 4, departing Bayside at 7:40 A.M.

[2], all evening ferries departing after 6:00 P.M. will now feature upgraded seating and faster onboard Wi-Fi. Monthly pass holders are also eligible for [3] bicycle storage on the lower deck throughout the summer season.

[4]. Updated pocket timetables are available at every ticket kiosk and on our mobile app.`,
      },
    ],
    prompt: 'Select the best option to fill blank [1].',
    signalHtml: '<mark class="signal-hl">Over the past six months</mark>, morning commuter <mark class="signal-hl">ridership</mark> (danh từ không đếm được, số ít) <mark class="signal-hl">[1]</mark>',
    options: ['will rise', 'had risen', 'has risen', 'were rising'],
    correctIndex: 2,
    explanationVi: 'Dấu hiệu kinh điển của thì Hiện tại hoàn thành: "Over the past six months" (Trong suốt 6 tháng qua). Chủ ngữ "ridership" (lượng hành khách) là danh từ không đếm được (số ít) -> "has risen".',
    optionReasonsVi: [
      'A. will rise: sai thì tương lai, mâu thuẫn với "Over the past six months".',
      'B. had risen: quá khứ hoàn thành cần một mốc quá khứ thứ hai đứng sau nó, không dùng cho khoảng thời gian tính đến hiện tại.',
      'C. has risen: ĐÚNG — Hiện tại hoàn thành số ít khớp "Over the past six months" và chủ ngữ "ridership".',
      'D. were rising: sai cả số nhiều lẫn thì quá khứ tiếp diễn.',
    ],
    trapTag: 'Over the past + Time -> Present Perfect',
    errorCategory: 'Grammar',
    targetSeconds: 28,
  },
  {
    id: 'R-P6-10',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Discourse Connector',
    difficulty: 2,
    groupId: 'P6-G3',
    passageTitle: 'Public Notice: Harborview Commuter Ferry Revision',
    passageTexts: [
      {
        label: 'Transit Notice',
        content: `HARBORVIEW FERRY AUTHORITY — SERVICE UPDATE

Over the past six months, morning commuter ridership between Bayside Terminal and Pier 4 [1] by nearly twenty-two percent. To ease crowding during peak hours, an additional express vessel will enter service on Monday, May 4, departing Bayside at 7:40 A.M.

[2], all evening ferries departing after 6:00 P.M. will now feature upgraded seating and faster onboard Wi-Fi. Monthly pass holders are also eligible for [3] bicycle storage on the lower deck throughout the summer season.

[4]. Updated pocket timetables are available at every ticket kiosk and on our mobile app.`,
      },
    ],
    prompt: 'Select the best option to fill blank [2].',
    signalHtml: 'Đoạn 1: thêm tàu tốc hành buổi sáng -> <mark class="signal-hl">[2]</mark>, tàu buổi tối được nâng cấp ghế và Wi-Fi -> <mark class="signal-hl">Bổ sung tiện ích cùng chiều</mark>',
    options: ['Nonetheless', 'Furthermore', 'Otherwise', 'Instead'],
    correctIndex: 1,
    explanationVi: 'Đoạn 1 nêu cải tiến dịch vụ buổi sáng (thêm chuyến 7:40 A.M.), đoạn 2 tiếp tục liệt kê thêm cải tiến buổi tối (nâng cấp ghế và Wi-Fi) -> chọn trạng từ liên kết bổ sung "Furthermore" (Hơn nữa / Ngoài ra).',
    optionReasonsVi: [
      'A. Nonetheless (Tuy nhiên): sai vì hai câu đều là tin tốt/nâng cấp dịch vụ, không tương phản.',
      'B. Furthermore (Hơn nữa): ĐÚNG — bổ sung thêm một nâng cấp tích cực song song với đoạn 1.',
      'C. Otherwise (Nếu không thì): sai logic.',
      'D. Instead (Thay vào đó): việc nâng cấp tàu tối không thay thế chuyến tàu sáng.',
    ],
    trapTag: 'Discourse Transition: Addition',
    errorCategory: 'Paraphrase',
    relatedVocabIds: ['V071'],
    targetSeconds: 28,
  },
  {
    id: 'R-P6-11',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Context Vocabulary',
    difficulty: 2,
    groupId: 'P6-G3',
    passageTitle: 'Public Notice: Harborview Commuter Ferry Revision',
    passageTexts: [
      {
        label: 'Transit Notice',
        content: `HARBORVIEW FERRY AUTHORITY — SERVICE UPDATE

Over the past six months, morning commuter ridership between Bayside Terminal and Pier 4 [1] by nearly twenty-two percent. To ease crowding during peak hours, an additional express vessel will enter service on Monday, May 4, departing Bayside at 7:40 A.M.

[2], all evening ferries departing after 6:00 P.M. will now feature upgraded seating and faster onboard Wi-Fi. Monthly pass holders are also eligible for [3] bicycle storage on the lower deck throughout the summer season.

[4]. Updated pocket timetables are available at every ticket kiosk and on our mobile app.`,
      },
    ],
    prompt: 'Select the best option to fill blank [3].',
    signalHtml: 'Monthly pass holders are also <mark class="signal-hl">eligible for [3] bicycle storage</mark> (quyền lợi ưu đãi -> miễn phí: complimentary)',
    options: ['complimentary', 'prohibitive', 'preliminary', 'unanimous'],
    correctIndex: 0,
    explanationVi: 'Cụm "eligible for..." báo hiệu một đặc quyền/ưu đãi dành cho người mua vé tháng -> "complimentary bicycle storage" (gửi xe đạp miễn phí ở boong dưới).',
    optionReasonsVi: [
      'A. complimentary (miễn phí): ĐÚNG — quyền lợi tặng kèm cho chủ thẻ tháng (= free of charge).',
      'B. prohibitive (đắt cắt cổ / mang tính cấm đoán): ngược nghĩa với đặc quyền ưu đãi.',
      'C. preliminary (sơ bộ / ban đầu): không hợp với dịch vụ gửi xe đạp.',
      'D. unanimous (nhất trí hoàn toàn): dùng cho phiếu bầu/quyết định, không dùng cho chỗ gửi xe.',
    ],
    trapTag: 'TOEIC High-Freq Paraphrase (free = complimentary)',
    errorCategory: 'Vocabulary',
    relatedVocabIds: ['V041'],
    targetSeconds: 28,
  },
  {
    id: 'R-P6-12',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Sentence Insertion (Chèn câu)',
    difficulty: 3,
    groupId: 'P6-G3',
    passageTitle: 'Public Notice: Harborview Commuter Ferry Revision',
    passageTexts: [
      {
        label: 'Transit Notice',
        content: `HARBORVIEW FERRY AUTHORITY — SERVICE UPDATE

Over the past six months, morning commuter ridership between Bayside Terminal and Pier 4 [1] by nearly twenty-two percent. To ease crowding during peak hours, an additional express vessel will enter service on Monday, May 4, departing Bayside at 7:40 A.M.

[2], all evening ferries departing after 6:00 P.M. will now feature upgraded seating and faster onboard Wi-Fi. Monthly pass holders are also eligible for [3] bicycle storage on the lower deck throughout the summer season.

[4]. Updated pocket timetables are available at every ticket kiosk and on our mobile app.`,
      },
    ],
    prompt: 'Which sentence best fits in blank [4]?',
    signalHtml: 'Câu ngay sau [4]: "<mark class="signal-hl">Updated pocket timetables</mark> are available at every ticket kiosk and on our mobile app." -> [4] phải nói về <mark class="signal-hl">lịch chạy tàu / thay đổi giờ tàu</mark>!',
    options: [
      'A local seafood restaurant recently leased retail space beside Pier 4.',
      'Life jackets are inspected annually by maritime safety officials.',
      'Harborview Ferry Authority was founded in 1978 with two wooden boats.',
      'Minor adjustments to midday weekend departures will also take effect on May 4.',
    ],
    correctIndex: 3,
    explanationVi: 'Câu ngay sau [4] thông báo nơi lấy "Updated pocket timetables" (lịch trình bỏ túi đã cập nhật). Do đó, câu mở đầu đoạn cuối [4] phải đề cập đến việc điều chỉnh giờ khởi hành (midday weekend departures) cùng mốc ngày May 4 để tạo cầu nối hoàn chỉnh.',
    optionReasonsVi: [
      'A. Nhà hàng hải sản thuê mặt bằng: lạc đề, không nối được với lịch chạy tàu ở câu sau.',
      'B. Kiểm định áo phao hằng năm: không liên quan đến "Updated pocket timetables".',
      'C. Lịch sử thành lập năm 1978: thông tin nền lịch sử thừa thãi trong thông báo cập nhật lịch tàu.',
      'D. Điều chỉnh nhỏ đối với giờ khởi hành giữa trưa cuối tuần từ 4/5: ĐÚNG — dẫn trực tiếp sang câu phát lịch trình cập nhật ("Updated pocket timetables").',
    ],
    trapTag: 'Chèn câu: Forward Cohesion to Next Sentence',
    errorCategory: 'Inference',
    targetSeconds: 40,
  },

  // --- Passage P6-G4: Article (Verve Roasters Expands Regional Distribution) ---
  {
    id: 'R-P6-13',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Tense (Past Simple with Specific Date)',
    difficulty: 2,
    groupId: 'P6-G4',
    passageTitle: 'Business Brief: Verve Roasters Expands Distribution',
    passageTexts: [
      {
        label: 'News Article',
        content: `PORTLAND — Specialty coffee producer Verve Roasters announced on Thursday that it [1] a 40,000-square-foot bottling and warehousing complex in Tacoma last month. The facility is part of a $6 million plan to supply supermarkets across the Pacific Northwest.

Until recently, Verve struggled to keep enough chilled cold-brew cans in [2] during peak summer months because its original Portland roastery operated at full capacity. [3].

[4], chief executive Nora Lindqvist emphasized that Verve will not raise wholesale prices this year, noting that bulk packaging contracts will offset the higher freight costs.`,
      },
    ],
    prompt: 'Select the best option to fill blank [1].',
    signalHtml: 'announced on Thursday that it <mark class="signal-hl">[1]</mark> a... complex in Tacoma <mark class="signal-hl">last month</mark> (Mốc quá khứ xác định -> Quá khứ đơn!)',
    options: ['will acquire', 'acquires', 'has acquired', 'acquired'],
    correctIndex: 3,
    explanationVi: 'Cuối mệnh đề có mốc thời gian quá khứ xác định rõ ràng là "last month" (tháng trước) -> bắt buộc chia Quá khứ đơn "acquired" (không dùng Hiện tại hoàn thành với "last month").',
    optionReasonsVi: [
      'A. will acquire: sai thì tương lai, mâu thuẫn với "last month".',
      'B. acquires: sai thì hiện tại đơn.',
      'C. has acquired: bẫy Hiện tại hoàn thành! Không dùng Present Perfect khi có mốc quá khứ đã chấm dứt như "last month".',
      'D. acquired: ĐÚNG — thì Quá khứ đơn chủ động khớp chính xác với "last month".',
    ],
    trapTag: 'Past Simple vs Present Perfect ("last month")',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V090'],
    targetSeconds: 28,
  },
  {
    id: 'R-P6-14',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Context Vocabulary',
    difficulty: 2,
    groupId: 'P6-G4',
    passageTitle: 'Business Brief: Verve Roasters Expands Distribution',
    passageTexts: [
      {
        label: 'News Article',
        content: `PORTLAND — Specialty coffee producer Verve Roasters announced on Thursday that it [1] a 40,000-square-foot bottling and warehousing complex in Tacoma last month. The facility is part of a $6 million plan to supply supermarkets across the Pacific Northwest.

Until recently, Verve struggled to keep enough chilled cold-brew cans in [2] during peak summer months because its original Portland roastery operated at full capacity. [3].

[4], chief executive Nora Lindqvist emphasized that Verve will not raise wholesale prices this year, noting that bulk packaging contracts will offset the higher freight costs.`,
      },
    ],
    prompt: 'Select the best option to fill blank [2].',
    signalHtml: 'struggled to keep enough chilled cold-brew cans <mark class="signal-hl">in [2]</mark> during peak summer months (tồn kho / có sẵn hàng -> in inventory / stock)',
    options: ['tenure', 'inventory', 'liability', 'appraisal'],
    correctIndex: 1,
    explanationVi: 'Cụm "keep enough [products] in inventory" (giữ đủ lượng hàng trong kho) khớp chính xác với bối cảnh nhà xưởng cũ chạy hết công suất nên thiếu hàng mùa hè.',
    optionReasonsVi: [
      'A. tenure (nhiệm kỳ / thâm niên): từ vựng HR, sai ngữ cảnh kho hàng.',
      'B. inventory (hàng tồn kho): ĐÚNG — "in inventory" (= in stock, sẵn hàng trong kho).',
      'C. liability (trách nhiệm pháp lý / khoản nợ): từ vựng pháp lý/tài chính, sai nghĩa.',
      'D. appraisal (sự đánh giá hiệu suất/tài sản): không hợp cụm "keep cans in...".',
    ],
    trapTag: 'Business Logistics Collocation',
    errorCategory: 'Vocabulary',
    relatedVocabIds: ['V081'],
    targetSeconds: 28,
  },
  {
    id: 'R-P6-15',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Sentence Insertion (Chèn câu)',
    difficulty: 3,
    groupId: 'P6-G4',
    passageTitle: 'Business Brief: Verve Roasters Expands Distribution',
    passageTexts: [
      {
        label: 'News Article',
        content: `PORTLAND — Specialty coffee producer Verve Roasters announced on Thursday that it [1] a 40,000-square-foot bottling and warehousing complex in Tacoma last month. The facility is part of a $6 million plan to supply supermarkets across the Pacific Northwest.

Until recently, Verve struggled to keep enough chilled cold-brew cans in [2] during peak summer months because its original Portland roastery operated at full capacity. [3].

[4], chief executive Nora Lindqvist emphasized that Verve will not raise wholesale prices this year, noting that bulk packaging contracts will offset the higher freight costs.`,
      },
    ],
    prompt: 'Which sentence best fits in blank [3]?',
    signalHtml: 'Câu trước [3]: nhà xưởng cũ quá tải không đủ hàng cold-brew -> [3] giải thích <mark class="signal-hl">nhà xưởng Tacoma mới giải quyết nút thắt này như thế nào</mark> (với chi phí vận hành/vận tải cao hơn được nhắc ở đoạn 3).',
    options: [
      'With the Tacoma site online, daily canning output is expected to triple while adding refrigerated truck routes.',
      'Consumers can also purchase ceramic coffee mugs at the company’s downtown café.',
      'Several rival tea brands held a tasting festival in Seattle earlier this spring.',
      'Ms. Lindqvist earned an architecture degree before joining the beverage industry.',
    ],
    correctIndex: 0,
    explanationVi: 'Đoạn 2 nêu khó khăn về sản lượng lon cold-brew do xưởng Portland quá tải; đoạn 3 lại bất ngờ nhắc tới "offset the higher freight costs" (bù đắp chi phí vận tải cao hơn). Câu A nối liền cả hai đầu: xưởng Tacoma tăng gấp ba sản lượng đóng lon VÀ bổ sung tuyến xe tải lạnh (giải thích cụm "higher freight costs" ở câu sau)!',
    optionReasonsVi: [
      'A. Xưởng Tacoma giúp tăng gấp ba sản lượng đóng lon và thêm tuyến xe tải lạnh: ĐÚNG — giải quyết trực tiếp bài toán thiếu hàng ở câu trước và mở đường cho chi tiết "higher freight costs" ở đoạn sau.',
      'B. Bán cốc gốm tại quán cà phê trung tâm: lạc đề bán lẻ nhỏ lẻ.',
      'C. Các hãng trà đối thủ tổ chức lễ hội: không liên quan đến chuỗi cung ứng của Verve.',
      'D. Bằng cấp kiến trúc của CEO: thông tin tiểu sử ngoài lề.',
    ],
    trapTag: 'Chèn câu: Problem-Solution Bridge',
    errorCategory: 'Inference',
    targetSeconds: 42,
  },
  {
    id: 'R-P6-16',
    part: 6,
    sourceType: 'AI-Generated',
    subType: 'Part 6 - Discourse Connector',
    difficulty: 3,
    groupId: 'P6-G4',
    passageTitle: 'Business Brief: Verve Roasters Expands Distribution',
    passageTexts: [
      {
        label: 'News Article',
        content: `PORTLAND — Specialty coffee producer Verve Roasters announced on Thursday that it [1] a 40,000-square-foot bottling and warehousing complex in Tacoma last month. The facility is part of a $6 million plan to supply supermarkets across the Pacific Northwest.

Until recently, Verve struggled to keep enough chilled cold-brew cans in [2] during peak summer months because its original Portland roastery operated at full capacity. [3].

[4], chief executive Nora Lindqvist emphasized that Verve will not raise wholesale prices this year, noting that bulk packaging contracts will offset the higher freight costs.`,
      },
    ],
    prompt: 'Select the best option to fill blank [4].',
    signalHtml: 'Đầu tư $6 triệu + thêm chi phí vận tải lạnh -> <mark class="signal-hl">[4]</mark>, CEO nhấn mạnh công ty <mark class="signal-hl">sẽ KHÔNG tăng giá sỉ</mark> năm nay -> Quan hệ <mark class="signal-hl">Tương phản (Tuy nhiên)</mark>!',
    options: ['Therefore', 'Likewise', 'Nevertheless', 'Specifically'],
    correctIndex: 2,
    explanationVi: 'Thông thường chi $6 triệu mở nhà máy và phát sinh thêm chi phí vận tải lạnh sẽ khiến doanh nghiệp tăng giá bán. Nhưng CEO nhấn mạnh "will NOT raise wholesale prices" -> quan hệ TƯƠNG PHẢN rõ rệt -> chọn "Nevertheless" (Tuy nhiên / Dẫu vậy).',
    optionReasonsVi: [
      'A. Therefore (Do đó): sai logic nhân quả (tốn thêm $6 triệu không phải nguyên nhân khiến công ty giữ nguyên giá).',
      'B. Likewise (Tương tự): không có sự so sánh tương đồng với một hãng khác.',
      'C. Nevertheless (Tuy nhiên / Dẫu vậy): ĐÚNG — diễn tả sự tương phản giữa khoản đầu tư/chi phí vận tải tăng với cam kết không tăng giá sỉ.',
      'D. Specifically (Cụ thể là): câu này nêu cam kết giữ giá trái ngược kỳ vọng, không phải giải thích chi tiết thêm cho sản lượng đóng lon.',
    ],
    trapTag: 'Discourse Transition: Unexpected Contrast',
    errorCategory: 'Paraphrase',
    relatedVocabIds: ['V069'],
    targetSeconds: 32,
  },

  // ============================================================================
  // PART 7: READING COMPREHENSION (34 Questions: R-P7-01 .. R-P7-34)
  // ============================================================================

  // --- Single Passage P7-S1 (3 Qs): Notice — Oakridge Civic Library ---
  {
    id: 'R-P7-01',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Notice (Purpose)',
    difficulty: 2,
    groupId: 'P7-S1',
    passageTitle: 'Notice: Oakridge Civic Library Weekend Closure',
    passageTexts: [
      {
        label: 'Public Notice',
        content: `OAKRIDGE CIVIC LIBRARY
IMPORTANT MAINTENANCE NOTICE

The Main Branch on Elm Street will be closed all day on Saturday, August 15, and Sunday, August 16, to install energy-efficient LED lighting across the second-floor reading rooms and upgrade our self-checkout kiosks.

• All physical books and DVDs due on August 15 or 16 will automatically have their due dates extended to Tuesday, August 18, with no late fees applied.
• The exterior book-return chute on the north side of the building will remain open 24 hours a day.
• Patrons needing computer access or printing services over the weekend are welcome to visit our Riverdale Branch on Cedar Avenue, which operates regular hours from 9:00 A.M. to 6:00 P.M.
• Our digital e-book and audiobook catalog will remain accessible online without interruption.

Regular Main Branch hours resume Monday, August 17, at 8:30 A.M. Thank you for your patience.`,
      },
    ],
    prompt: 'Why will the Oakridge Civic Library Main Branch close on August 15 and 16?',
    signalHtml: 'will be closed all day on Saturday, August 15, and Sunday, August 16, <mark class="signal-hl">to install energy-efficient LED lighting... and upgrade our self-checkout kiosks</mark>.',
    options: [
      'To relocate its book collection to the Riverdale Branch',
      'To replace lighting fixtures and update checkout equipment',
      'To host a municipal staff training workshop',
      'To repair a malfunctioning exterior book-return chute',
    ],
    correctIndex: 1,
    explanationVi: 'Thông báo nêu rõ lý do đóng cửa là để lắp đèn LED tiết kiệm năng lượng ("install energy-efficient LED lighting") và nâng cấp ki-ốt tự mượn sách ("upgrade our self-checkout kiosks") -> paraphrase thành "replace lighting fixtures and update checkout equipment".',
    optionReasonsVi: [
      'A. Di dời kho sách sang chi nhánh Riverdale: sai — chi nhánh Riverdale chỉ được gợi ý làm nơi dùng máy tính/in ấn thay thế cuối tuần.',
      'B. Thay hệ thống đèn và nâng cấp thiết bị tự mượn trả: ĐÚNG — paraphrase chính xác của "install LED lighting... and upgrade self-checkout kiosks".',
      'C. Tổ chức hội thảo tập huấn nhân viên: không hề được nhắc trong văn bản.',
      'D. Sửa khe trả sách bên ngoài: sai — khe trả sách bên ngoài vẫn mở cửa 24/24.',
    ],
    trapTag: 'Paraphrase Verification',
    errorCategory: 'Paraphrase',
    targetSeconds: 45,
  },
  {
    id: 'R-P7-02',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Notice (NOT True Trap)',
    difficulty: 2,
    groupId: 'P7-S1',
    passageTitle: 'Notice: Oakridge Civic Library Weekend Closure',
    passageTexts: [
      {
        label: 'Public Notice',
        content: `OAKRIDGE CIVIC LIBRARY
IMPORTANT MAINTENANCE NOTICE

The Main Branch on Elm Street will be closed all day on Saturday, August 15, and Sunday, August 16, to install energy-efficient LED lighting across the second-floor reading rooms and upgrade our self-checkout kiosks.

• All physical books and DVDs due on August 15 or 16 will automatically have their due dates extended to Tuesday, August 18, with no late fees applied.
• The exterior book-return chute on the north side of the building will remain open 24 hours a day.
• Patrons needing computer access or printing services over the weekend are welcome to visit our Riverdale Branch on Cedar Avenue, which operates regular hours from 9:00 A.M. to 6:00 P.M.
• Our digital e-book and audiobook catalog will remain accessible online without interruption.

Regular Main Branch hours resume Monday, August 17, at 8:30 A.M. Thank you for your patience.`,
      },
    ],
    prompt: 'Which of the following is NOT true according to the notice?',
    signalHtml: 'All physical books and DVDs due on August 15 or 16 will <mark class="signal-hl">automatically</mark> have their due dates extended to Tuesday, August 18 (KHÔNG cần gọi điện gia hạn!).',
    options: [
      'Online e-book borrowing will continue uninterrupted over the weekend.',
      'Printing services will still be available at a different library branch.',
      'Visitors can drop off borrowed books outside the Main Branch during the closure.',
      'Cardholders must contact a librarian to extend August 15 due dates.',
    ],
    correctIndex: 3,
    explanationVi: 'Câu hỏi NOT: Gạch đầu dòng 1 ghi rõ hạn trả sách ngày 15 và 16/8 sẽ TỰ ĐỘNG được gia hạn đến thứ Ba 18/8 ("automatically have their due dates extended"), hoàn toàn không yêu cầu độc giả phải liên hệ thủ thư!',
    optionReasonsVi: [
      'A. ĐÚNG với bài ("digital e-book... will remain accessible online without interruption") -> loại vì hỏi NOT.',
      'B. ĐÚNG với bài (có thể đến Riverdale Branch để in ấn) -> loại.',
      'C. ĐÚNG với bài ("exterior book-return chute... will remain open 24 hours") -> loại.',
      'D. SAI với bài (bắt phải liên hệ thủ thư để gia hạn): ĐÚNG LÀ ĐÁP ÁN CẦN CHỌN vì thực tế được gia hạn TỰ ĐỘNG.',
    ],
    trapTag: 'NOT Question: Automatic vs Manual Trap',
    errorCategory: 'Attention',
    targetSeconds: 50,
  },
  {
    id: 'R-P7-03',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Notice (Detail Verification)',
    difficulty: 2,
    groupId: 'P7-S1',
    passageTitle: 'Notice: Oakridge Civic Library Weekend Closure',
    passageTexts: [
      {
        label: 'Public Notice',
        content: `OAKRIDGE CIVIC LIBRARY
IMPORTANT MAINTENANCE NOTICE

The Main Branch on Elm Street will be closed all day on Saturday, August 15, and Sunday, August 16, to install energy-efficient LED lighting across the second-floor reading rooms and upgrade our self-checkout kiosks.

• All physical books and DVDs due on August 15 or 16 will automatically have their due dates extended to Tuesday, August 18, with no late fees applied.
• The exterior book-return chute on the north side of the building will remain open 24 hours a day.
• Patrons needing computer access or printing services over the weekend are welcome to visit our Riverdale Branch on Cedar Avenue, which operates regular hours from 9:00 A.M. to 6:00 P.M.
• Our digital e-book and audiobook catalog will remain accessible online without interruption.

Regular Main Branch hours resume Monday, August 17, at 8:30 A.M. Thank you for your patience.`,
      },
    ],
    prompt: 'When will the Main Branch reopen to the public?',
    signalHtml: 'Regular Main Branch hours resume <mark class="signal-hl">Monday, August 17, at 8:30 A.M.</mark> (Cẩn thận bẫy nhầm giờ 9:00 A.M. của Riverdale hoặc ngày 18/8 hạn trả sách!)',
    options: [
      'On Monday at 8:30 A.M.',
      'On Monday at 9:00 A.M.',
      'On Tuesday at 8:30 A.M.',
      'On Sunday at 6:00 P.M.',
    ],
    correctIndex: 0,
    explanationVi: 'Dòng cuối cùng ghi rõ: "Regular Main Branch hours resume Monday, August 17, at 8:30 A.M.". Đừng đọc nhanh rồi nhầm với giờ mở cửa 9:00 A.M. của chi nhánh Riverdale hay ngày 18/8 là hạn trả sách gia hạn!',
    optionReasonsVi: [
      'A. Thứ Hai lúc 8:30 sáng: ĐÚNG — khớp chính xác dòng cuối của thông báo.',
      'B. Thứ Hai lúc 9:00 sáng: bẫy trộn giờ mở cửa của chi nhánh Riverdale (9:00 A.M.).',
      'C. Thứ Ba lúc 8:30 sáng: bẫy trộn ngày gia hạn trả sách (Tuesday, August 18).',
      'D. Chủ Nhật lúc 6:00 chiều: bẫy trộn giờ đóng cửa của Riverdale và ngày đóng cửa cuối tuần.',
    ],
    trapTag: 'Date/Time Mix-up Trap',
    errorCategory: 'Attention',
    targetSeconds: 40,
  },

  // --- Single Passage P7-S2 (4 Qs): Memo with [1]-[4] Sentence Insertion ---
  {
    id: 'R-P7-04',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Memo (Main Purpose)',
    difficulty: 2,
    groupId: 'P7-S2',
    passageTitle: 'Memo: Revised Client-Site Travel & Stipend Policy',
    passageTexts: [
      {
        label: 'Internal Memo',
        content: `MEMORANDUM
To: All Regional Consultants
From: Elena Morales, VP of Human Resources
Date: February 10
Subject: Revised Client-Site Travel & Meal Stipend Policy

Effective March 1, Meridian Consulting is updating its reimbursement framework for overnight assignments at client offices. — [1] — Under the revised schedule, the daily meal stipend will increase from $55 to $70 for domestic trips and from $75 to $95 for international travel.

To keep accounting records clear, consultants must upload itemized digital receipts within ten business days of returning from an assignment. — [2] — Credit-card summary slips that show only a total amount without listing individual purchases can no longer be accepted.

Regarding lodging, staff should book standard rooms through our corporate travel portal whenever possible. — [3] — In rare cases where a partner hotel near the client site is sold out, consultants may reserve an alternative property up to $240 per night with prior written approval from their project director. — [4] —

Please direct any policy questions to traveldesk@meridianconsult.com before February 25.`,
      },
    ],
    prompt: 'What is the main purpose of the memorandum?',
    signalHtml: 'Subject: <mark class="signal-hl">Revised Client-Site Travel & Meal Stipend Policy</mark> — Effective March 1, Meridian Consulting is <mark class="signal-hl">updating its reimbursement framework</mark>.',
    options: [
      'To introduce a new corporate travel agency',
      'To remind employees to attend an accounting seminar',
      'To inform consultants of changes to business-trip expense rules',
      'To announce an increase in annual consulting salaries',
    ],
    correctIndex: 2,
    explanationVi: 'Tiêu đề và câu mở đầu nêu rõ mục đích: thông báo chính sách hoàn trả chi phí công tác và phụ cấp ăn uống mới ("updating its reimbursement framework for overnight assignments").',
    optionReasonsVi: [
      'A. Giới thiệu đại lý du lịch mới: sai — bài chỉ nhắc dùng cổng du lịch nội bộ sẵn có ("our corporate travel portal").',
      'B. Nhắc tham dự hội thảo kế toán: không hề được đề cập.',
      'C. Thông báo cho chuyên viên tư vấn về thay đổi quy định chi phí công tác: ĐÚNG — paraphrase trực tiếp của "Revised Client-Site Travel & Meal Stipend Policy".',
      'D. Tăng lương hằng năm: sai — chỉ tăng phụ cấp ăn uống công tác (daily meal stipend), không phải tăng lương.',
    ],
    trapTag: 'Main Idea Paraphrase',
    errorCategory: 'Paraphrase',
    relatedVocabIds: ['V016', 'V085'],
    targetSeconds: 45,
  },
  {
    id: 'R-P7-05',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Memo (Detail & Number Check)',
    difficulty: 2,
    groupId: 'P7-S2',
    passageTitle: 'Memo: Revised Client-Site Travel & Stipend Policy',
    passageTexts: [
      {
        label: 'Internal Memo',
        content: `MEMORANDUM
To: All Regional Consultants
From: Elena Morales, VP of Human Resources
Date: February 10
Subject: Revised Client-Site Travel & Meal Stipend Policy

Effective March 1, Meridian Consulting is updating its reimbursement framework for overnight assignments at client offices. — [1] — Under the revised schedule, the daily meal stipend will increase from $55 to $70 for domestic trips and from $75 to $95 for international travel.

To keep accounting records clear, consultants must upload itemized digital receipts within ten business days of returning from an assignment. — [2] — Credit-card summary slips that show only a total amount without listing individual purchases can no longer be accepted.

Regarding lodging, staff should book standard rooms through our corporate travel portal whenever possible. — [3] — In rare cases where a partner hotel near the client site is sold out, consultants may reserve an alternative property up to $240 per night with prior written approval from their project director. — [4] —

Please direct any policy questions to traveldesk@meridianconsult.com before February 25.`,
      },
    ],
    prompt: 'What is required if a consultant wants to stay at a non-partner hotel?',
    signalHtml: 'consultants may reserve an alternative property up to $240 per night <mark class="signal-hl">with prior written approval from their project director</mark>.',
    options: [
      'Advance written authorization from their project director',
      'A signed letter from the client office manager',
      'A credit-card summary slip submitted before departure',
      'Booking at least ten business days before March 1',
    ],
    correctIndex: 0,
    explanationVi: 'Đoạn 3 nêu rõ điều kiện đặt khách sạn thay thế (không thuộc hệ thống đối tác): phải có "prior written approval from their project director" -> paraphrase là "Advance written authorization from their project director".',
    optionReasonsVi: [
      'A. Sự phê duyệt trước bằng văn bản từ giám đốc dự án: ĐÚNG — "prior written approval" = "advance written authorization".',
      'B. Thư ký tên từ quản lý văn phòng khách hàng: sai đối tượng phê duyệt.',
      'C. Phiếu tổng hợp thẻ tín dụng: sai — đoạn 2 còn cấm dùng credit-card summary slip.',
      'D. Đặt trước 10 ngày làm việc: bẫy trộn con số "ten business days" của thời hạn nộp hóa đơn sau khi về!',
    ],
    trapTag: 'Paraphrase (prior approval = advance authorization)',
    errorCategory: 'Paraphrase',
    relatedVocabIds: ['V027'],
    targetSeconds: 48,
  },
  {
    id: 'R-P7-06',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Synonym in Context',
    difficulty: 3,
    groupId: 'P7-S2',
    passageTitle: 'Memo: Revised Client-Site Travel & Stipend Policy',
    passageTexts: [
      {
        label: 'Internal Memo',
        content: `MEMORANDUM
To: All Regional Consultants
From: Elena Morales, VP of Human Resources
Date: February 10
Subject: Revised Client-Site Travel & Meal Stipend Policy

Effective March 1, Meridian Consulting is updating its reimbursement framework for overnight assignments at client offices. — [1] — Under the revised schedule, the daily meal stipend will increase from $55 to $70 for domestic trips and from $75 to $95 for international travel.

To keep accounting records clear, consultants must upload itemized digital receipts within ten business days of returning from an assignment. — [2] — Credit-card summary slips that show only a total amount without listing individual purchases can no longer be accepted.

Regarding lodging, staff should book standard rooms through our corporate travel portal whenever possible. — [3] — In rare cases where a partner hotel near the client site is sold out, consultants may reserve an alternative property up to $240 per night with prior written approval from their project director. — [4] —

Please direct any policy questions to traveldesk@meridianconsult.com before February 25.`,
      },
    ],
    prompt: 'In paragraph 2, line 1, the word "clear" is closest in meaning to',
    signalHtml: 'To keep <mark class="signal-hl">accounting records clear</mark>, consultants must upload itemized digital receipts (hồ sơ kế toán minh bạch, rõ ràng, dễ hiểu -> transparent).',
    options: ['empty', 'approved', 'bright', 'transparent'],
    correctIndex: 3,
    explanationVi: 'Trong bối cảnh hồ sơ kế toán yêu cầu hóa đơn chi tiết từng món ("itemized digital receipts"), "keep accounting records clear" mang nghĩa giữ sổ sách minh bạch, rõ ràng -> đồng nghĩa gần nhất là "transparent".',
    optionReasonsVi: [
      'A. empty (trống rỗng): nghĩa khác của "clear" (clear a desk), sai hoàn toàn với "accounting records".',
      'B. approved (được phê duyệt): sai sắc thái nghĩa.',
      'C. bright (sáng sủa): nghĩa đen thời tiết/ánh sáng, không dùng cho sổ sách kế toán.',
      'D. transparent (minh bạch / rõ ràng): ĐÚNG — khớp hoàn hảo ngữ cảnh kiểm toán kế toán với hóa đơn chi tiết.',
    ],
    trapTag: 'Synonym in Context (Polysemy)',
    errorCategory: 'Vocabulary',
    targetSeconds: 42,
  },
  {
    id: 'R-P7-07',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Sentence Insertion ([1]-[4])',
    difficulty: 3,
    groupId: 'P7-S2',
    passageTitle: 'Memo: Revised Client-Site Travel & Stipend Policy',
    passageTexts: [
      {
        label: 'Internal Memo',
        content: `MEMORANDUM
To: All Regional Consultants
From: Elena Morales, VP of Human Resources
Date: February 10
Subject: Revised Client-Site Travel & Meal Stipend Policy

Effective March 1, Meridian Consulting is updating its reimbursement framework for overnight assignments at client offices. — [1] — Under the revised schedule, the daily meal stipend will increase from $55 to $70 for domestic trips and from $75 to $95 for international travel.

To keep accounting records clear, consultants must upload itemized digital receipts within ten business days of returning from an assignment. — [2] — Credit-card summary slips that show only a total amount without listing individual purchases can no longer be accepted.

Regarding lodging, staff should book standard rooms through our corporate travel portal whenever possible. — [3] — In rare cases where a partner hotel near the client site is sold out, consultants may reserve an alternative property up to $240 per night with prior written approval from their project director. — [4] —

Please direct any policy questions to traveldesk@meridianconsult.com before February 25.`,
      },
    ],
    prompt: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n"Each uploaded file should clearly display the vendor name, date, and individual line items."',
    signalHtml: 'Câu chèn nhắc tới <mark class="signal-hl">"Each uploaded file"</mark> và <mark class="signal-hl">"individual line items"</mark> -> phải đứng NGAY SAU câu nói về <mark class="signal-hl">"upload itemized digital receipts"</mark> tại vị trí <mark class="signal-hl">[2]</mark>!',
    options: ['[1]', '[2]', '[3]', '[4]'],
    correctIndex: 1,
    explanationVi: 'Chiến thuật đối chiếu cụm móc nối: câu cần chèn nói "Each uploaded file should clearly display... individual line items". Vị trí [2] nằm ngay sau câu "consultants must upload itemized digital receipts" (giải thích "uploaded file") và ngay trước câu cấm "summary slips... without listing individual purchases" (đối chiếu trực tiếp "individual line items")!',
    optionReasonsVi: [
      'A. [1]: sai — đoạn 1 đang nói về tăng mức phụ cấp bữa ăn ($70 / $95), chưa hề nhắc tới việc tải tệp hóa đơn.',
      'B. [2]: ĐÚNG — móc nối 2 chiều hoàn hảo giữa "upload itemized digital receipts" (trước) và "without listing individual purchases" (sau).',
      'C. [3]: sai — đoạn 3 đã chuyển sang chủ đề đặt phòng khách sạn (lodging).',
      'D. [4]: sai — cuối đoạn 3 đang nói về khách sạn thay thế tối đa $240/đêm.',
    ],
    trapTag: 'Part 7 [1]-[4] Sentence Insertion',
    errorCategory: 'Inference',
    targetSeconds: 52,
  },

  // --- Single Passage P7-S3 (3 Qs): Text-Message Chain (Trade Show Booth Setup) ---
  {
    id: 'R-P7-08',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Text Chain (Context Inference)',
    difficulty: 2,
    groupId: 'P7-S3',
    passageTitle: 'Text-Message Chain: Expo Hall B Booth Setup',
    passageTexts: [
      {
        label: 'Group Chat (3 Members)',
        content: `Nadia Chen (8:14 A.M.): Morning team! I just reached Booth 412 in Hall B. The backdrop banner and product display shelves look great, but I don't see the two boxes of product brochures anywhere.
Kenji Sato (8:16 A.M.): Really? They were supposed to arrive with the demo tablets from the main freight desk at 7:30.
Priya Nair (8:18 A.M.): Hold on—I’m walking past the south loading bay right now and just spotted two cartons labeled "Velox Audio — Booth 412" sitting on a dolly.
Nadia Chen (8:19 A.M.): Whew, thank goodness! Doors open to attendees at 9:30, and we still need to test the wireless speakers.
Kenji Sato (8:20 A.M.): That's already taken care of. I paired both speaker units and checked the audio levels before going down for coffee.
Priya Nair (8:22 A.M.): Great. I’ll borrow a hand truck from security and wheel these brochures over to you in about five minutes.
Nadia Chen (8:23 A.M.): You’re a lifesaver, Priya! Kenji, could you grab extra power strips from the storage closet on your way back?`,
      },
    ],
    prompt: 'Where are the writers most likely working today?',
    signalHtml: 'I just reached <mark class="signal-hl">Booth 412 in Hall B</mark>. The backdrop banner... <mark class="signal-hl">Doors open to attendees at 9:30</mark>.',
    options: [
      'At an audio repair workshop',
      'At a commercial printing facility',
      'At a trade show or industry exhibition',
      'At a retail electronics warehouse',
    ],
    correctIndex: 2,
    explanationVi: 'Các từ khóa "Booth 412 in Hall B", "backdrop banner", "product brochures", "demo tablets", "Doors open to attendees at 9:30" khẳng định họ đang dựng gian hàng tại một triển lãm thương mại (trade show / industry exhibition).',
    optionReasonsVi: [
      'A. Xưởng sửa chữa âm thanh: bẫy từ vựng "wireless speakers" và "Velox Audio".',
      'B. Xưởng in thương mại: bẫy từ vựng "product brochures".',
      'C. Hội chợ thương mại / triển lãm ngành: ĐÚNG — tổng hợp bằng chứng Booth 412, Hall B, backdrop banner, attendees.',
      'D. Kho bán lẻ điện tử: sai — không có khách tham dự ("attendees") mở cửa lúc 9:30 tại kho.',
    ],
    trapTag: 'Setting Inference from Workplace Clues',
    errorCategory: 'Inference',
    targetSeconds: 45,
  },
  {
    id: 'R-P7-09',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Text Chain (Intended Meaning)',
    difficulty: 2,
    groupId: 'P7-S3',
    passageTitle: 'Text-Message Chain: Expo Hall B Booth Setup',
    passageTexts: [
      {
        label: 'Group Chat (3 Members)',
        content: `Nadia Chen (8:14 A.M.): Morning team! I just reached Booth 412 in Hall B. The backdrop banner and product display shelves look great, but I don't see the two boxes of product brochures anywhere.
Kenji Sato (8:16 A.M.): Really? They were supposed to arrive with the demo tablets from the main freight desk at 7:30.
Priya Nair (8:18 A.M.): Hold on—I’m walking past the south loading bay right now and just spotted two cartons labeled "Velox Audio — Booth 412" sitting on a dolly.
Nadia Chen (8:19 A.M.): Whew, thank goodness! Doors open to attendees at 9:30, and we still need to test the wireless speakers.
Kenji Sato (8:20 A.M.): That's already taken care of. I paired both speaker units and checked the audio levels before going down for coffee.
Priya Nair (8:22 A.M.): Great. I’ll borrow a hand truck from security and wheel these brochures over to you in about five minutes.
Nadia Chen (8:23 A.M.): You’re a lifesaver, Priya! Kenji, could you grab extra power strips from the storage closet on your way back?`,
      },
    ],
    prompt: 'At 8:20 A.M., what does Mr. Sato mean when he writes, "That\'s already taken care of"?',
    signalHtml: 'Nadia: "...we still need to <mark class="signal-hl">test the wireless speakers</mark>." -> Kenji (8:20): "<mark class="signal-hl">That\'s already taken care of. I paired both speaker units and checked the audio levels...</mark>"',
    options: [
      'He has already tested the wireless speakers.',
      'He has already brought the brochures to Booth 412.',
      'He has already notified security at the loading bay.',
      'He has already picked up extra power strips.',
    ],
    correctIndex: 0,
    explanationVi: 'Ngay trước tin nhắn 8:20 của Kenji, Nadia lo lắng "we still need to test the wireless speakers". Kenji đáp "That\'s already taken care of" và giải thích thêm "I paired both speaker units and checked the audio levels" -> anh ấy đã kiểm tra xong loa không dây rồi!',
    optionReasonsVi: [
      'A. Anh ấy đã kiểm tra xong loa không dây: ĐÚNG — đối chiếu trực tiếp câu 8:19 của Nadia và câu giải thích ngay sau của Kenji.',
      'B. Anh ấy đã mang tập tài liệu tới gian 412: sai — Priya mới là người đang đẩy hộp brochures sang.',
      'C. Anh ấy đã báo bảo vệ ở bến bốc hàng: sai — Priya mượn xe đẩy từ bảo vệ.',
      'D. Anh ấy đã lấy thêm ổ cắm điện: sai — Nadia mới nhờ việc này lúc 8:23 (SAU tin nhắn 8:20).',
    ],
    trapTag: 'Text Chain Intended Meaning',
    errorCategory: 'Inference',
    targetSeconds: 42,
  },
  {
    id: 'R-P7-10',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Text Chain (Next Action)',
    difficulty: 2,
    groupId: 'P7-S3',
    passageTitle: 'Text-Message Chain: Expo Hall B Booth Setup',
    passageTexts: [
      {
        label: 'Group Chat (3 Members)',
        content: `Nadia Chen (8:14 A.M.): Morning team! I just reached Booth 412 in Hall B. The backdrop banner and product display shelves look great, but I don't see the two boxes of product brochures anywhere.
Kenji Sato (8:16 A.M.): Really? They were supposed to arrive with the demo tablets from the main freight desk at 7:30.
Priya Nair (8:18 A.M.): Hold on—I’m walking past the south loading bay right now and just spotted two cartons labeled "Velox Audio — Booth 412" sitting on a dolly.
Nadia Chen (8:19 A.M.): Whew, thank goodness! Doors open to attendees at 9:30, and we still need to test the wireless speakers.
Kenji Sato (8:20 A.M.): That's already taken care of. I paired both speaker units and checked the audio levels before going down for coffee.
Priya Nair (8:22 A.M.): Great. I’ll borrow a hand truck from security and wheel these brochures over to you in about five minutes.
Nadia Chen (8:23 A.M.): You’re a lifesaver, Priya! Kenji, could you grab extra power strips from the storage closet on your way back?`,
      },
    ],
    prompt: 'What will Ms. Nair most likely do next?',
    signalHtml: 'Priya Nair (8:22 A.M.): "<mark class="signal-hl">I’ll borrow a hand truck from security and wheel these brochures over to you</mark> in about five minutes."',
    options: [
      'Return the demo tablets to the main freight desk',
      'Transport two boxes of printed materials to Booth 412',
      'Retrieve extra power strips from a storage room',
      'Purchase coffee for Ms. Chen and Mr. Sato',
    ],
    correctIndex: 1,
    explanationVi: 'Lúc 8:22, Priya Nair nói sẽ mượn xe đẩy tay từ bảo vệ và đẩy hai thùng tờ rơi ("wheel these brochures over to you") tới gian hàng 412 -> paraphrase thành "Transport two boxes of printed materials to Booth 412".',
    optionReasonsVi: [
      'A. Trả lại máy tính bảng demo: sai chi tiết.',
      'B. Vận chuyển 2 thùng ấn phẩm tới gian hàng 412: ĐÚNG — "two cartons... brochures" = "two boxes of printed materials".',
      'C. Lấy thêm ổ cắm điện từ phòng kho: bẫy nhầm người! Đây là việc Nadia nhờ Kenji (không phải Priya).',
      'D. Đi mua cà phê: bẫy nhầm người! Kenji là người đã đi lấy cà phê.',
    ],
    trapTag: 'Speaker Attribution Trap',
    errorCategory: 'Attention',
    targetSeconds: 42,
  },

  // --- Single Passage P7-S4 (4 Qs): Article — Solstice Solar's Microgrid Plant ---
  {
    id: 'R-P7-11',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Article (Main Topic)',
    difficulty: 2,
    groupId: 'P7-S4',
    passageTitle: 'Business Article: Solstice Solar Launches Coastal Microgrid',
    passageTexts: [
      {
        label: 'News Article',
        content: `VANCOUVER — Solstice Solar officially commissioned its first coastal microgrid storage facility in Port Alberni on Tuesday, marking a milestone for industrial power reliability on Vancouver Island. Built on a former timber-mill site, the 12-megawatt lithium-iron-phosphate array captures excess daytime solar output and discharges stored energy during evening peaks or winter storms.

Local aquaculture farms and cold-storage depots previously suffered costly diesel-generator expenses whenever coastal winds downed regional transmission lines. According to operations director Darren Okafor, the new facility can sustain nearby commercial feeders for up to fourteen hours during an outage.

The $19 million project was co-funded by private infrastructure investors and a provincial clean-energy grant. While the initial footprint is modest compared with mainland utility stations, Solstice Solar plans to replicate the modular layout across four additional coastal towns before 2029, creating roughly 110 permanent maintenance and engineering jobs.`,
      },
    ],
    prompt: 'What is the article mainly about?',
    signalHtml: 'Solstice Solar officially commissioned its first <mark class="signal-hl">coastal microgrid storage facility in Port Alberni</mark>, marking a milestone for <mark class="signal-hl">industrial power reliability</mark>.',
    options: [
      'A provincial ban on diesel generators for coastal farms',
      'The closure of an aging timber mill on Vancouver Island',
      'A drop in electricity rates for mainland households',
      'The launch of an energy-storage facility serving coastal businesses',
    ],
    correctIndex: 3,
    explanationVi: 'Bài báo tập trung vào việc Solstice Solar đưa vào vận hành nhà máy lưu trữ điện lưới vi mô (coastal microgrid storage facility) tại Port Alberni nhằm đảm bảo nguồn điện ổn định cho các cơ sở thương mại/công nghiệp ven biển.',
    optionReasonsVi: [
      'A. Lệnh cấm máy phát dầu diesel: sai — bài chỉ nói các trang trại trước đây tốn kém chi phí chạy máy phát diesel khi mất điện.',
      'B. Đóng cửa xưởng gỗ cũ: sai — nhà máy điện chỉ được xây trên nền xưởng gỗ cũ ("former timber-mill site").',
      'C. Giảm giá điện hộ gia đình đất liền: không hề đề cập.',
      'D. Khai trương cơ sở lưu trữ năng lượng phục vụ doanh nghiệp ven biển: ĐÚNG — bao quát chính xác trọng tâm bài báo.',
    ],
    trapTag: 'Main Topic Synthesis',
    errorCategory: 'Paraphrase',
    targetSeconds: 48,
  },
  {
    id: 'R-P7-12',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Article (TRUE Detail Paraphrase)',
    difficulty: 2,
    groupId: 'P7-S4',
    passageTitle: 'Business Article: Solstice Solar Launches Coastal Microgrid',
    passageTexts: [
      {
        label: 'News Article',
        content: `VANCOUVER — Solstice Solar officially commissioned its first coastal microgrid storage facility in Port Alberni on Tuesday, marking a milestone for industrial power reliability on Vancouver Island. Built on a former timber-mill site, the 12-megawatt lithium-iron-phosphate array captures excess daytime solar output and discharges stored energy during evening peaks or winter storms.

Local aquaculture farms and cold-storage depots previously suffered costly diesel-generator expenses whenever coastal winds downed regional transmission lines. According to operations director Darren Okafor, the new facility can sustain nearby commercial feeders for up to fourteen hours during an outage.

The $19 million project was co-funded by private infrastructure investors and a provincial clean-energy grant. While the initial footprint is modest compared with mainland utility stations, Solstice Solar plans to replicate the modular layout across four additional coastal towns before 2029, creating roughly 110 permanent maintenance and engineering jobs.`,
      },
    ],
    prompt: 'According to the article, what is TRUE about the Port Alberni project?',
    signalHtml: 'The $19 million project was <mark class="signal-hl">co-funded by private infrastructure investors and a provincial clean-energy grant</mark>.',
    options: [
      'It was financed solely through provincial government funds.',
      'It received financial backing from both public and private sources.',
      'It can supply backup electricity for more than two full days.',
      'It currently employs 110 full-time engineers in Port Alberni.',
    ],
    correctIndex: 1,
    explanationVi: 'Đoạn 3 nêu rõ dự án 19 triệu USD được đồng tài trợ ("co-funded") bởi các nhà đầu tư hạ tầng tư nhân (private) VÀ khoản trợ cấp năng lượng sạch cấp tỉnh (public/provincial grant) -> khớp hoàn hảo đáp án B!',
    optionReasonsVi: [
      'A. Chỉ được tài trợ bởi chính quyền tỉnh: sai bẫy cực đoan ("solely") vì có cả nhà đầu tư tư nhân.',
      'B. Nhận hỗ trợ tài chính từ cả nguồn công và tư: ĐÚNG — paraphrase trực tiếp của "co-funded by private infrastructure investors and a provincial clean-energy grant".',
      'C. Cung cấp điện dự phòng hơn 2 ngày: sai — chỉ tối đa 14 giờ ("up to fourteen hours").',
      'D. Hiện đang tuyển dụng 110 kỹ sư tại Port Alberni: bẫy thì và phạm vi! Con số 110 việc làm là kế hoạch TƯƠNG LAI khi nhân rộng ra thêm 4 thị trấn nữa trước năm 2029.',
    ],
    trapTag: 'Extreme Word & Scope Trap',
    errorCategory: 'Paraphrase',
    targetSeconds: 50,
  },
  {
    id: 'R-P7-13',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Article (Synonym in Context)',
    difficulty: 3,
    groupId: 'P7-S4',
    passageTitle: 'Business Article: Solstice Solar Launches Coastal Microgrid',
    passageTexts: [
      {
        label: 'News Article',
        content: `VANCOUVER — Solstice Solar officially commissioned its first coastal microgrid storage facility in Port Alberni on Tuesday, marking a milestone for industrial power reliability on Vancouver Island. Built on a former timber-mill site, the 12-megawatt lithium-iron-phosphate array captures excess daytime solar output and discharges stored energy during evening peaks or winter storms.

Local aquaculture farms and cold-storage depots previously suffered costly diesel-generator expenses whenever coastal winds downed regional transmission lines. According to operations director Darren Okafor, the new facility can sustain nearby commercial feeders for up to fourteen hours during an outage.

The $19 million project was co-funded by private infrastructure investors and a provincial clean-energy grant. While the initial footprint is modest compared with mainland utility stations, Solstice Solar plans to replicate the modular layout across four additional coastal towns before 2029, creating roughly 110 permanent maintenance and engineering jobs.`,
      },
    ],
    prompt: 'In paragraph 3, line 2, the word "modest" is closest in meaning to',
    signalHtml: 'While the initial <mark class="signal-hl">footprint is modest compared with mainland utility stations</mark> (quy mô diện tích/công suất ban đầu khá khiêm tốn / nhỏ gọn -> limited / small-scale).',
    options: ['polite', 'affordable', 'limited', 'outdated'],
    correctIndex: 2,
    explanationVi: 'Khi so sánh quy mô ("footprint") với các nhà máy điện lớn trong đất liền ("mainland utility stations"), "modest" mang nghĩa quy mô khiêm tốn, nhỏ gọn, có giới hạn -> "limited" (không phải nghĩa "khiêm tốn/lịch sự" dùng cho tính cách người!).',
    optionReasonsVi: [
      'A. polite (lịch sự): bẫy nghĩa thường gặp của "modest" khi mô tả con người, sai với "initial footprint".',
      'B. affordable (giá cả phải chăng): câu đang so sánh quy mô mặt bằng ("footprint"), không phải giá vé/giá bán.',
      'C. limited (khiêm tốn về quy mô / có giới hạn): ĐÚNG — khớp phép so sánh "compared with mainland utility stations".',
      'D. outdated (lỗi thời): ngược hoàn toàn với công nghệ lưu trữ pin hiện đại vừa khai trương.',
    ],
    trapTag: 'Synonym in Context ("modest" = limited)',
    errorCategory: 'Vocabulary',
    targetSeconds: 42,
  },
  {
    id: 'R-P7-14',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Single - Article (Inference)',
    difficulty: 3,
    groupId: 'P7-S4',
    passageTitle: 'Business Article: Solstice Solar Launches Coastal Microgrid',
    passageTexts: [
      {
        label: 'News Article',
        content: `VANCOUVER — Solstice Solar officially commissioned its first coastal microgrid storage facility in Port Alberni on Tuesday, marking a milestone for industrial power reliability on Vancouver Island. Built on a former timber-mill site, the 12-megawatt lithium-iron-phosphate array captures excess daytime solar output and discharges stored energy during evening peaks or winter storms.

Local aquaculture farms and cold-storage depots previously suffered costly diesel-generator expenses whenever coastal winds downed regional transmission lines. According to operations director Darren Okafor, the new facility can sustain nearby commercial feeders for up to fourteen hours during an outage.

The $19 million project was co-funded by private infrastructure investors and a provincial clean-energy grant. While the initial footprint is modest compared with mainland utility stations, Solstice Solar plans to replicate the modular layout across four additional coastal towns before 2029, creating roughly 110 permanent maintenance and engineering jobs.`,
      },
    ],
    prompt: 'What can be inferred about local cold-storage depots in Port Alberni?',
    signalHtml: 'Local aquaculture farms and cold-storage depots <mark class="signal-hl">previously suffered costly diesel-generator expenses whenever coastal winds downed regional transmission lines</mark>.',
    options: [
      'They have experienced weather-related power interruptions in the past.',
      'They helped build the lithium-iron-phosphate battery array.',
      'They are relocating to four additional coastal towns.',
      'They generate all of their electricity from rooftop solar panels.',
    ],
    correctIndex: 0,
    explanationVi: 'Đoạn 2 cho biết các kho lạnh từng tốn nhiều chi phí máy phát diesel mỗi khi gió biển làm đứt đường dây truyền tải -> suy luận chắc chắn là họ từng bị mất điện do thời tiết trong quá khứ.',
    optionReasonsVi: [
      'A. Họ từng gặp sự cố mất điện do thời tiết trong quá khứ: ĐÚNG — suy trực tiếp từ "whenever coastal winds downed regional transmission lines".',
      'B. Họ tham gia xây dựng dàn pin: không có căn cứ trong bài.',
      'C. Họ đang di dời tới 4 thị trấn khác: nhầm đối tượng! Solstice Solar mới là đơn vị mở rộng sang 4 thị trấn.',
      'D. Họ tự tạo 100% điện từ pin áp mái: sai — họ từng phải chạy máy phát diesel khi mất điện lưới.',
    ],
    trapTag: 'Logical Inference vs Wrong Attribution',
    errorCategory: 'Inference',
    targetSeconds: 48,
  },

  // --- Double Passage P7-D1 (5 Qs): E-mail + Invoice (Cross-Doc Calculation) ---
  {
    id: 'R-P7-15',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Double - E-mail + Invoice (Purpose)',
    difficulty: 2,
    groupId: 'P7-D1',
    passageTitle: 'Double Passage: Leadership Summit Catering & AV Billing',
    passageTexts: [
      {
        label: 'Doc 1: E-mail',
        content: `To: Billing Department <billing@baysideevents.com>
From: Clara Nguyen <c.nguyen@crestlinebiotech.com>
Date: June 22
Subject: Discrepancy on Invoice #INV-4092 (June 19 Summit)

Hello Bayside Billing Team,

Thank you for helping make our Annual Leadership Summit on Friday, June 19, run smoothly. Our guests especially enjoyed the morning pastries and boxed lunches.

However, after reviewing Invoice #INV-4092, I noticed two billing discrepancies that need correction before we process payment:
1. On June 15, I spoke with your coordinator, Mark Torres, to reduce our final catering headcount from 80 to 70 guests. Your catering team delivered exactly 70 portions of both the morning coffee bar and the boxed lunches on Friday, yet the invoice still reflects the original 80-guest count.
2. During that same June 15 call, we canceled the portable projection screen because the hotel ballroom already had a built-in wall screen. Your AV technician confirmed he did not bring the screen, so that line item should be removed.

Everything else on the invoice—including the four wireless microphones and the delivery fee—is accurate. Could you please issue a corrected invoice by Thursday, June 25, so our accounting team can release payment before month-end?

Best regards,
Clara Nguyen
Events Manager, Crestline Biotech`,
      },
      {
        label: 'Doc 2: Invoice #INV-4092',
        content: `BAYSIDE EVENT SOLUTIONS
INVOICE #INV-4092
Issue Date: June 20
Bill To: Crestline Biotech — Attn: Clara Nguyen
Event: Annual Leadership Summit (June 19, Grand Harbor Ballroom)

------------------------------------------------------------------
Item Description                      Qty    Unit Price    Amount
------------------------------------------------------------------
Morning Coffee & Pastry Bar           80       $12.00     $960.00
Executive Boxed Lunches               80       $22.00   $1,760.00
Wireless Handheld Microphones          4       $65.00     $260.00
Portable Projection Screen & Stand     1      $180.00     $180.00
------------------------------------------------------------------
Subtotal:                                               $3,160.00
Service & Delivery Fee (flat rate):                       $150.00
TOTAL AMOUNT DUE:                                       $3,310.00
------------------------------------------------------------------
Payment Terms: Net 15 days from issue date.
Questions? E-mail billing@baysideevents.com or call (503) 555-0194.`,
      },
    ],
    prompt: 'Why did Ms. Nguyen write the e-mail?',
    signalHtml: 'Subject: <mark class="signal-hl">Discrepancy on Invoice #INV-4092</mark> ... Could you please <mark class="signal-hl">issue a corrected invoice</mark> by Thursday, June 25?',
    options: [
      'To complain about the quality of the boxed lunches',
      'To request a revised bill due to overcharges',
      'To reschedule the Annual Leadership Summit',
      'To inquire about renting extra microphones for July',
    ],
    correctIndex: 1,
    explanationVi: 'Clara Nguyen gửi email nêu 2 sai lệch tính thừa tiền trên hóa đơn #INV-4092 và đề nghị xuất lại hóa đơn chính xác ("issue a corrected invoice") -> paraphrase là "request a revised bill due to overcharges".',
    optionReasonsVi: [
      'A. Phàn nàn chất lượng bữa trưa: ngược sự thật — cô khen khách rất thích bánh ngọt và cơm hộp ("especially enjoyed").',
      'B. Yêu cầu hóa đơn chỉnh sửa do tính thừa tiền: ĐÚNG — khớp tiêu đề "Discrepancy" và lời đề nghị cuối email.',
      'C. Dời lịch hội nghị: sai — hội nghị đã diễn ra xong vào ngày 19/6.',
      'D. Hỏi thuê thêm micro tháng 7: không được đề cập.',
    ],
    trapTag: 'Double Passage Purpose',
    errorCategory: 'Paraphrase',
    relatedVocabIds: ['V078', 'V079'],
    targetSeconds: 48,
  },
  {
    id: 'R-P7-16',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Double - Invoice Detail',
    difficulty: 2,
    groupId: 'P7-D1',
    passageTitle: 'Double Passage: Leadership Summit Catering & AV Billing',
    passageTexts: [
      {
        label: 'Doc 1: E-mail',
        content: `To: Billing Department <billing@baysideevents.com>
From: Clara Nguyen <c.nguyen@crestlinebiotech.com>
Date: June 22
Subject: Discrepancy on Invoice #INV-4092 (June 19 Summit)

Hello Bayside Billing Team,

Thank you for helping make our Annual Leadership Summit on Friday, June 19, run smoothly. Our guests especially enjoyed the morning pastries and boxed lunches.

However, after reviewing Invoice #INV-4092, I noticed two billing discrepancies that need correction before we process payment:
1. On June 15, I spoke with your coordinator, Mark Torres, to reduce our final catering headcount from 80 to 70 guests. Your catering team delivered exactly 70 portions of both the morning coffee bar and the boxed lunches on Friday, yet the invoice still reflects the original 80-guest count.
2. During that same June 15 call, we canceled the portable projection screen because the hotel ballroom already had a built-in wall screen. Your AV technician confirmed he did not bring the screen, so that line item should be removed.

Everything else on the invoice—including the four wireless microphones and the delivery fee—is accurate. Could you please issue a corrected invoice by Thursday, June 25, so our accounting team can release payment before month-end?

Best regards,
Clara Nguyen
Events Manager, Crestline Biotech`,
      },
      {
        label: 'Doc 2: Invoice #INV-4092',
        content: `BAYSIDE EVENT SOLUTIONS
INVOICE #INV-4092
Issue Date: June 20
Bill To: Crestline Biotech — Attn: Clara Nguyen
Event: Annual Leadership Summit (June 19, Grand Harbor Ballroom)

------------------------------------------------------------------
Item Description                      Qty    Unit Price    Amount
------------------------------------------------------------------
Morning Coffee & Pastry Bar           80       $12.00     $960.00
Executive Boxed Lunches               80       $22.00   $1,760.00
Wireless Handheld Microphones          4       $65.00     $260.00
Portable Projection Screen & Stand     1      $180.00     $180.00
------------------------------------------------------------------
Subtotal:                                               $3,160.00
Service & Delivery Fee (flat rate):                       $150.00
TOTAL AMOUNT DUE:                                       $3,310.00
------------------------------------------------------------------
Payment Terms: Net 15 days from issue date.
Questions? E-mail billing@baysideevents.com or call (503) 555-0194.`,
      },
    ],
    prompt: 'According to the invoice, when is payment normally due under Bayside Event Solutions’ standard terms?',
    signalHtml: 'Doc 2: Issue Date: <mark class="signal-hl">June 20</mark> + Payment Terms: <mark class="signal-hl">Net 15 days from issue date</mark> -> June 20 + 15 days = <mark class="signal-hl">July 5</mark>!',
    options: [
      'July 5',
      'June 25',
      'June 30',
      'July 4',
    ],
    correctIndex: 0,
    explanationVi: 'Đối chiếu 2 dòng trong Doc 2: Ngày xuất hóa đơn (Issue Date) là June 20, điều khoản thanh toán là "Net 15 days from issue date". Tháng 6 có 30 ngày -> 20/6 + 15 ngày = ngày 5 tháng 7 (July 5)!',
    optionReasonsVi: [
      'A. July 5: ĐÚNG — June 20 + 15 ngày (tháng 6 có 30 ngày: còn 10 ngày tháng 6 + 5 ngày tháng 7 = July 5).',
      'B. June 25: bẫy ngày Clara yêu cầu gửi hóa đơn sửa lại trong Doc 1.',
      'C. June 30: bẫy cụm "before month-end" trong Doc 1.',
      'D. July 4: bẫy tính sai từ ngày diễn ra sự kiện (June 19 + 15 = July 4) thay vì từ Issue Date (June 20)!',
    ],
    trapTag: 'Date Math Trap (Issue Date vs Event Date)',
    errorCategory: 'Attention',
    targetSeconds: 50,
  },
  {
    id: 'R-P7-17',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Double - Cross-Document Verification',
    difficulty: 2,
    groupId: 'P7-D1',
    passageTitle: 'Double Passage: Leadership Summit Catering & AV Billing',
    passageTexts: [
      {
        label: 'Doc 1: E-mail',
        content: `To: Billing Department <billing@baysideevents.com>
From: Clara Nguyen <c.nguyen@crestlinebiotech.com>
Date: June 22
Subject: Discrepancy on Invoice #INV-4092 (June 19 Summit)

Hello Bayside Billing Team,

Thank you for helping make our Annual Leadership Summit on Friday, June 19, run smoothly. Our guests especially enjoyed the morning pastries and boxed lunches.

However, after reviewing Invoice #INV-4092, I noticed two billing discrepancies that need correction before we process payment:
1. On June 15, I spoke with your coordinator, Mark Torres, to reduce our final catering headcount from 80 to 70 guests. Your catering team delivered exactly 70 portions of both the morning coffee bar and the boxed lunches on Friday, yet the invoice still reflects the original 80-guest count.
2. During that same June 15 call, we canceled the portable projection screen because the hotel ballroom already had a built-in wall screen. Your AV technician confirmed he did not bring the screen, so that line item should be removed.

Everything else on the invoice—including the four wireless microphones and the delivery fee—is accurate. Could you please issue a corrected invoice by Thursday, June 25, so our accounting team can release payment before month-end?

Best regards,
Clara Nguyen
Events Manager, Crestline Biotech`,
      },
      {
        label: 'Doc 2: Invoice #INV-4092',
        content: `BAYSIDE EVENT SOLUTIONS
INVOICE #INV-4092
Issue Date: June 20
Bill To: Crestline Biotech — Attn: Clara Nguyen
Event: Annual Leadership Summit (June 19, Grand Harbor Ballroom)

------------------------------------------------------------------
Item Description                      Qty    Unit Price    Amount
------------------------------------------------------------------
Morning Coffee & Pastry Bar           80       $12.00     $960.00
Executive Boxed Lunches               80       $22.00   $1,760.00
Wireless Handheld Microphones          4       $65.00     $260.00
Portable Projection Screen & Stand     1      $180.00     $180.00
------------------------------------------------------------------
Subtotal:                                               $3,160.00
Service & Delivery Fee (flat rate):                       $150.00
TOTAL AMOUNT DUE:                                       $3,310.00
------------------------------------------------------------------
Payment Terms: Net 15 days from issue date.
Questions? E-mail billing@baysideevents.com or call (503) 555-0194.`,
      },
    ],
    prompt: 'Which charge on the invoice does Ms. Nguyen want removed completely?',
    signalHtml: 'Doc 1: "we canceled the <mark class="signal-hl">portable projection screen</mark>... so that line item should be removed." -> Doc 2: Portable Projection Screen & Stand = <mark class="signal-hl">$180.00</mark>.',
    options: [
      'The $150.00 service and delivery fee',
      'The $260.00 wireless microphone rental',
      'The $180.00 projection screen charge',
      'The $960.00 morning coffee and pastry charge',
    ],
    correctIndex: 2,
    explanationVi: 'Kết hợp Doc 1 + Doc 2: Doc 1 yêu cầu xóa hoàn toàn mục "portable projection screen"; tra sang Doc 2 thấy dòng "Portable Projection Screen & Stand" có số tiền là $180.00.',
    optionReasonsVi: [
      'A. Phí dịch vụ $150: sai — Doc 1 xác nhận phí giao hàng là chính xác ("delivery fee—is accurate").',
      'B. Tiền thuê 4 micro $260: sai — Doc 1 xác nhận 4 micro là chính xác.',
      'C. Khoản màn chiếu $180: ĐÚNG — đối chiếu mục đã hủy trong Doc 1 với số tiền $180.00 trong Doc 2.',
      'D. Quầy cà phê sáng $960: sai — mục này chỉ cần GIẢM từ 80 xuống 70 suất, không phải xóa hoàn toàn.',
    ],
    trapTag: 'Cross-Doc Item-to-Price Matching',
    errorCategory: 'Attention',
    targetSeconds: 48,
  },
  {
    id: 'R-P7-18',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Double - Cross-Document Calculation',
    difficulty: 3,
    groupId: 'P7-D1',
    passageTitle: 'Double Passage: Leadership Summit Catering & AV Billing',
    passageTexts: [
      {
        label: 'Doc 1: E-mail',
        content: `To: Billing Department <billing@baysideevents.com>
From: Clara Nguyen <c.nguyen@crestlinebiotech.com>
Date: June 22
Subject: Discrepancy on Invoice #INV-4092 (June 19 Summit)

Hello Bayside Billing Team,

Thank you for helping make our Annual Leadership Summit on Friday, June 19, run smoothly. Our guests especially enjoyed the morning pastries and boxed lunches.

However, after reviewing Invoice #INV-4092, I noticed two billing discrepancies that need correction before we process payment:
1. On June 15, I spoke with your coordinator, Mark Torres, to reduce our final catering headcount from 80 to 70 guests. Your catering team delivered exactly 70 portions of both the morning coffee bar and the boxed lunches on Friday, yet the invoice still reflects the original 80-guest count.
2. During that same June 15 call, we canceled the portable projection screen because the hotel ballroom already had a built-in wall screen. Your AV technician confirmed he did not bring the screen, so that line item should be removed.

Everything else on the invoice—including the four wireless microphones and the delivery fee—is accurate. Could you please issue a corrected invoice by Thursday, June 25, so our accounting team can release payment before month-end?

Best regards,
Clara Nguyen
Events Manager, Crestline Biotech`,
      },
      {
        label: 'Doc 2: Invoice #INV-4092',
        content: `BAYSIDE EVENT SOLUTIONS
INVOICE #INV-4092
Issue Date: June 20
Bill To: Crestline Biotech — Attn: Clara Nguyen
Event: Annual Leadership Summit (June 19, Grand Harbor Ballroom)

------------------------------------------------------------------
Item Description                      Qty    Unit Price    Amount
------------------------------------------------------------------
Morning Coffee & Pastry Bar           80       $12.00     $960.00
Executive Boxed Lunches               80       $22.00   $1,760.00
Wireless Handheld Microphones          4       $65.00     $260.00
Portable Projection Screen & Stand     1      $180.00     $180.00
------------------------------------------------------------------
Subtotal:                                               $3,160.00
Service & Delivery Fee (flat rate):                       $150.00
TOTAL AMOUNT DUE:                                       $3,310.00
------------------------------------------------------------------
Payment Terms: Net 15 days from issue date.
Questions? E-mail billing@baysideevents.com or call (503) 555-0194.`,
      },
    ],
    prompt: 'What should the corrected total amount due on Invoice #INV-4092 be?',
    signalHtml: 'Trừ 10 suất Coffee (<mark class="signal-hl">-$120</mark>) + 10 suất Lunch (<mark class="signal-hl">-$220</mark>) + 1 Projection Screen (<mark class="signal-hl">-$180</mark>) = giảm <mark class="signal-hl">$520</mark>. Tổng mới: $3,310 - $520 = <mark class="signal-hl">$2,790</mark>!',
    options: [
      '$2,640.00',
      '$2,970.00',
      '$3,130.00',
      '$2,790.00',
    ],
    correctIndex: 3,
    explanationVi: 'Tính toán đối chiếu 2 văn bản: Tổng cũ $3,310.00 trừ đi: (10 × $12 = $120 cà phê sáng) + (10 × $22 = $220 cơm hộp) + ($180 màn chiếu) = trừ $520.00 -> Tổng mới = $3,310 - $520 = $2,790.00 (kiểm tra lại: $840 + $1,540 + $260 + $150 = $2,790.00).',
    optionReasonsVi: [
      'A. $2,640.00: bẫy quên cộng phí giao hàng cố định $150.00 ($2,790 - $150).',
      'B. $2,970.00: bẫy chỉ trừ 10 suất ăn (-$340) mà quên trừ màn chiếu $180!',
      'C. $3,130.00: bẫy chỉ trừ màn chiếu (-$180) mà quên giảm số suất ăn!',
      'D. $2,790.00: ĐÚNG — khấu trừ chính xác cả 3 hạng mục ($120 + $220 + $180 = $520) và giữ nguyên micro ($260) + phí giao hàng ($150).',
    ],
    trapTag: 'Cross-Doc Invoice Math Verification',
    errorCategory: 'Attention',
    targetSeconds: 65,
  },
  {
    id: 'R-P7-19',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Double - Cross-Document Inference',
    difficulty: 2,
    groupId: 'P7-D1',
    passageTitle: 'Double Passage: Leadership Summit Catering & AV Billing',
    passageTexts: [
      {
        label: 'Doc 1: E-mail',
        content: `To: Billing Department <billing@baysideevents.com>
From: Clara Nguyen <c.nguyen@crestlinebiotech.com>
Date: June 22
Subject: Discrepancy on Invoice #INV-4092 (June 19 Summit)

Hello Bayside Billing Team,

Thank you for helping make our Annual Leadership Summit on Friday, June 19, run smoothly. Our guests especially enjoyed the morning pastries and boxed lunches.

However, after reviewing Invoice #INV-4092, I noticed two billing discrepancies that need correction before we process payment:
1. On June 15, I spoke with your coordinator, Mark Torres, to reduce our final catering headcount from 80 to 70 guests. Your catering team delivered exactly 70 portions of both the morning coffee bar and the boxed lunches on Friday, yet the invoice still reflects the original 80-guest count.
2. During that same June 15 call, we canceled the portable projection screen because the hotel ballroom already had a built-in wall screen. Your AV technician confirmed he did not bring the screen, so that line item should be removed.

Everything else on the invoice—including the four wireless microphones and the delivery fee—is accurate. Could you please issue a corrected invoice by Thursday, June 25, so our accounting team can release payment before month-end?

Best regards,
Clara Nguyen
Events Manager, Crestline Biotech`,
      },
      {
        label: 'Doc 2: Invoice #INV-4092',
        content: `BAYSIDE EVENT SOLUTIONS
INVOICE #INV-4092
Issue Date: June 20
Bill To: Crestline Biotech — Attn: Clara Nguyen
Event: Annual Leadership Summit (June 19, Grand Harbor Ballroom)

------------------------------------------------------------------
Item Description                      Qty    Unit Price    Amount
------------------------------------------------------------------
Morning Coffee & Pastry Bar           80       $12.00     $960.00
Executive Boxed Lunches               80       $22.00   $1,760.00
Wireless Handheld Microphones          4       $65.00     $260.00
Portable Projection Screen & Stand     1      $180.00     $180.00
------------------------------------------------------------------
Subtotal:                                               $3,160.00
Service & Delivery Fee (flat rate):                       $150.00
TOTAL AMOUNT DUE:                                       $3,310.00
------------------------------------------------------------------
Payment Terms: Net 15 days from issue date.
Questions? E-mail billing@baysideevents.com or call (503) 555-0194.`,
      },
    ],
    prompt: 'What is suggested about the Grand Harbor Ballroom?',
    signalHtml: 'Doc 2: Event: Annual Leadership Summit (June 19, <mark class="signal-hl">Grand Harbor Ballroom</mark>) + Doc 1: "because <mark class="signal-hl">the hotel ballroom already had a built-in wall screen</mark>."',
    options: [
      'It is owned and operated by Bayside Event Solutions.',
      'It comes equipped with a permanent projection screen.',
      'It can accommodate no more than seventy summit attendees.',
      'It charges an extra fee for outside catering deliveries.',
    ],
    correctIndex: 1,
    explanationVi: 'Nối 2 văn bản: Doc 2 cho biết hội nghị tổ chức tại "Grand Harbor Ballroom"; Doc 1 cho biết Clara hủy màn chiếu di động vì "the hotel ballroom already had a built-in wall screen" -> "built-in" được paraphrase thành "permanent"!',
    optionReasonsVi: [
      'A. Thuộc sở hữu của Bayside Event Solutions: sai — Doc 1 gọi đó là "the hotel ballroom".',
      'B. Được trang bị sẵn màn chiếu cố định: ĐÚNG — nối tên địa điểm ở Doc 2 với "built-in wall screen" ở Doc 1.',
      'C. Chứa tối đa 70 khách: sai — 70 chỉ là số khách thực tế của công ty sau khi giảm từ 80.',
      'D. Thu thêm phụ phí giao đồ ăn bên ngoài: không có căn cứ.',
    ],
    trapTag: 'Cross-Doc Entity Link + Paraphrase',
    errorCategory: 'Inference',
    targetSeconds: 50,
  },

  // --- Double Passage P7-D2 (5 Qs): Workshop Schedule + Attendee Review E-mail ---
  {
    id: 'R-P7-20',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Double - Web Schedule Detail',
    difficulty: 2,
    groupId: 'P7-D2',
    passageTitle: 'Double Passage: ClearPath Data Analytics Bootcamp',
    passageTexts: [
      {
        label: 'Doc 1: Workshop Schedule (Web Page)',
        content: `CLEARPATH TRAINING INSTITUTE
One-Day Business Analytics Bootcamp — Saturday, April 11
Location: Harbor Innovation Center (3rd Floor)

SCHEDULE OF SESSIONS:
• 9:00 A.M. – 10:30 A.M. | Room 302 | SQL Foundations for Financial Analysts — Instructor: Devon Brooks
• 10:45 A.M. – 12:15 P.M. | Room 305 | Automated Reporting Dashboards — Instructor: Mei-Ling Wu
• 12:15 P.M. – 1:15 P.M. | Atrium Lounge | Complimentary Catered Lunch & Networking
• 1:15 P.M. – 2:45 P.M. | Room 305 | Predictive Forecasting Models — Instructor: Tariq Hassan
• 3:00 P.M. – 4:30 P.M. | Room 308 | Executive Data Storytelling — Instructor: Hannah Lind

REGISTRATION NOTES:
- Standard Fee: $295 (includes digital workbook, sample datasets, and lunch).
- Participants who attend ALL FOUR sessions receive a verified Digital Completion Certificate within five business days.
- Alumni discount: Past bootcamp attendees receive 20% off any future ClearPath workshop.`,
      },
      {
        label: 'Doc 2: Attendee Feedback E-mail',
        content: `To: feedback@clearpathtraining.org
From: Samuel Ortiz <s.ortiz@pinnaclelogistics.com>
Date: April 13
Subject: Feedback on April 11 Business Analytics Bootcamp

Dear ClearPath Team,

Thank you for organizing Saturday’s bootcamp. Overall, the sample datasets were practical and relevant to my role in logistics planning.

I especially want to commend the late-morning dashboard session in Room 305. The step-by-step templates saved me hours of work today, and the instructor answered every attendee’s questions clearly.

My only minor suggestion concerns the room change for the 1:15 P.M. forecasting workshop. Because the notice moving it from Room 305 to Room 310 was posted only on the elevator screen, several of us waited ten minutes outside Room 305 before realizing the switch. Sending a quick SMS alert next time would help.

Unfortunately, a family emergency forced me to leave at 2:50 P.M., so I missed the final session on storytelling. Could I still download the slide deck from that closing session? Also, I’d love to register for your June Python clinic using the returning-student discount.

Best regards,
Samuel Ortiz`,
      },
    ],
    prompt: 'According to the Web page, what is included in the $295 registration fee?',
    signalHtml: 'Doc 1: Standard Fee: $295 (<mark class="signal-hl">includes digital workbook, sample datasets, and lunch</mark>).',
    options: [
      'Lunch, downloadable study files, and practice data',
      'Printed textbooks and a one-on-one coaching call',
      'Admission to the June Python clinic at no cost',
      'Parking validation at the Harbor Innovation Center',
    ],
    correctIndex: 0,
    explanationVi: 'Doc 1 ghi rõ mức phí $295 bao gồm "digital workbook, sample datasets, and lunch" -> paraphrase thành "Lunch, downloadable study files, and practice data".',
    optionReasonsVi: [
      'A. Bữa trưa, tài liệu học dạng số và bộ dữ liệu thực hành: ĐÚNG — paraphrase chính xác cả 3 hạng mục.',
      'B. Sách in giấy và buổi kèm 1-1: sai ("digital workbook", không phải printed textbooks).',
      'C. Miễn phí khóa Python tháng 6: sai — học viên cũ chỉ được giảm 20%, không miễn phí.',
      'D. Miễn phí gửi xe: không được đề cập.',
    ],
    trapTag: 'Paraphrase Check (digital workbook = downloadable study files)',
    errorCategory: 'Paraphrase',
    relatedVocabIds: ['V041'],
    targetSeconds: 45,
  },
  {
    id: 'R-P7-21',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Double - Synonym in Context',
    difficulty: 2,
    groupId: 'P7-D2',
    passageTitle: 'Double Passage: ClearPath Data Analytics Bootcamp',
    passageTexts: [
      {
        label: 'Doc 1: Workshop Schedule (Web Page)',
        content: `CLEARPATH TRAINING INSTITUTE
One-Day Business Analytics Bootcamp — Saturday, April 11
Location: Harbor Innovation Center (3rd Floor)

SCHEDULE OF SESSIONS:
• 9:00 A.M. – 10:30 A.M. | Room 302 | SQL Foundations for Financial Analysts — Instructor: Devon Brooks
• 10:45 A.M. – 12:15 P.M. | Room 305 | Automated Reporting Dashboards — Instructor: Mei-Ling Wu
• 12:15 P.M. – 1:15 P.M. | Atrium Lounge | Complimentary Catered Lunch & Networking
• 1:15 P.M. – 2:45 P.M. | Room 305 | Predictive Forecasting Models — Instructor: Tariq Hassan
• 3:00 P.M. – 4:30 P.M. | Room 308 | Executive Data Storytelling — Instructor: Hannah Lind

REGISTRATION NOTES:
- Standard Fee: $295 (includes digital workbook, sample datasets, and lunch).
- Participants who attend ALL FOUR sessions receive a verified Digital Completion Certificate within five business days.
- Alumni discount: Past bootcamp attendees receive 20% off any future ClearPath workshop.`,
      },
      {
        label: 'Doc 2: Attendee Feedback E-mail',
        content: `To: feedback@clearpathtraining.org
From: Samuel Ortiz <s.ortiz@pinnaclelogistics.com>
Date: April 13
Subject: Feedback on April 11 Business Analytics Bootcamp

Dear ClearPath Team,

Thank you for organizing Saturday’s bootcamp. Overall, the sample datasets were practical and relevant to my role in logistics planning.

I especially want to commend the late-morning dashboard session in Room 305. The step-by-step templates saved me hours of work today, and the instructor answered every attendee’s questions clearly.

My only minor suggestion concerns the room change for the 1:15 P.M. forecasting workshop. Because the notice moving it from Room 305 to Room 310 was posted only on the elevator screen, several of us waited ten minutes outside Room 305 before realizing the switch. Sending a quick SMS alert next time would help.

Unfortunately, a family emergency forced me to leave at 2:50 P.M., so I missed the final session on storytelling. Could I still download the slide deck from that closing session? Also, I’d love to register for your June Python clinic using the returning-student discount.

Best regards,
Samuel Ortiz`,
      },
    ],
    prompt: 'In the e-mail, paragraph 2, line 1, the word "commend" is closest in meaning to',
    signalHtml: 'I especially want to <mark class="signal-hl">commend</mark> the late-morning dashboard session... The step-by-step templates saved me hours of work today.',
    options: ['replace', 'schedule', 'praise', 'postpone'],
    correctIndex: 2,
    explanationVi: 'Samuel khen mẫu bài tập giúp tiết kiệm hàng giờ làm việc và giảng viên giải đáp rõ ràng -> động từ "commend" mang nghĩa khen ngợi, đánh giá cao (= "praise").',
    optionReasonsVi: [
      'A. replace (thay thế): sai nghĩa.',
      'B. schedule (lên lịch): sai nghĩa.',
      'C. praise (khen ngợi): ĐÚNG — đồng nghĩa chuẩn TOEIC với "commend".',
      'D. postpone (hoãn lại): sai nghĩa.',
    ],
    trapTag: 'High-Freq TOEIC Synonym (commend = praise)',
    errorCategory: 'Vocabulary',
    targetSeconds: 38,
  },
  {
    id: 'R-P7-22',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Double - Cross-Document Speaker Match',
    difficulty: 2,
    groupId: 'P7-D2',
    passageTitle: 'Double Passage: ClearPath Data Analytics Bootcamp',
    passageTexts: [
      {
        label: 'Doc 1: Workshop Schedule (Web Page)',
        content: `CLEARPATH TRAINING INSTITUTE
One-Day Business Analytics Bootcamp — Saturday, April 11
Location: Harbor Innovation Center (3rd Floor)

SCHEDULE OF SESSIONS:
• 9:00 A.M. – 10:30 A.M. | Room 302 | SQL Foundations for Financial Analysts — Instructor: Devon Brooks
• 10:45 A.M. – 12:15 P.M. | Room 305 | Automated Reporting Dashboards — Instructor: Mei-Ling Wu
• 12:15 P.M. – 1:15 P.M. | Atrium Lounge | Complimentary Catered Lunch & Networking
• 1:15 P.M. – 2:45 P.M. | Room 305 | Predictive Forecasting Models — Instructor: Tariq Hassan
• 3:00 P.M. – 4:30 P.M. | Room 308 | Executive Data Storytelling — Instructor: Hannah Lind

REGISTRATION NOTES:
- Standard Fee: $295 (includes digital workbook, sample datasets, and lunch).
- Participants who attend ALL FOUR sessions receive a verified Digital Completion Certificate within five business days.
- Alumni discount: Past bootcamp attendees receive 20% off any future ClearPath workshop.`,
      },
      {
        label: 'Doc 2: Attendee Feedback E-mail',
        content: `To: feedback@clearpathtraining.org
From: Samuel Ortiz <s.ortiz@pinnaclelogistics.com>
Date: April 13
Subject: Feedback on April 11 Business Analytics Bootcamp

Dear ClearPath Team,

Thank you for organizing Saturday’s bootcamp. Overall, the sample datasets were practical and relevant to my role in logistics planning.

I especially want to commend the late-morning dashboard session in Room 305. The step-by-step templates saved me hours of work today, and the instructor answered every attendee’s questions clearly.

My only minor suggestion concerns the room change for the 1:15 P.M. forecasting workshop. Because the notice moving it from Room 305 to Room 310 was posted only on the elevator screen, several of us waited ten minutes outside Room 305 before realizing the switch. Sending a quick SMS alert next time would help.

Unfortunately, a family emergency forced me to leave at 2:50 P.M., so I missed the final session on storytelling. Could I still download the slide deck from that closing session? Also, I’d love to register for your June Python clinic using the returning-student discount.

Best regards,
Samuel Ortiz`,
      },
    ],
    prompt: 'Whose session does Mr. Ortiz specifically praise in his e-mail?',
    signalHtml: 'Doc 2: "commend the <mark class="signal-hl">late-morning dashboard session in Room 305</mark>" -> Tra Doc 1: 10:45 A.M. – 12:15 P.M. | Room 305 | Automated Reporting Dashboards — <mark class="signal-hl">Instructor: Mei-Ling Wu</mark>!',
    options: [
      'Devon Brooks',
      'Tariq Hassan',
      'Hannah Lind',
      'Mei-Ling Wu',
    ],
    correctIndex: 3,
    explanationVi: 'Đối chiếu 2 văn bản: Trong Doc 2, Samuel khen ngợi "the late-morning dashboard session in Room 305". Tra bảng lịch trình ở Doc 1: phiên 10:45 A.M. – 12:15 P.M. (Automated Reporting Dashboards, Room 305) do giảng viên Mei-Ling Wu phụ trách.',
    optionReasonsVi: [
      'A. Devon Brooks: dạy buổi đầu sáng (9:00 A.M., SQL Foundations ở Room 302).',
      'B. Tariq Hassan: bẫy cùng Room 305! Ông dạy buổi chiều 1:15 P.M. (Forecasting) — phiên bị đổi sang Room 310.',
      'C. Hannah Lind: dạy buổi cuối 3:00 P.M. mà Samuel phải bỏ lỡ.',
      'D. Mei-Ling Wu: ĐÚNG — giảng viên của phiên Automated Reporting Dashboards (10:45 A.M., Room 305).',
    ],
    trapTag: 'Cross-Doc Room/Time Disambiguation',
    errorCategory: 'Attention',
    targetSeconds: 48,
  },
  {
    id: 'R-P7-23',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Double - Cross-Document Room Change',
    difficulty: 2,
    groupId: 'P7-D2',
    passageTitle: 'Double Passage: ClearPath Data Analytics Bootcamp',
    passageTexts: [
      {
        label: 'Doc 1: Workshop Schedule (Web Page)',
        content: `CLEARPATH TRAINING INSTITUTE
One-Day Business Analytics Bootcamp — Saturday, April 11
Location: Harbor Innovation Center (3rd Floor)

SCHEDULE OF SESSIONS:
• 9:00 A.M. – 10:30 A.M. | Room 302 | SQL Foundations for Financial Analysts — Instructor: Devon Brooks
• 10:45 A.M. – 12:15 P.M. | Room 305 | Automated Reporting Dashboards — Instructor: Mei-Ling Wu
• 12:15 P.M. – 1:15 P.M. | Atrium Lounge | Complimentary Catered Lunch & Networking
• 1:15 P.M. – 2:45 P.M. | Room 305 | Predictive Forecasting Models — Instructor: Tariq Hassan
• 3:00 P.M. – 4:30 P.M. | Room 308 | Executive Data Storytelling — Instructor: Hannah Lind

REGISTRATION NOTES:
- Standard Fee: $295 (includes digital workbook, sample datasets, and lunch).
- Participants who attend ALL FOUR sessions receive a verified Digital Completion Certificate within five business days.
- Alumni discount: Past bootcamp attendees receive 20% off any future ClearPath workshop.`,
      },
      {
        label: 'Doc 2: Attendee Feedback E-mail',
        content: `To: feedback@clearpathtraining.org
From: Samuel Ortiz <s.ortiz@pinnaclelogistics.com>
Date: April 13
Subject: Feedback on April 11 Business Analytics Bootcamp

Dear ClearPath Team,

Thank you for organizing Saturday’s bootcamp. Overall, the sample datasets were practical and relevant to my role in logistics planning.

I especially want to commend the late-morning dashboard session in Room 305. The step-by-step templates saved me hours of work today, and the instructor answered every attendee’s questions clearly.

My only minor suggestion concerns the room change for the 1:15 P.M. forecasting workshop. Because the notice moving it from Room 305 to Room 310 was posted only on the elevator screen, several of us waited ten minutes outside Room 305 before realizing the switch. Sending a quick SMS alert next time would help.

Unfortunately, a family emergency forced me to leave at 2:50 P.M., so I missed the final session on storytelling. Could I still download the slide deck from that closing session? Also, I’d love to register for your June Python clinic using the returning-student discount.

Best regards,
Samuel Ortiz`,
      },
    ],
    prompt: 'Where was Tariq Hassan’s workshop actually held on April 11?',
    signalHtml: 'Doc 1: 1:15 P.M. Predictive Forecasting Models — Tariq Hassan (lịch cũ: Room 305) -> Doc 2: "<mark class="signal-hl">moving it from Room 305 to Room 310</mark>".',
    options: [
      'In Room 305',
      'In Room 310',
      'In Room 308',
      'In the Atrium Lounge',
    ],
    correctIndex: 1,
    explanationVi: 'Đối chiếu 2 tài liệu: Theo lịch gốc ở Doc 1, phiên của Tariq Hassan (1:15 P.M. Predictive Forecasting Models) dự kiến ở Room 305. Nhưng Doc 2 cập nhật rằng nó đã được chuyển từ Room 305 sang Room 310!',
    optionReasonsVi: [
      'A. Room 305: bẫy đọc vội chỉ xem Doc 1! Thực tế đã đổi phòng sang 310.',
      'B. Room 310: ĐÚNG — đối chiếu lịch gốc ở Doc 1 với thông báo đổi phòng trong Doc 2.',
      'C. Room 308: phòng học của phiên 3:00 P.M. (Hannah Lind).',
      'D. Atrium Lounge: khu vực ăn trưa và giao lưu lúc 12:15 P.M.',
    ],
    trapTag: 'Outdated Schedule vs Live Update Trap',
    errorCategory: 'Attention',
    targetSeconds: 48,
  },
  {
    id: 'R-P7-24',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Double - Cross-Document Rule Inference',
    difficulty: 3,
    groupId: 'P7-D2',
    passageTitle: 'Double Passage: ClearPath Data Analytics Bootcamp',
    passageTexts: [
      {
        label: 'Doc 1: Workshop Schedule (Web Page)',
        content: `CLEARPATH TRAINING INSTITUTE
One-Day Business Analytics Bootcamp — Saturday, April 11
Location: Harbor Innovation Center (3rd Floor)

SCHEDULE OF SESSIONS:
• 9:00 A.M. – 10:30 A.M. | Room 302 | SQL Foundations for Financial Analysts — Instructor: Devon Brooks
• 10:45 A.M. – 12:15 P.M. | Room 305 | Automated Reporting Dashboards — Instructor: Mei-Ling Wu
• 12:15 P.M. – 1:15 P.M. | Atrium Lounge | Complimentary Catered Lunch & Networking
• 1:15 P.M. – 2:45 P.M. | Room 305 | Predictive Forecasting Models — Instructor: Tariq Hassan
• 3:00 P.M. – 4:30 P.M. | Room 308 | Executive Data Storytelling — Instructor: Hannah Lind

REGISTRATION NOTES:
- Standard Fee: $295 (includes digital workbook, sample datasets, and lunch).
- Participants who attend ALL FOUR sessions receive a verified Digital Completion Certificate within five business days.
- Alumni discount: Past bootcamp attendees receive 20% off any future ClearPath workshop.`,
      },
      {
        label: 'Doc 2: Attendee Feedback E-mail',
        content: `To: feedback@clearpathtraining.org
From: Samuel Ortiz <s.ortiz@pinnaclelogistics.com>
Date: April 13
Subject: Feedback on April 11 Business Analytics Bootcamp

Dear ClearPath Team,

Thank you for organizing Saturday’s bootcamp. Overall, the sample datasets were practical and relevant to my role in logistics planning.

I especially want to commend the late-morning dashboard session in Room 305. The step-by-step templates saved me hours of work today, and the instructor answered every attendee’s questions clearly.

My only minor suggestion concerns the room change for the 1:15 P.M. forecasting workshop. Because the notice moving it from Room 305 to Room 310 was posted only on the elevator screen, several of us waited ten minutes outside Room 305 before realizing the switch. Sending a quick SMS alert next time would help.

Unfortunately, a family emergency forced me to leave at 2:50 P.M., so I missed the final session on storytelling. Could I still download the slide deck from that closing session? Also, I’d love to register for your June Python clinic using the returning-student discount.

Best regards,
Samuel Ortiz`,
      },
    ],
    prompt: 'Based on both documents, what is true about Mr. Ortiz?',
    signalHtml: 'Doc 1: "attend <mark class="signal-hl">ALL FOUR sessions</mark> receive a verified Digital Completion Certificate" + Doc 2: "<mark class="signal-hl">I missed the final session</mark>" -> KHÔNG đủ điều kiện nhận chứng chỉ (nhưng vẫn được giảm 20% học phí khóa sau).',
    options: [
      'He will receive a Digital Completion Certificate within five business days.',
      'He missed the complimentary lunch due to a family emergency.',
      'He does not qualify for the Digital Completion Certificate for April 11.',
      'He is ineligible for the 20% discount on the June Python clinic.',
    ],
    correctIndex: 2,
    explanationVi: 'Suy luận liên kết 2 văn bản cực hay: Doc 1 quy định phải tham dự ĐỦ CẢ BỐN phiên ("ALL FOUR sessions") mới nhận được Digital Completion Certificate. Doc 2 cho biết Samuel phải về lúc 2:50 P.M. và bỏ lỡ phiên cuối -> anh ấy KHÔNG đủ điều kiện nhận chứng chỉ hoàn thành!',
    optionReasonsVi: [
      'A. Sẽ nhận chứng chỉ sau 5 ngày làm việc: sai vì thiếu phiên thứ 4.',
      'B. Bỏ lỡ bữa trưa miễn phí: sai — anh rời đi lúc 2:50 P.M., sau bữa trưa (12:15–1:15 P.M.) và sau phiên 1:15–2:45 P.M.',
      'C. Không đủ điều kiện nhận Chứng chỉ Hoàn thành của ngày 11/4: ĐÚNG — đối chiếu quy định "ALL FOUR sessions" (Doc 1) với việc bỏ lỡ phiên cuối (Doc 2).',
      'D. Không được giảm 20% khóa Python tháng 6: sai — Doc 1 chỉ yêu cầu là "Past bootcamp attendees" (người từng tham gia), không yêu cầu có chứng chỉ.',
    ],
    trapTag: 'Cross-Doc Policy Eligibility Trap',
    errorCategory: 'Inference',
    targetSeconds: 55,
  },

  // --- Triple Passage P7-T1 (5 Qs): Freight Rate Sheet + Client E-mail + Tracking Update ---
  {
    id: 'R-P7-25',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Triple - Rate Sheet Policy',
    difficulty: 2,
    groupId: 'P7-T1',
    passageTitle: 'Triple Passage: Pacific Crest Freight & Apex Medical Consignment',
    passageTexts: [
      {
        label: 'Doc 1: Freight Rate Sheet (Web Page)',
        content: `PACIFIC CREST FREIGHT — COMMERCIAL SHIPPING TIERS (UP TO 200 KG)

1. Standard Ground (4–5 business days)
   • Base Rate: $420 | Environment: Ambient temperature only
   • Delay Policy: No credit for weather or traffic delays.

2. Priority Express (2 business days)
   • Base Rate: $680 | Environment: Ambient temperature only
   • Delay Policy: 15% credit on base rate if delivery exceeds guaranteed window by more than 12 hours.

3. Cold-Chain Air (24–36 hours | Controlled 2°C–8°C)
   • Base Rate: $950 | Mandatory Thermal Monitoring Fee: $75
   • Delay Policy: 25% credit on base rate if delivery exceeds guaranteed window by more than 6 hours. (Monitoring fee is not subject to discounts or credits.)

CORPORATE LOYALTY PROGRAM:
Registered clients using code CREST10 receive a 10% discount on the base shipping rate only (excludes surcharges and thermal monitoring fees).`,
      },
      {
        label: 'Doc 2: Client E-mail',
        content: `To: dispatch@pacificcrestfreight.com
From: Elena Vance <e.vance@apexmedical.com>
Date: November 12, 9:15 A.M.
Subject: Urgent Consignment #APX-774 to Denver

Dear Dispatch Team,

We need to ship Consignment #APX-774—180 kg of temperature-sensitive diagnostic reagents—from our Seattle depot to Mountain View Hospital Lab in Denver. Because these kits must stay continuously between 2°C and 8°C, please book the appropriate climate-controlled tier.

The hospital’s surgical clinic requires the reagents no later than 10:00 A.M. on Thursday, November 14. Please apply our corporate loyalty code CREST10 and reply with the exact total quote before pickup at 2:00 P.M. today.

Thank you,
Elena Vance
Operations Lead, Apex Medical Devices`,
      },
      {
        label: 'Doc 3: Dispatch & Tracking Update',
        content: `PACIFIC CREST FREIGHT — DISPATCH UPDATE
To: Elena Vance <e.vance@apexmedical.com>
From: Marcus Cho, Senior Logistics Coordinator
Date: November 14, 11:15 A.M.
Re: Consignment #APX-774 Status

Ms. Vance,

I am writing to update you on Consignment #APX-774 (180 kg). Early this morning, severe freezing rain closed the mountain highway near Cheyenne, delaying our primary courier transfer. We immediately reassigned your shipment to Backup Carrier B.

Good news on cargo integrity: our live thermal sensor log confirms the container temperature remained safely at 4°C throughout transit without interruption. However, the revised arrival time at Mountain View Hospital Lab is now 6:00 P.M. today, November 14.

In accordance with our tier guarantee, our billing office will automatically post the applicable delay credit to Apex Medical’s account within three business days. If the hospital receiving dock closes before 6:00 P.M., please call me directly at extension 209 so we can coordinate an after-hours handover with hospital security.

Sincerely,
Marcus Cho`,
      },
    ],
    prompt: 'According to the Web page, what restriction applies to the CREST10 loyalty discount?',
    signalHtml: 'Doc 1: Registered clients using code CREST10 receive a <mark class="signal-hl">10% discount on the base shipping rate only (excludes surcharges and thermal monitoring fees)</mark>.',
    options: [
      'It cannot be applied to thermal monitoring fees or surcharges.',
      'It is valid only for shipments weighing less than 100 kilograms.',
      'It cannot be used on Cold-Chain Air consignments.',
      'It expires automatically whenever a shipment is delayed.',
    ],
    correctIndex: 0,
    explanationVi: 'Cuối Doc 1 nêu rõ mã CREST10 giảm 10% CHỈ trên giá cước nền ("base shipping rate only"), không áp dụng cho phụ phí và phí giám sát nhiệt độ ("excludes surcharges and thermal monitoring fees").',
    optionReasonsVi: [
      'A. Không áp dụng cho phí giám sát nhiệt độ hoặc phụ phí: ĐÚNG — khớp hoàn toàn câu ghi chú Corporate Loyalty Program ở Doc 1.',
      'B. Chỉ áp dụng cho kiện dưới 100 kg: sai — bảng giá áp dụng cho mức tới 200 kg và không có giới hạn 100 kg.',
      'C. Không dùng được cho Cold-Chain Air: sai — áp dụng được cho base rate của gói Cold-Chain Air.',
      'D. Hết hạn khi lô hàng bị trễ: không hề có quy định này.',
    ],
    trapTag: 'Triple Passage Policy Detail',
    errorCategory: 'Attention',
    relatedVocabIds: ['V082'],
    targetSeconds: 48,
  },
  {
    id: 'R-P7-26',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Triple - Cross-Doc Tier Selection (Doc 1 + Doc 2)',
    difficulty: 2,
    groupId: 'P7-T1',
    passageTitle: 'Triple Passage: Pacific Crest Freight & Apex Medical Consignment',
    passageTexts: [
      {
        label: 'Doc 1: Freight Rate Sheet (Web Page)',
        content: `PACIFIC CREST FREIGHT — COMMERCIAL SHIPPING TIERS (UP TO 200 KG)

1. Standard Ground (4–5 business days)
   • Base Rate: $420 | Environment: Ambient temperature only
   • Delay Policy: No credit for weather or traffic delays.

2. Priority Express (2 business days)
   • Base Rate: $680 | Environment: Ambient temperature only
   • Delay Policy: 15% credit on base rate if delivery exceeds guaranteed window by more than 12 hours.

3. Cold-Chain Air (24–36 hours | Controlled 2°C–8°C)
   • Base Rate: $950 | Mandatory Thermal Monitoring Fee: $75
   • Delay Policy: 25% credit on base rate if delivery exceeds guaranteed window by more than 6 hours. (Monitoring fee is not subject to discounts or credits.)

CORPORATE LOYALTY PROGRAM:
Registered clients using code CREST10 receive a 10% discount on the base shipping rate only (excludes surcharges and thermal monitoring fees).`,
      },
      {
        label: 'Doc 2: Client E-mail',
        content: `To: dispatch@pacificcrestfreight.com
From: Elena Vance <e.vance@apexmedical.com>
Date: November 12, 9:15 A.M.
Subject: Urgent Consignment #APX-774 to Denver

Dear Dispatch Team,

We need to ship Consignment #APX-774—180 kg of temperature-sensitive diagnostic reagents—from our Seattle depot to Mountain View Hospital Lab in Denver. Because these kits must stay continuously between 2°C and 8°C, please book the appropriate climate-controlled tier.

The hospital’s surgical clinic requires the reagents no later than 10:00 A.M. on Thursday, November 14. Please apply our corporate loyalty code CREST10 and reply with the exact total quote before pickup at 2:00 P.M. today.

Thank you,
Elena Vance
Operations Lead, Apex Medical Devices`,
      },
      {
        label: 'Doc 3: Dispatch & Tracking Update',
        content: `PACIFIC CREST FREIGHT — DISPATCH UPDATE
To: Elena Vance <e.vance@apexmedical.com>
From: Marcus Cho, Senior Logistics Coordinator
Date: November 14, 11:15 A.M.
Re: Consignment #APX-774 Status

Ms. Vance,

I am writing to update you on Consignment #APX-774 (180 kg). Early this morning, severe freezing rain closed the mountain highway near Cheyenne, delaying our primary courier transfer. We immediately reassigned your shipment to Backup Carrier B.

Good news on cargo integrity: our live thermal sensor log confirms the container temperature remained safely at 4°C throughout transit without interruption. However, the revised arrival time at Mountain View Hospital Lab is now 6:00 P.M. today, November 14.

In accordance with our tier guarantee, our billing office will automatically post the applicable delay credit to Apex Medical’s account within three business days. If the hospital receiving dock closes before 6:00 P.M., please call me directly at extension 209 so we can coordinate an after-hours handover with hospital security.

Sincerely,
Marcus Cho`,
      },
    ],
    prompt: 'Which shipping tier was booked for Consignment #APX-774?',
    signalHtml: 'Doc 2: "180 kg... must stay continuously <mark class="signal-hl">between 2°C and 8°C</mark>" -> Tra Doc 1: Gói duy nhất hỗ trợ Controlled 2°C–8°C là <mark class="signal-hl">Cold-Chain Air</mark>.',
    options: [
      'Priority Express',
      'Cold-Chain Air',
      'Standard Ground',
      'Backup Carrier Economy',
    ],
    correctIndex: 1,
    explanationVi: 'Đối chiếu Doc 2 + Doc 1: Elena yêu cầu nhiệt độ bảo quản liên tục 2°C–8°C ("between 2°C and 8°C"). Trên Doc 1, Standard Ground và Priority Express đều là "Ambient temperature only" (nhiệt độ thường) -> chỉ có "Cold-Chain Air" đáp ứng 2°C–8°C.',
    optionReasonsVi: [
      'A. Priority Express: sai — chỉ hỗ trợ nhiệt độ thường ("Ambient temperature only").',
      'B. Cold-Chain Air: ĐÚNG — gói duy nhất kiểm soát nhiệt độ 2°C–8°C và giao trong 24–36 giờ.',
      'C. Standard Ground: sai — nhiệt độ thường và mất 4–5 ngày làm việc.',
      'D. Backup Carrier Economy: bẫy trộn cụm "Backup Carrier B" từ Doc 3.',
    ],
    trapTag: 'Cross-Doc Requirement Matching',
    errorCategory: 'Attention',
    targetSeconds: 45,
  },
  {
    id: 'R-P7-27',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Triple - Cross-Doc Price Calculation (Doc 1 + Doc 2)',
    difficulty: 3,
    groupId: 'P7-T1',
    passageTitle: 'Triple Passage: Pacific Crest Freight & Apex Medical Consignment',
    passageTexts: [
      {
        label: 'Doc 1: Freight Rate Sheet (Web Page)',
        content: `PACIFIC CREST FREIGHT — COMMERCIAL SHIPPING TIERS (UP TO 200 KG)

1. Standard Ground (4–5 business days)
   • Base Rate: $420 | Environment: Ambient temperature only
   • Delay Policy: No credit for weather or traffic delays.

2. Priority Express (2 business days)
   • Base Rate: $680 | Environment: Ambient temperature only
   • Delay Policy: 15% credit on base rate if delivery exceeds guaranteed window by more than 12 hours.

3. Cold-Chain Air (24–36 hours | Controlled 2°C–8°C)
   • Base Rate: $950 | Mandatory Thermal Monitoring Fee: $75
   • Delay Policy: 25% credit on base rate if delivery exceeds guaranteed window by more than 6 hours. (Monitoring fee is not subject to discounts or credits.)

CORPORATE LOYALTY PROGRAM:
Registered clients using code CREST10 receive a 10% discount on the base shipping rate only (excludes surcharges and thermal monitoring fees).`,
      },
      {
        label: 'Doc 2: Client E-mail',
        content: `To: dispatch@pacificcrestfreight.com
From: Elena Vance <e.vance@apexmedical.com>
Date: November 12, 9:15 A.M.
Subject: Urgent Consignment #APX-774 to Denver

Dear Dispatch Team,

We need to ship Consignment #APX-774—180 kg of temperature-sensitive diagnostic reagents—from our Seattle depot to Mountain View Hospital Lab in Denver. Because these kits must stay continuously between 2°C and 8°C, please book the appropriate climate-controlled tier.

The hospital’s surgical clinic requires the reagents no later than 10:00 A.M. on Thursday, November 14. Please apply our corporate loyalty code CREST10 and reply with the exact total quote before pickup at 2:00 P.M. today.

Thank you,
Elena Vance
Operations Lead, Apex Medical Devices`,
      },
      {
        label: 'Doc 3: Dispatch & Tracking Update',
        content: `PACIFIC CREST FREIGHT — DISPATCH UPDATE
To: Elena Vance <e.vance@apexmedical.com>
From: Marcus Cho, Senior Logistics Coordinator
Date: November 14, 11:15 A.M.
Re: Consignment #APX-774 Status

Ms. Vance,

I am writing to update you on Consignment #APX-774 (180 kg). Early this morning, severe freezing rain closed the mountain highway near Cheyenne, delaying our primary courier transfer. We immediately reassigned your shipment to Backup Carrier B.

Good news on cargo integrity: our live thermal sensor log confirms the container temperature remained safely at 4°C throughout transit without interruption. However, the revised arrival time at Mountain View Hospital Lab is now 6:00 P.M. today, November 14.

In accordance with our tier guarantee, our billing office will automatically post the applicable delay credit to Apex Medical’s account within three business days. If the hospital receiving dock closes before 6:00 P.M., please call me directly at extension 209 so we can coordinate an after-hours handover with hospital security.

Sincerely,
Marcus Cho`,
      },
    ],
    prompt: 'What was the initial total quote for Consignment #APX-774 after applying code CREST10 (before the November 14 delay)?',
    signalHtml: 'Cold-Chain Air Base Rate <mark class="signal-hl">$950</mark> × 90% (giảm 10% CREST10) = <mark class="signal-hl">$855</mark> + Thermal Monitoring Fee <mark class="signal-hl">$75</mark> (KHÔNG giảm!) = <mark class="signal-hl">$930</mark>.',
    options: [
      '$855.00',
      '$922.50',
      '$930.00',
      '$1,025.00',
    ],
    correctIndex: 2,
    explanationVi: 'Bài toán 2 bước chuẩn Triple Passage: Giá nền Cold-Chain Air = $950 -> áp mã CREST10 giảm 10% (-$95) còn $855. Cộng thêm Mandatory Thermal Monitoring Fee $75 (Doc 1 nhấn mạnh KHÔNG áp dụng giảm giá trên phí giám sát) -> $855 + $75 = $930.00!',
    optionReasonsVi: [
      'A. $855.00: bẫy quên cộng phí giám sát nhiệt độ bắt buộc $75!',
      'B. $922.50: bẫy giảm 10% lên cả tổng $1,025 ($1,025 × 0.9 = $922.50) — vi phạm quy tắc "excludes thermal monitoring fees"!',
      'C. $930.00: ĐÚNG — ($950 × 0.90) + $75 = $855 + $75 = $930.00.',
      'D. $1,025.00: bẫy quên áp mã giảm giá CREST10 ($950 + $75).',
    ],
    trapTag: 'Triple Passage Math + Exclusion Rule',
    errorCategory: 'Attention',
    targetSeconds: 65,
  },
  {
    id: 'R-P7-28',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Triple - 3-Way Cross-Reference (Doc 1 + 2 + 3)',
    difficulty: 3,
    groupId: 'P7-T1',
    passageTitle: 'Triple Passage: Pacific Crest Freight & Apex Medical Consignment',
    passageTexts: [
      {
        label: 'Doc 1: Freight Rate Sheet (Web Page)',
        content: `PACIFIC CREST FREIGHT — COMMERCIAL SHIPPING TIERS (UP TO 200 KG)

1. Standard Ground (4–5 business days)
   • Base Rate: $420 | Environment: Ambient temperature only
   • Delay Policy: No credit for weather or traffic delays.

2. Priority Express (2 business days)
   • Base Rate: $680 | Environment: Ambient temperature only
   • Delay Policy: 15% credit on base rate if delivery exceeds guaranteed window by more than 12 hours.

3. Cold-Chain Air (24–36 hours | Controlled 2°C–8°C)
   • Base Rate: $950 | Mandatory Thermal Monitoring Fee: $75
   • Delay Policy: 25% credit on base rate if delivery exceeds guaranteed window by more than 6 hours. (Monitoring fee is not subject to discounts or credits.)

CORPORATE LOYALTY PROGRAM:
Registered clients using code CREST10 receive a 10% discount on the base shipping rate only (excludes surcharges and thermal monitoring fees).`,
      },
      {
        label: 'Doc 2: Client E-mail',
        content: `To: dispatch@pacificcrestfreight.com
From: Elena Vance <e.vance@apexmedical.com>
Date: November 12, 9:15 A.M.
Subject: Urgent Consignment #APX-774 to Denver

Dear Dispatch Team,

We need to ship Consignment #APX-774—180 kg of temperature-sensitive diagnostic reagents—from our Seattle depot to Mountain View Hospital Lab in Denver. Because these kits must stay continuously between 2°C and 8°C, please book the appropriate climate-controlled tier.

The hospital’s surgical clinic requires the reagents no later than 10:00 A.M. on Thursday, November 14. Please apply our corporate loyalty code CREST10 and reply with the exact total quote before pickup at 2:00 P.M. today.

Thank you,
Elena Vance
Operations Lead, Apex Medical Devices`,
      },
      {
        label: 'Doc 3: Dispatch & Tracking Update',
        content: `PACIFIC CREST FREIGHT — DISPATCH UPDATE
To: Elena Vance <e.vance@apexmedical.com>
From: Marcus Cho, Senior Logistics Coordinator
Date: November 14, 11:15 A.M.
Re: Consignment #APX-774 Status

Ms. Vance,

I am writing to update you on Consignment #APX-774 (180 kg). Early this morning, severe freezing rain closed the mountain highway near Cheyenne, delaying our primary courier transfer. We immediately reassigned your shipment to Backup Carrier B.

Good news on cargo integrity: our live thermal sensor log confirms the container temperature remained safely at 4°C throughout transit without interruption. However, the revised arrival time at Mountain View Hospital Lab is now 6:00 P.M. today, November 14.

In accordance with our tier guarantee, our billing office will automatically post the applicable delay credit to Apex Medical’s account within three business days. If the hospital receiving dock closes before 6:00 P.M., please call me directly at extension 209 so we can coordinate an after-hours handover with hospital security.

Sincerely,
Marcus Cho`,
      },
    ],
    prompt: 'Based on all three documents, what credit will Pacific Crest Freight automatically issue to Apex Medical?',
    signalHtml: 'Doc 2: hạn giao <mark class="signal-hl">10:00 A.M. Nov 14</mark> + Doc 3: giao lúc <mark class="signal-hl">6:00 P.M. Nov 14</mark> (trễ <mark class="signal-hl">8 giờ > 6 giờ</mark>) + Doc 1: Cold-Chain Air trễ > 6 giờ được hoàn <mark class="signal-hl">25% base rate</mark>!',
    options: [
      'A 15% credit on the Priority Express base rate',
      'A full refund of the $75 thermal monitoring fee',
      'No credit because weather delays are never covered',
      'A 25% credit on the Cold-Chain Air base rate',
    ],
    correctIndex: 3,
    explanationVi: 'Câu liên kết 3 văn bản kinh điển: (1) Doc 2 hẹn giao trước 10:00 A.M. ngày 14/11; (2) Doc 3 báo đến 6:00 P.M. ngày 14/11 -> trễ 8 tiếng (> 6 tiếng); (3) Doc 1 quy định Cold-Chain Air trễ quá 6 tiếng sẽ được hoàn 25% giá cước nền ("25% credit on base rate")!',
    optionReasonsVi: [
      'A. Hoàn 15% của Priority Express: sai gói cước (lô hàng dùng Cold-Chain Air).',
      'B. Hoàn $75 phí giám sát nhiệt độ: sai — Doc 1 ghi rõ "Monitoring fee is not subject to discounts or credits".',
      'C. Không hoàn tiền do thời tiết: bẫy trộn quy định của gói Standard Ground ("No credit for weather...").',
      'D. Hoàn 25% giá cước nền Cold-Chain Air: ĐÚNG — tổng hợp chuẩn xác 3 văn bản (8 giờ trễ > ngưỡng 6 giờ).',
    ],
    trapTag: '3-Way Cross-Doc Policy Verification',
    errorCategory: 'Inference',
    targetSeconds: 65,
  },
  {
    id: 'R-P7-29',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Triple - NOT True / Detail Trap',
    difficulty: 2,
    groupId: 'P7-T1',
    passageTitle: 'Triple Passage: Pacific Crest Freight & Apex Medical Consignment',
    passageTexts: [
      {
        label: 'Doc 1: Freight Rate Sheet (Web Page)',
        content: `PACIFIC CREST FREIGHT — COMMERCIAL SHIPPING TIERS (UP TO 200 KG)

1. Standard Ground (4–5 business days)
   • Base Rate: $420 | Environment: Ambient temperature only
   • Delay Policy: No credit for weather or traffic delays.

2. Priority Express (2 business days)
   • Base Rate: $680 | Environment: Ambient temperature only
   • Delay Policy: 15% credit on base rate if delivery exceeds guaranteed window by more than 12 hours.

3. Cold-Chain Air (24–36 hours | Controlled 2°C–8°C)
   • Base Rate: $950 | Mandatory Thermal Monitoring Fee: $75
   • Delay Policy: 25% credit on base rate if delivery exceeds guaranteed window by more than 6 hours. (Monitoring fee is not subject to discounts or credits.)

CORPORATE LOYALTY PROGRAM:
Registered clients using code CREST10 receive a 10% discount on the base shipping rate only (excludes surcharges and thermal monitoring fees).`,
      },
      {
        label: 'Doc 2: Client E-mail',
        content: `To: dispatch@pacificcrestfreight.com
From: Elena Vance <e.vance@apexmedical.com>
Date: November 12, 9:15 A.M.
Subject: Urgent Consignment #APX-774 to Denver

Dear Dispatch Team,

We need to ship Consignment #APX-774—180 kg of temperature-sensitive diagnostic reagents—from our Seattle depot to Mountain View Hospital Lab in Denver. Because these kits must stay continuously between 2°C and 8°C, please book the appropriate climate-controlled tier.

The hospital’s surgical clinic requires the reagents no later than 10:00 A.M. on Thursday, November 14. Please apply our corporate loyalty code CREST10 and reply with the exact total quote before pickup at 2:00 P.M. today.

Thank you,
Elena Vance
Operations Lead, Apex Medical Devices`,
      },
      {
        label: 'Doc 3: Dispatch & Tracking Update',
        content: `PACIFIC CREST FREIGHT — DISPATCH UPDATE
To: Elena Vance <e.vance@apexmedical.com>
From: Marcus Cho, Senior Logistics Coordinator
Date: November 14, 11:15 A.M.
Re: Consignment #APX-774 Status

Ms. Vance,

I am writing to update you on Consignment #APX-774 (180 kg). Early this morning, severe freezing rain closed the mountain highway near Cheyenne, delaying our primary courier transfer. We immediately reassigned your shipment to Backup Carrier B.

Good news on cargo integrity: our live thermal sensor log confirms the container temperature remained safely at 4°C throughout transit without interruption. However, the revised arrival time at Mountain View Hospital Lab is now 6:00 P.M. today, November 14.

In accordance with our tier guarantee, our billing office will automatically post the applicable delay credit to Apex Medical’s account within three business days. If the hospital receiving dock closes before 6:00 P.M., please call me directly at extension 209 so we can coordinate an after-hours handover with hospital security.

Sincerely,
Marcus Cho`,
      },
    ],
    prompt: 'According to Mr. Cho’s update, which of the following is NOT true about Consignment #APX-774?',
    signalHtml: 'Doc 3: "our live thermal sensor log confirms <mark class="signal-hl">the container temperature remained safely at 4°C throughout transit</mark>" (4°C nằm hoàn toàn trong dải an toàn 2°C–8°C!).',
    options: [
      'The reagents were exposed to unsafe temperatures during the highway detour.',
      'The consignment was transferred to a secondary carrier because of freezing rain.',
      'Ms. Vance can call extension 209 to arrange an after-hours hospital delivery.',
      'The billing office will post the delay credit within three business days.',
    ],
    correctIndex: 0,
    explanationVi: 'Câu hỏi NOT: Doc 3 khẳng định nhiệt độ thùng hàng giữ an toàn ổn định ở 4°C xuyên suốt hành trình ("remained safely at 4°C throughout transit", nằm gọn trong ngưỡng 2°C–8°C ở Doc 2) -> phát biểu A (bị phơi nhiễm nhiệt độ không an toàn) là SAI!',
    optionReasonsVi: [
      'A. Thuốc thử bị phơi nhiễm nhiệt độ không an toàn: ĐÚNG LÀ ĐÁP ÁN CẦN CHỌN (SAI với bài vì nhiệt độ giữ ổn định 4°C).',
      'B. ĐÚNG với bài (chuyển sang Backup Carrier B do mưa đóng băng) -> loại vì hỏi NOT.',
      'C. ĐÚNG với bài (gọi máy lẻ 209 để phối hợp bàn giao ngoài giờ với bảo vệ bệnh viện) -> loại.',
      'D. ĐÚNG với bài (tự động cộng tín dụng hoàn tiền trong vòng 3 ngày làm việc) -> loại.',
    ],
    trapTag: 'Triple Passage NOT Verification',
    errorCategory: 'Attention',
    targetSeconds: 50,
  },

  // --- Triple Passage P7-T2 (5 Qs): Job Posting + Applicant E-mail + HR Evaluation Memo ---
  {
    id: 'R-P7-30',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Triple - Job Posting (NOT Required)',
    difficulty: 2,
    groupId: 'P7-T2',
    passageTitle: 'Triple Passage: Bayside Renewable Energy Procurement Hiring',
    passageTexts: [
      {
        label: 'Doc 1: Job Posting',
        content: `BAYSIDE RENEWABLE ENERGY — CAREER OPPORTUNITY
Position: Senior Procurement Analyst
Location: Tacoma, WA (Hybrid: 3 days in office, 2 days remote)
Application Deadline: May 18

REQUIRED QUALIFICATIONS:
• Bachelor’s degree in Supply Chain, Finance, or Business Administration
• At least 5 years of procurement or vendor-management experience
• Hands-on proficiency in SAP or equivalent enterprise ERP platforms

PREFERRED (NOT REQUIRED):
• Bilingual fluency in Spanish and English
• Active Certified Professional in Supply Management (CPSM) credential

ANNUAL COMPENSATION BANDS:
• Band A ($88,000): 5–7 years experience, without CPSM credential
• Band B ($96,000): 5–7 years experience, WITH active CPSM credential
• Band C ($104,000): 8+ years experience, WITH active CPSM credential

To apply, e-mail your cover letter and résumé to careers@baysiderenewable.com.`,
      },
      {
        label: 'Doc 2: Applicant Cover E-mail',
        content: `To: careers@baysiderenewable.com
From: David Park <david.park@mail.net>
Date: May 14
Subject: Application — Senior Procurement Analyst

Dear Hiring Committee,

Please find attached my résumé for the Senior Procurement Analyst opening in Tacoma. I hold a B.S. in Business Administration and bring six years of vendor-management experience at Orion Solar Corp., where I use SAP ERP daily to negotiate utility-scale inverter and solar-panel contracts.

In March 2024, I earned my CPSM certification, which remains active and in good standing. While I do not speak Spanish, I am fluent in English and Korean and have worked closely with component manufacturers across East Asia.

I would be available to begin in mid-June. If selected, I would also appreciate knowing whether Mondays can be designated as one of the two remote workdays. Thank you for your time and consideration.

Sincerely,
David Park`,
      },
      {
        label: 'Doc 3: Internal HR Evaluation Memo',
        content: `INTERNAL MEMORANDUM — CONFIDENTIAL
To: Victor Gomez, Director of Human Resources
From: Hannah Brooks, Procurement Hiring Lead
Date: May 27
Subject: Finalist Selection — Senior Procurement Analyst

Victor,

Following final-round interviews with our top three candidates, here is our hiring decision:

• Sofia Mendez (9 years experience, bilingual Spanish/English, active CPSM): Strongest overall profile, but she notified us on May 26 that she accepted a director position in Portland and withdrew her candidacy.
• Trevor Lin (7 years experience, active CPSM): Impressed the panel during contract-negotiation roleplay, but he has only tracked orders in spreadsheets and lacks direct SAP or enterprise ERP experience—failing one of our mandatory requirements.
• David Park: Fulfilled every mandatory requirement, delivered the top score on the supplier-cost modeling case study, and brings valuable East Asian supplier knowledge.

Please issue an official offer letter to Mr. Park at his qualifying compensation band with a target start date of June 15. You may also confirm in the offer package that Monday and Friday are approved remote days for our analytics team.

Best,
Hannah`,
      },
    ],
    prompt: 'According to the job posting, which of the following is NOT a required qualification for the position?',
    signalHtml: 'Doc 1: <mark class="signal-hl">PREFERRED (NOT REQUIRED): Bilingual fluency in Spanish and English</mark> (nằm ở mục Ưu tiên, không bắt buộc!).',
    options: [
      'A bachelor’s degree in a business-related field',
      'Fluency in both Spanish and English',
      'Experience using an enterprise ERP system',
      'At least five years of vendor-management experience',
    ],
    correctIndex: 1,
    explanationVi: 'Kiểm tra kỹ 2 tiêu mục ở Doc 1: "REQUIRED QUALIFICATIONS" gồm bằng cử nhân, 5+ năm kinh nghiệm, thành thạo SAP/ERP. Trong khi đó "Bilingual fluency in Spanish and English" nằm ở mục "PREFERRED (NOT REQUIRED)"!',
    optionReasonsVi: [
      'A. Bằng cử nhân ngành kinh doanh/tài chính/chuỗi cung ứng: là yêu cầu BẮT BUỘC -> loại vì hỏi NOT.',
      'B. Thành thạo tiếng Tây Ban Nha và tiếng Anh: ĐÚNG LÀ ĐÁP ÁN CẦN CHỌN — chỉ là điểm cộng ưu tiên (Preferred), không bắt buộc.',
      'C. Kinh nghiệm dùng hệ thống ERP: là yêu cầu BẮT BUỘC -> loại.',
      'D. Ít nhất 5 năm kinh nghiệm quản lý nhà cung cấp: là yêu cầu BẮT BUỘC -> loại.',
    ],
    trapTag: 'Required vs Preferred Trap',
    errorCategory: 'Attention',
    relatedVocabIds: ['V060', 'V080'],
    targetSeconds: 45,
  },
  {
    id: 'R-P7-31',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Triple - Cross-Doc Qualification Match (Doc 1 + Doc 2)',
    difficulty: 2,
    groupId: 'P7-T2',
    passageTitle: 'Triple Passage: Bayside Renewable Energy Procurement Hiring',
    passageTexts: [
      {
        label: 'Doc 1: Job Posting',
        content: `BAYSIDE RENEWABLE ENERGY — CAREER OPPORTUNITY
Position: Senior Procurement Analyst
Location: Tacoma, WA (Hybrid: 3 days in office, 2 days remote)
Application Deadline: May 18

REQUIRED QUALIFICATIONS:
• Bachelor’s degree in Supply Chain, Finance, or Business Administration
• At least 5 years of procurement or vendor-management experience
• Hands-on proficiency in SAP or equivalent enterprise ERP platforms

PREFERRED (NOT REQUIRED):
• Bilingual fluency in Spanish and English
• Active Certified Professional in Supply Management (CPSM) credential

ANNUAL COMPENSATION BANDS:
• Band A ($88,000): 5–7 years experience, without CPSM credential
• Band B ($96,000): 5–7 years experience, WITH active CPSM credential
• Band C ($104,000): 8+ years experience, WITH active CPSM credential

To apply, e-mail your cover letter and résumé to careers@baysiderenewable.com.`,
      },
      {
        label: 'Doc 2: Applicant Cover E-mail',
        content: `To: careers@baysiderenewable.com
From: David Park <david.park@mail.net>
Date: May 14
Subject: Application — Senior Procurement Analyst

Dear Hiring Committee,

Please find attached my résumé for the Senior Procurement Analyst opening in Tacoma. I hold a B.S. in Business Administration and bring six years of vendor-management experience at Orion Solar Corp., where I use SAP ERP daily to negotiate utility-scale inverter and solar-panel contracts.

In March 2024, I earned my CPSM certification, which remains active and in good standing. While I do not speak Spanish, I am fluent in English and Korean and have worked closely with component manufacturers across East Asia.

I would be available to begin in mid-June. If selected, I would also appreciate knowing whether Mondays can be designated as one of the two remote workdays. Thank you for your time and consideration.

Sincerely,
David Park`,
      },
      {
        label: 'Doc 3: Internal HR Evaluation Memo',
        content: `INTERNAL MEMORANDUM — CONFIDENTIAL
To: Victor Gomez, Director of Human Resources
From: Hannah Brooks, Procurement Hiring Lead
Date: May 27
Subject: Finalist Selection — Senior Procurement Analyst

Victor,

Following final-round interviews with our top three candidates, here is our hiring decision:

• Sofia Mendez (9 years experience, bilingual Spanish/English, active CPSM): Strongest overall profile, but she notified us on May 26 that she accepted a director position in Portland and withdrew her candidacy.
• Trevor Lin (7 years experience, active CPSM): Impressed the panel during contract-negotiation roleplay, but he has only tracked orders in spreadsheets and lacks direct SAP or enterprise ERP experience—failing one of our mandatory requirements.
• David Park: Fulfilled every mandatory requirement, delivered the top score on the supplier-cost modeling case study, and brings valuable East Asian supplier knowledge.

Please issue an official offer letter to Mr. Park at his qualifying compensation band with a target start date of June 15. You may also confirm in the offer package that Monday and Friday are approved remote days for our analytics team.

Best,
Hannah`,
      },
    ],
    prompt: 'Which preferred qualification listed in the job posting does Mr. Park possess?',
    signalHtml: 'Doc 1 Preferred: Spanish/English OR <mark class="signal-hl">Active CPSM credential</mark> -> Doc 2: "While I do not speak Spanish... I earned my <mark class="signal-hl">CPSM certification, which remains active</mark>."',
    options: [
      'Bilingual fluency in Spanish and English',
      'More than eight years of solar procurement experience',
      'Previous director-level leadership in Portland',
      'An active CPSM supply-management certification',
    ],
    correctIndex: 3,
    explanationVi: 'Đối chiếu Doc 1 + Doc 2: Trong 2 điểm ưu tiên (Preferred), David Park không biết tiếng Tây Ban Nha (anh biết tiếng Hàn) nhưng anh CÓ chứng chỉ CPSM đang còn hiệu lực ("earned my CPSM certification, which remains active")!',
    optionReasonsVi: [
      'A. Song ngữ Tây Ban Nha - Anh: sai — David nói rõ "I do not speak Spanish" (Sofia Mendez mới nói tiếng Tây Ban Nha).',
      'B. Hơn 8 năm kinh nghiệm: sai — David có 6 năm kinh nghiệm.',
      'C. Từng làm giám đốc tại Portland: bẫy trộn chi tiết công việc mới của Sofia Mendez ở Doc 3.',
      'D. Chứng chỉ CPSM còn hiệu lực: ĐÚNG — đối chiếu trực tiếp mục Preferred (Doc 1) và đoạn 2 thư xin việc (Doc 2).',
    ],
    trapTag: 'Cross-Doc Candidate Profile Check',
    errorCategory: 'Attention',
    targetSeconds: 48,
  },
  {
    id: 'R-P7-32',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Triple - 3-Way Salary Band Calculation',
    difficulty: 3,
    groupId: 'P7-T2',
    passageTitle: 'Triple Passage: Bayside Renewable Energy Procurement Hiring',
    passageTexts: [
      {
        label: 'Doc 1: Job Posting',
        content: `BAYSIDE RENEWABLE ENERGY — CAREER OPPORTUNITY
Position: Senior Procurement Analyst
Location: Tacoma, WA (Hybrid: 3 days in office, 2 days remote)
Application Deadline: May 18

REQUIRED QUALIFICATIONS:
• Bachelor’s degree in Supply Chain, Finance, or Business Administration
• At least 5 years of procurement or vendor-management experience
• Hands-on proficiency in SAP or equivalent enterprise ERP platforms

PREFERRED (NOT REQUIRED):
• Bilingual fluency in Spanish and English
• Active Certified Professional in Supply Management (CPSM) credential

ANNUAL COMPENSATION BANDS:
• Band A ($88,000): 5–7 years experience, without CPSM credential
• Band B ($96,000): 5–7 years experience, WITH active CPSM credential
• Band C ($104,000): 8+ years experience, WITH active CPSM credential

To apply, e-mail your cover letter and résumé to careers@baysiderenewable.com.`,
      },
      {
        label: 'Doc 2: Applicant Cover E-mail',
        content: `To: careers@baysiderenewable.com
From: David Park <david.park@mail.net>
Date: May 14
Subject: Application — Senior Procurement Analyst

Dear Hiring Committee,

Please find attached my résumé for the Senior Procurement Analyst opening in Tacoma. I hold a B.S. in Business Administration and bring six years of vendor-management experience at Orion Solar Corp., where I use SAP ERP daily to negotiate utility-scale inverter and solar-panel contracts.

In March 2024, I earned my CPSM certification, which remains active and in good standing. While I do not speak Spanish, I am fluent in English and Korean and have worked closely with component manufacturers across East Asia.

I would be available to begin in mid-June. If selected, I would also appreciate knowing whether Mondays can be designated as one of the two remote workdays. Thank you for your time and consideration.

Sincerely,
David Park`,
      },
      {
        label: 'Doc 3: Internal HR Evaluation Memo',
        content: `INTERNAL MEMORANDUM — CONFIDENTIAL
To: Victor Gomez, Director of Human Resources
From: Hannah Brooks, Procurement Hiring Lead
Date: May 27
Subject: Finalist Selection — Senior Procurement Analyst

Victor,

Following final-round interviews with our top three candidates, here is our hiring decision:

• Sofia Mendez (9 years experience, bilingual Spanish/English, active CPSM): Strongest overall profile, but she notified us on May 26 that she accepted a director position in Portland and withdrew her candidacy.
• Trevor Lin (7 years experience, active CPSM): Impressed the panel during contract-negotiation roleplay, but he has only tracked orders in spreadsheets and lacks direct SAP or enterprise ERP experience—failing one of our mandatory requirements.
• David Park: Fulfilled every mandatory requirement, delivered the top score on the supplier-cost modeling case study, and brings valuable East Asian supplier knowledge.

Please issue an official offer letter to Mr. Park at his qualifying compensation band with a target start date of June 15. You may also confirm in the offer package that Monday and Friday are approved remote days for our analytics team.

Best,
Hannah`,
      },
    ],
    prompt: 'What annual salary will Mr. Gomez most likely include in Mr. Park’s offer letter?',
    signalHtml: 'Doc 3: "issue an official offer letter to Mr. Park <mark class="signal-hl">at his qualifying compensation band</mark>" + Doc 2: <mark class="signal-hl">6 years experience + active CPSM</mark> + Doc 1: <mark class="signal-hl">Band B ($96,000)</mark>!',
    options: [
      '$88,000',
      '$96,000',
      '$104,000',
      '$92,000',
    ],
    correctIndex: 1,
    explanationVi: 'Liên kết chuẩn 3 văn bản: Doc 3 yêu cầu gửi thư mời nhận việc cho David Park ở đúng bậc lương đạt chuẩn ("his qualifying compensation band"). Doc 2 cho biết anh có 6 năm kinh nghiệm (nhóm 5–7 năm) VÀ có chứng chỉ CPSM còn hiệu lực -> Tra Doc 1: Band B = $96,000!',
    optionReasonsVi: [
      'A. $88,000 (Band A): sai — Band A dành cho ứng viên KHÔNG có chứng chỉ CPSM.',
      'B. $96,000 (Band B): ĐÚNG — 6 năm kinh nghiệm (5–7 năm) + có CPSM còn hiệu lực = Band B ($96,000).',
      'C. $104,000 (Band C): bẫy trộn hồ sơ Sofia Mendez (9 năm + CPSM)! David mới có 6 năm kinh nghiệm (chưa đủ 8+ năm).',
      'D. $92,000: con số gây nhiễu không tồn tại trong bảng lương.',
    ],
    trapTag: '3-Way Cross-Doc Table Lookup',
    errorCategory: 'Inference',
    targetSeconds: 60,
  },
  {
    id: 'R-P7-33',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Triple - Cross-Doc Elimination Reason',
    difficulty: 2,
    groupId: 'P7-T2',
    passageTitle: 'Triple Passage: Bayside Renewable Energy Procurement Hiring',
    passageTexts: [
      {
        label: 'Doc 1: Job Posting',
        content: `BAYSIDE RENEWABLE ENERGY — CAREER OPPORTUNITY
Position: Senior Procurement Analyst
Location: Tacoma, WA (Hybrid: 3 days in office, 2 days remote)
Application Deadline: May 18

REQUIRED QUALIFICATIONS:
• Bachelor’s degree in Supply Chain, Finance, or Business Administration
• At least 5 years of procurement or vendor-management experience
• Hands-on proficiency in SAP or equivalent enterprise ERP platforms

PREFERRED (NOT REQUIRED):
• Bilingual fluency in Spanish and English
• Active Certified Professional in Supply Management (CPSM) credential

ANNUAL COMPENSATION BANDS:
• Band A ($88,000): 5–7 years experience, without CPSM credential
• Band B ($96,000): 5–7 years experience, WITH active CPSM credential
• Band C ($104,000): 8+ years experience, WITH active CPSM credential

To apply, e-mail your cover letter and résumé to careers@baysiderenewable.com.`,
      },
      {
        label: 'Doc 2: Applicant Cover E-mail',
        content: `To: careers@baysiderenewable.com
From: David Park <david.park@mail.net>
Date: May 14
Subject: Application — Senior Procurement Analyst

Dear Hiring Committee,

Please find attached my résumé for the Senior Procurement Analyst opening in Tacoma. I hold a B.S. in Business Administration and bring six years of vendor-management experience at Orion Solar Corp., where I use SAP ERP daily to negotiate utility-scale inverter and solar-panel contracts.

In March 2024, I earned my CPSM certification, which remains active and in good standing. While I do not speak Spanish, I am fluent in English and Korean and have worked closely with component manufacturers across East Asia.

I would be available to begin in mid-June. If selected, I would also appreciate knowing whether Mondays can be designated as one of the two remote workdays. Thank you for your time and consideration.

Sincerely,
David Park`,
      },
      {
        label: 'Doc 3: Internal HR Evaluation Memo',
        content: `INTERNAL MEMORANDUM — CONFIDENTIAL
To: Victor Gomez, Director of Human Resources
From: Hannah Brooks, Procurement Hiring Lead
Date: May 27
Subject: Finalist Selection — Senior Procurement Analyst

Victor,

Following final-round interviews with our top three candidates, here is our hiring decision:

• Sofia Mendez (9 years experience, bilingual Spanish/English, active CPSM): Strongest overall profile, but she notified us on May 26 that she accepted a director position in Portland and withdrew her candidacy.
• Trevor Lin (7 years experience, active CPSM): Impressed the panel during contract-negotiation roleplay, but he has only tracked orders in spreadsheets and lacks direct SAP or enterprise ERP experience—failing one of our mandatory requirements.
• David Park: Fulfilled every mandatory requirement, delivered the top score on the supplier-cost modeling case study, and brings valuable East Asian supplier knowledge.

Please issue an official offer letter to Mr. Park at his qualifying compensation band with a target start date of June 15. You may also confirm in the offer package that Monday and Friday are approved remote days for our analytics team.

Best,
Hannah`,
      },
    ],
    prompt: 'Why was Trevor Lin NOT selected for the role?',
    signalHtml: 'Doc 3: "he has only tracked orders in spreadsheets and <mark class="signal-hl">lacks direct SAP or enterprise ERP experience</mark>—failing one of our mandatory requirements."',
    options: [
      'He did not have direct experience with enterprise ERP software.',
      'He withdrew his application to accept a position in Portland.',
      'He submitted his cover letter after the May 18 deadline.',
      'He performed poorly during the contract-negotiation exercise.',
    ],
    correctIndex: 0,
    explanationVi: 'Doc 3 nêu rõ Trevor Lin chỉ theo dõi đơn hàng bằng bảng tính (spreadsheets) và thiếu kinh nghiệm thực tế về SAP hoặc hệ thống ERP doanh nghiệp -> không đạt yêu cầu bắt buộc ở Doc 1.',
    optionReasonsVi: [
      'A. Không có kinh nghiệm trực tiếp với phần mềm ERP doanh nghiệp: ĐÚNG — khớp chính xác lý do loại ở Doc 3.',
      'B. Rút đơn để nhận việc ở Portland: bẫy nhầm ứng viên! Đó là Sofia Mendez.',
      'C. Nộp đơn sau hạn 18/5: không có thông tin nào nói vậy.',
      'D. Thể hiện kém trong bài đàm phán hợp đồng: ngược sự thật — anh gây ấn tượng tốt trong phần roleplay đàm phán ("Impressed the panel").',
    ],
    trapTag: 'Candidate Mix-up Trap',
    errorCategory: 'Attention',
    relatedVocabIds: ['V060'],
    targetSeconds: 48,
  },
  {
    id: 'R-P7-34',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Part 7 Triple - Cross-Doc Inference (Doc 2 + Doc 3)',
    difficulty: 3,
    groupId: 'P7-T2',
    passageTitle: 'Triple Passage: Bayside Renewable Energy Procurement Hiring',
    passageTexts: [
      {
        label: 'Doc 1: Job Posting',
        content: `BAYSIDE RENEWABLE ENERGY — CAREER OPPORTUNITY
Position: Senior Procurement Analyst
Location: Tacoma, WA (Hybrid: 3 days in office, 2 days remote)
Application Deadline: May 18

REQUIRED QUALIFICATIONS:
• Bachelor’s degree in Supply Chain, Finance, or Business Administration
• At least 5 years of procurement or vendor-management experience
• Hands-on proficiency in SAP or equivalent enterprise ERP platforms

PREFERRED (NOT REQUIRED):
• Bilingual fluency in Spanish and English
• Active Certified Professional in Supply Management (CPSM) credential

ANNUAL COMPENSATION BANDS:
• Band A ($88,000): 5–7 years experience, without CPSM credential
• Band B ($96,000): 5–7 years experience, WITH active CPSM credential
• Band C ($104,000): 8+ years experience, WITH active CPSM credential

To apply, e-mail your cover letter and résumé to careers@baysiderenewable.com.`,
      },
      {
        label: 'Doc 2: Applicant Cover E-mail',
        content: `To: careers@baysiderenewable.com
From: David Park <david.park@mail.net>
Date: May 14
Subject: Application — Senior Procurement Analyst

Dear Hiring Committee,

Please find attached my résumé for the Senior Procurement Analyst opening in Tacoma. I hold a B.S. in Business Administration and bring six years of vendor-management experience at Orion Solar Corp., where I use SAP ERP daily to negotiate utility-scale inverter and solar-panel contracts.

In March 2024, I earned my CPSM certification, which remains active and in good standing. While I do not speak Spanish, I am fluent in English and Korean and have worked closely with component manufacturers across East Asia.

I would be available to begin in mid-June. If selected, I would also appreciate knowing whether Mondays can be designated as one of the two remote workdays. Thank you for your time and consideration.

Sincerely,
David Park`,
      },
      {
        label: 'Doc 3: Internal HR Evaluation Memo',
        content: `INTERNAL MEMORANDUM — CONFIDENTIAL
To: Victor Gomez, Director of Human Resources
From: Hannah Brooks, Procurement Hiring Lead
Date: May 27
Subject: Finalist Selection — Senior Procurement Analyst

Victor,

Following final-round interviews with our top three candidates, here is our hiring decision:

• Sofia Mendez (9 years experience, bilingual Spanish/English, active CPSM): Strongest overall profile, but she notified us on May 26 that she accepted a director position in Portland and withdrew her candidacy.
• Trevor Lin (7 years experience, active CPSM): Impressed the panel during contract-negotiation roleplay, but he has only tracked orders in spreadsheets and lacks direct SAP or enterprise ERP experience—failing one of our mandatory requirements.
• David Park: Fulfilled every mandatory requirement, delivered the top score on the supplier-cost modeling case study, and brings valuable East Asian supplier knowledge.

Please issue an official offer letter to Mr. Park at his qualifying compensation band with a target start date of June 15. You may also confirm in the offer package that Monday and Friday are approved remote days for our analytics team.

Best,
Hannah`,
      },
    ],
    prompt: 'What can be concluded from Mr. Park’s e-mail and Ms. Brooks’s memorandum?',
    signalHtml: 'Doc 2: "knowing whether <mark class="signal-hl">Mondays can be designated as one of the two remote workdays</mark>" + Doc 3: "confirm... that <mark class="signal-hl">Monday and Friday are approved remote days</mark>".',
    options: [
      'Mr. Park will be required to work on-site in Tacoma five days a week.',
      'Mr. Park will need to delay his start date until early July.',
      'Mr. Park’s request regarding remote work on Mondays will be accommodated.',
      'Ms. Brooks plans to reopen the job posting because Ms. Mendez withdrew.',
    ],
    correctIndex: 2,
    explanationVi: 'Nối Doc 2 và Doc 3: Trong Doc 2, David hỏi liệu thứ Hai có thể là một trong hai ngày làm từ xa hay không ("whether Mondays can be designated as one of the two remote workdays"). Trong Doc 3, Hannah xác nhận thứ Hai và thứ Sáu là hai ngày làm từ xa được duyệt của nhóm -> yêu cầu của David sẽ được đáp ứng ("accommodated")!',
    optionReasonsVi: [
      'A. Phải làm tại văn phòng 5 ngày/tuần: sai — mô hình Hybrid 3 ngày văn phòng, 2 ngày remote (Thứ Hai & Thứ Sáu).',
      'B. Phải lùi ngày nhận việc sang đầu tháng 7: sai — ngày bắt đầu dự kiến là June 15, khớp "mid-June" của David.',
      'C. Yêu cầu làm từ xa vào thứ Hai của anh Park sẽ được đáp ứng: ĐÚNG — đối chiếu câu hỏi ở Doc 2 với xác nhận ở Doc 3.',
      'D. Mở lại tin tuyển dụng vì Sofia rút lui: sai — Hannah đã chọn gửi thư mời nhận việc cho David Park.',
    ],
    trapTag: 'Cross-Doc Request & Confirmation Synthesis',
    errorCategory: 'Inference',
    relatedVocabIds: ['V044'],
    targetSeconds: 55,
  },
];
