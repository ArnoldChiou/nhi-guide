/**
 * NHI Guide 預定義題庫
 *
 * 題型：
 *   - mc (multiple choice, 單選)
 *   - tf (true/false, 是非)
 *   - fill (填空)
 *
 * 每題包含：id, topicId, type, difficulty, question, options?, answer, explanation
 */

export const QUIZ_QUESTIONS = [
  // ═══════════════════════════════════════════════════════
  // 01 - 領域入門
  // ═══════════════════════════════════════════════════════
  {
    id: 'q01-01', topicId: '01', type: 'mc', difficulty: 'basic',
    question: 'IC 每日上傳的主要目的是什麼？',
    options: [
      { key: 'A', text: '保存電子病歷' },
      { key: 'B', text: '向健保署申報點數（請款）' },
      { key: 'C', text: '備份系統資料' },
      { key: 'D', text: '同步各診所資料' },
    ],
    answer: 'B',
    explanation: 'IC 每日上傳是向健保署申報該日看診資料以請款。EMR 上傳才是保存電子病歷。',
  },
  {
    id: 'q01-02', topicId: '01', type: 'tf', difficulty: 'basic',
    question: '安全簽章可以用程式碼產生，不需要實體讀卡機。',
    answer: false,
    explanation: '簽章是卡片晶片跟讀卡機之間的硬體互動產生的，無法也不可軟體偽造。',
  },
  {
    id: 'q01-03', topicId: '01', type: 'mc', difficulty: 'basic',
    question: '健保卡的四個操作，正確順序是？',
    options: [
      { key: 'A', text: '讀IC → 取卡 → 寫卡 → 退卡' },
      { key: 'B', text: '取卡 → 讀IC → 寫卡 → 退卡' },
      { key: 'C', text: '寫卡 → 取卡 → 讀IC → 退卡' },
      { key: 'D', text: '取卡 → 寫卡 → 讀IC → 退卡' },
    ],
    answer: 'B',
    explanation: '正確順序：取卡（取序號）→ 讀IC（讀資料）→ 寫卡（寫入處置）→ 退卡（歸還序號，僅在未看診時使用）。',
  },
  {
    id: 'q01-04', topicId: '01', type: 'mc', difficulty: 'intermediate',
    question: 'doctorId 和 nhiDoctorId 分別用在哪裡？',
    options: [
      { key: 'A', text: 'doctorId 用於 IC 上傳，nhiDoctorId 用於 EMR' },
      { key: 'B', text: 'doctorId 用於 EMR 上傳，nhiDoctorId 用於 IC 上傳' },
      { key: 'C', text: '兩者用途相同，可以互換' },
      { key: 'D', text: 'doctorId 存在 Customer，nhiDoctorId 存在 Record' },
    ],
    answer: 'B',
    explanation: 'doctorId 是實際看診的醫師，用於 EMR 上傳。nhiDoctorId 是健保申報掛名的醫師，用於 IC 上傳。',
  },
  {
    id: 'q01-05', topicId: '01', type: 'tf', difficulty: 'basic',
    question: 'IC 每日上傳是一筆一筆送的，某一筆失敗不影響其他筆。',
    answer: false,
    explanation: 'IC 上傳是整批送的（一個 XML 檔），成功全部成功，失敗全部失敗要整批重傳。EMR 才是一筆一筆送。',
  },
  {
    id: 'q01-06', topicId: '01', type: 'mc', difficulty: 'intermediate',
    question: 'EMR 修改重傳時的做法是？',
    options: [
      { key: 'A', text: '直接 POST 新版覆蓋舊的' },
      { key: 'B', text: '先 DELETE 刪掉舊的，再 POST 新的' },
      { key: 'C', text: '用 PUT 更新既有紀錄' },
      { key: 'D', text: '整批重新送，覆蓋當天所有紀錄' },
    ],
    answer: 'B',
    explanation: 'EMR 重傳是 DELETE-then-POST 模式。IC 才是整批覆蓋。',
  },
  {
    id: 'q01-07', topicId: '01', type: 'fill', difficulty: 'basic',
    question: '健保署規定的 XML 格式名稱叫做 _____ 格式。',
    answer: 'D21',
    explanation: '健保署規定的格式叫 D21 格式，所有日期必須用民國年。',
  },
  {
    id: 'q01-08', topicId: '01', type: 'mc', difficulty: 'basic',
    question: '系統為什麼採用「record 任何異動都觸發重傳」的保守策略？',
    options: [
      { key: 'A', text: '因為無法判斷哪些欄位被修改了' },
      { key: 'B', text: '因為漏傳比多傳的後果嚴重得多' },
      { key: 'C', text: '因為健保署要求每次都要重傳' },
      { key: 'D', text: '因為 VPN 頻寬無限制' },
    ],
    answer: 'B',
    explanation: '漏傳可能導致申報金額錯誤、被健保署追繳罰款（嚴重），多傳只是浪費一點流量、舊資料被覆蓋（無害）。',
  },

  // ═══════════════════════════════════════════════════════
  // 03 - IC 卡操作
  // ═══════════════════════════════════════════════════════
  {
    id: 'q03-01', topicId: '03', type: 'mc', difficulty: 'intermediate',
    question: 'seqelNumber（就醫序號）是在哪個操作取得的？',
    options: [
      { key: 'A', text: '讀IC' },
      { key: 'B', text: '取卡' },
      { key: 'C', text: '寫卡' },
      { key: 'D', text: '退卡' },
    ],
    answer: 'B',
    explanation: '就醫序號在「取卡」時取得，代表這張卡的第 N 次看診。',
  },
  {
    id: 'q03-02', topicId: '03', type: 'mc', difficulty: 'intermediate',
    question: '虛擬健保卡（VHC）使用哪個 port？',
    options: [
      { key: 'A', text: '5066' },
      { key: 'B', text: '4044' },
      { key: 'C', text: '3033' },
      { key: 'D', text: '9920' },
    ],
    answer: 'C',
    explanation: 'VHC（虛擬健保卡）使用 port 3033。5066 是認證/簽章元件，4044 是 IC 卡 v6 操作。',
  },
  {
    id: 'q03-03', topicId: '03', type: 'tf', difficulty: 'basic',
    question: '退卡操作是把健保卡從讀卡機中退出。',
    answer: false,
    explanation: '退卡不是物理退出卡片，而是把就醫序號歸還給健保署，代表「這次取的序號作廢，病人沒看診」。',
  },
  {
    id: 'q03-04', topicId: '03', type: 'fill', difficulty: 'intermediate',
    question: '正常卡號是 _____ 位純數字。',
    answer: '12',
    explanation: '正常健保卡號是 12 位純數字。非 12 位數字的（如 D010、G000）是異常代碼。',
  },

  // ═══════════════════════════════════════════════════════
  // 04 - 病歷結構
  // ═══════════════════════════════════════════════════════
  {
    id: 'q04-01', topicId: '04', type: 'mc', difficulty: 'basic',
    question: 'SOAP 架構中的 A 代表什麼？',
    options: [
      { key: 'A', text: 'Action（行動）' },
      { key: 'B', text: 'Assessment（評估/診斷）' },
      { key: 'C', text: 'Analysis（分析）' },
      { key: 'D', text: 'Appointment（預約）' },
    ],
    answer: 'B',
    explanation: 'SOAP = Subjective（主訴）+ Objective（檢查發現）+ Assessment（診斷 ICD-10）+ Plan（處置/處方/囑言）。',
  },
  {
    id: 'q04-02', topicId: '04', type: 'mc', difficulty: 'intermediate',
    question: 'FDI 牙位系統中，36 代表哪顆牙？',
    options: [
      { key: 'A', text: '右上第六顆' },
      { key: 'B', text: '左下第六顆（左下第一大臼齒）' },
      { key: 'C', text: '右下第三顆' },
      { key: 'D', text: '左上第六顆' },
    ],
    answer: 'B',
    explanation: 'FDI 系統：第一位=象限（1=右上、2=左上、3=左下、4=右下），第二位=牙位。36 = 左下第六顆。',
  },
  {
    id: 'q04-03', topicId: '04', type: 'fill', difficulty: 'intermediate',
    question: '齲齒（蛀牙）的 ICD-10 診斷碼是 _____。',
    answer: 'K02',
    explanation: 'K02 是齲齒（蛀牙）的 ICD-10 碼。K04 是牙髓/根管疾病，K05 是牙齦/牙周疾病。',
  },
  {
    id: 'q04-04', topicId: '04', type: 'tf', difficulty: 'basic',
    question: 'record.fee 中的欄位存的是新台幣金額。',
    answer: false,
    explanation: 'fee 欄位存的是「點數」不是金額。實際金額 = 點數 × 點值，而點值每季結算後才知道（通常 ≈ 0.9）。',
  },
  {
    id: 'q04-05', topicId: '04', type: 'mc', difficulty: 'intermediate',
    question: '二面複合樹脂充填的健保代碼是？',
    options: [
      { key: 'A', text: '89001C' },
      { key: 'B', text: '89002C' },
      { key: 'C', text: '89003C' },
      { key: 'D', text: '89005C' },
    ],
    answer: 'B',
    explanation: '89001C=一面、89002C=二面、89003C=三面以上。',
  },

  // ═══════════════════════════════════════════════════════
  // 05 - 健保 vs 自費
  // ═══════════════════════════════════════════════════════
  {
    id: 'q05-01', topicId: '05', type: 'tf', difficulty: 'basic',
    question: '植牙是健保給付的項目。',
    answer: false,
    explanation: '植牙是自費項目。健保給付的是：洗牙、補牙、拔牙、根管治療、X光等「治療性」項目。',
  },
  {
    id: 'q05-02', topicId: '05', type: 'tf', difficulty: 'intermediate',
    question: '自費項目不需要寫入 IC 卡，也不需要 IC 上傳。',
    answer: true,
    explanation: '自費項目不經過健保申報流程，不需要 IC 寫卡和 IC 上傳。但同一次看診如果混合健保+自費，健保部分仍需正常流程。',
  },
  {
    id: 'q05-03', topicId: '05', type: 'mc', difficulty: 'basic',
    question: '下列哪一項是健保給付的？',
    options: [
      { key: 'A', text: '全瓷冠' },
      { key: 'B', text: '牙齒美白' },
      { key: 'C', text: '根管治療' },
      { key: 'D', text: '矯正' },
    ],
    answer: 'C',
    explanation: '根管治療（90001C-90003C）是健保給付項目。全瓷冠、美白、矯正都是自費。',
  },

  // ═══════════════════════════════════════════════════════
  // 06 - 申報合規
  // ═══════════════════════════════════════════════════════
  {
    id: 'q06-01', topicId: '06', type: 'mc', difficulty: 'intermediate',
    question: '健保核刪最常見的原因是？',
    options: [
      { key: 'A', text: '上傳時間太晚' },
      { key: 'B', text: '病歷紀錄不完整（無主訴、無檢查發現）' },
      { key: 'C', text: '使用錯誤的讀卡機' },
      { key: 'D', text: '病人資料錯誤' },
    ],
    answer: 'B',
    explanation: '病歷紀錄不完整（無主訴 chiefComplaint、無檢查發現 checkFinding、無臨床佐證）是最常見的核刪原因。',
  },
  {
    id: 'q06-02', topicId: '06', type: 'tf', difficulty: 'intermediate',
    question: '健保核刪後，診所只能接受結果，無法申復。',
    answer: false,
    explanation: '核刪後可在 60 天內提出申復（附上臨床證據），被駁回還可以上爭審委員會，最終可提行政訴訟。',
  },

  // ═══════════════════════════════════════════════════════
  // 07 - 病人身份與部分負擔
  // ═══════════════════════════════════════════════════════
  {
    id: 'q07-01', topicId: '07', type: 'mc', difficulty: 'basic',
    question: '診所的部分負擔（一般身份）是多少？',
    options: [
      { key: 'A', text: 'NT$0' },
      { key: 'B', text: 'NT$50' },
      { key: 'C', text: 'NT$80' },
      { key: 'D', text: 'NT$150' },
    ],
    answer: 'B',
    explanation: '診所級的部分負擔固定 NT$50（一般身份）。區域醫院是 NT$140，醫學中心是 NT$210。',
  },
  {
    id: 'q07-02', topicId: '07', type: 'mc', difficulty: 'intermediate',
    question: '下列哪個 nhiStatus 身份碼是免部分負擔的？',
    options: [
      { key: 'A', text: '001 一般' },
      { key: 'B', text: '002 眷屬' },
      { key: 'C', text: '003 榮民' },
      { key: 'D', text: '00A 中低收' },
    ],
    answer: 'C',
    explanation: '003 榮民是免部分負擔。001 一般和 002 眷屬要付 NT$50。00A 中低收不是免部分負擔（常見誤解），只有 006 低收入戶才免。',
  },
  {
    id: 'q07-03', topicId: '07', type: 'tf', difficulty: 'intermediate',
    question: '中低收入戶（00A）免部分負擔。',
    answer: false,
    explanation: '常見誤解！中低收入戶（00A）要付正常部分負擔。只有低收入戶（006）才免。',
  },
  {
    id: 'q07-04', topicId: '07', type: 'mc', difficulty: 'advanced',
    question: '重大傷病卡持有者來看蛀牙，部分負擔怎麼算？',
    options: [
      { key: 'A', text: '免部分負擔' },
      { key: 'B', text: '正常收 NT$50' },
      { key: 'C', text: '收一半 NT$25' },
      { key: 'D', text: '視卡上傷病範圍而定' },
    ],
    answer: 'D',
    explanation: '重大傷病卡只有在「卡上傷病範圍內」的治療才免部分負擔。口腔癌患者看蛀牙不在癌症範圍內，需正常收費。',
  },

  // ═══════════════════════════════════════════════════════
  // 08 - 特殊方案
  // ═══════════════════════════════════════════════════════
  {
    id: 'q08-01', topicId: '08', type: 'fill', difficulty: 'basic',
    question: '兒童塗氟的年齡限制是未滿 _____ 歲。',
    answer: '6',
    explanation: '兒童塗氟適用未滿 6 歲，每 6 個月一次，免部分負擔（barrier = "004"）。',
  },
  {
    id: 'q08-02', topicId: '08', type: 'mc', difficulty: 'intermediate',
    question: '牙周統合照護計畫有幾個階段？',
    options: [
      { key: 'A', text: '2 個' },
      { key: 'B', text: '3 個' },
      { key: 'C', text: '4 個' },
      { key: 'D', text: '5 個' },
    ],
    answer: 'C',
    explanation: '4 個階段：Phase I 基本治療 → Phase II 再評估（4-6 週後）→ Phase III 手術治療（視需要）→ Phase IV 支持性治療（每 3 個月）。',
  },

  // ═══════════════════════════════════════════════════════
  // 09 - 每日上傳
  // ═══════════════════════════════════════════════════════
  {
    id: 'q09-01', topicId: '09', type: 'mc', difficulty: 'basic',
    question: 'IC 上傳的整批語意是？',
    options: [
      { key: 'A', text: '每筆獨立，部分成功部分失敗' },
      { key: 'B', text: '全部成功或全部失敗，需整批重傳' },
      { key: 'C', text: '成功的不能修改，失敗的可以重傳' },
      { key: 'D', text: '先傳成功的，失敗的排隊等待' },
    ],
    answer: 'B',
    explanation: 'IC 上傳是 ALL-or-NOTHING，打包成一個 XML 整批送出。失敗要整批重傳。',
  },
  {
    id: 'q09-02', topicId: '09', type: 'mc', difficulty: 'intermediate',
    question: '修改已上傳的紀錄後，系統應該怎麼做？',
    options: [
      { key: 'A', text: '不做任何事，等月結時一起處理' },
      { key: 'B', text: '自動重置 isUploaded = false，下次上傳時重傳' },
      { key: 'C', text: '立即重傳該筆紀錄' },
      { key: 'D', text: '提醒使用者手動重傳' },
    ],
    answer: 'B',
    explanation: 'Domain 層修改 record 時自動重置 isUploaded = false（IC 和 EMR 都重置），下次執行上傳時會自動帶出這筆。',
  },

  // ═══════════════════════════════════════════════════════
  // 10 - 月結與點值
  // ═══════════════════════════════════════════════════════
  {
    id: 'q10-01', topicId: '10', type: 'mc', difficulty: 'intermediate',
    question: '看診到實際拿到健保給付，大約需要多久？',
    options: [
      { key: 'A', text: '1 個月' },
      { key: 'B', text: '2 個月' },
      { key: 'C', text: '3 個月' },
      { key: 'D', text: '6 個月' },
    ],
    answer: 'C',
    explanation: '看診（當月）→ 月結申報（次月 1-5 日）→ 審核（1-2 個月）→ 撥款。通常約 3 個月。',
  },
  {
    id: 'q10-02', topicId: '10', type: 'tf', difficulty: 'intermediate',
    question: '1 個健保點數等於 1 元新台幣。',
    answer: false,
    explanation: '點值會浮動，通常約 0.85-1.0 元/點（歷史平均約 0.9）。每季結算後才知道確切點值。',
  },
  {
    id: 'q10-03', topicId: '10', type: 'fill', difficulty: 'basic',
    question: '月結申報須在次月 _____ 號前完成。',
    answer: '5',
    explanation: '月結申報必須在次月 5 號前完成。例如 7 月的看診，要在 8 月 1-5 日提交月結申報。',
  },

  // ═══════════════════════════════════════════════════════
  // 11 - 多次療程規則
  // ═══════════════════════════════════════════════════════
  {
    id: 'q11-01', topicId: '11', type: 'tf', difficulty: 'intermediate',
    question: '補牙（89001C-89005C）可以另外申報局部麻醉（96001C）。',
    answer: false,
    explanation: '補牙已含麻醉費用，不能另報 96001C。加報會被核刪。但拔牙和根管可以另報 96001C。',
  },
  {
    id: 'q11-02', topicId: '11', type: 'fill', difficulty: 'basic',
    question: '一般人全口洗牙（91004C）的頻率限制是每 _____ 天一次。',
    answer: '180',
    explanation: '一般人 180 天 1 次。孕婦、糖尿病、洗腎、口腔癌、使用雙磷酸鹽藥物者每 90 天 1 次。',
  },
  {
    id: 'q11-03', topicId: '11', type: 'mc', difficulty: 'intermediate',
    question: '同顆牙同一天做了 O 面和 MO 面的補牙，應如何申報？',
    options: [
      { key: 'A', text: '報 89001C + 89002C' },
      { key: 'B', text: '報 89001C × 2' },
      { key: 'C', text: '只報 89002C（最大面數）' },
      { key: 'D', text: '報 89003C' },
    ],
    answer: 'C',
    explanation: '同顆牙同日只能報面數最大的那個代碼。O 面（一面）+ MO 面（二面）→ 合計二面 → 報 89002C。',
  },
  {
    id: 'q11-04', topicId: '11', type: 'mc', difficulty: 'advanced',
    question: '根管治療整個療程中，中間回診（非初次也非最終充填）應使用什麼代碼？',
    options: [
      { key: 'A', text: '再報一次 90001C' },
      { key: 'B', text: '00201C（複診）或 90015C（急症）' },
      { key: 'C', text: '不需要申報' },
      { key: 'D', text: '89001C（補牙）' },
    ],
    answer: 'B',
    explanation: '根管療程只能報 1 次開始（90001C/02C/03C）+ 1 次充填。中間回診用 00201C（複診）或 90015C（急症處理）。',
  },
  {
    id: 'q11-05', topicId: '11', type: 'mc', difficulty: 'intermediate',
    question: '阻生齒拔除使用哪個代碼？',
    options: [
      { key: 'A', text: '92013C' },
      { key: 'B', text: '92014C' },
      { key: 'C', text: '92015C' },
      { key: 'D', text: '92016C' },
    ],
    answer: 'D',
    explanation: '92013C=簡單拔牙、92014C=複雜拔牙、92015C=齒切除、92016C=阻生齒拔除。',
  },

  // ═══════════════════════════════════════════════════════
  // 12 - 加成與特殊情境
  // ═══════════════════════════════════════════════════════
  {
    id: 'q12-01', topicId: '12', type: 'mc', difficulty: 'intermediate',
    question: '夜間看診的診察費加成比例是？',
    options: [
      { key: 'A', text: '+20%' },
      { key: 'B', text: '+30%' },
      { key: 'C', text: '+40%' },
      { key: 'D', text: '+50%' },
    ],
    answer: 'B',
    explanation: '夜間 +30%（00207C），假日 +40%（00208C）。加成只適用於診察費。',
  },
  {
    id: 'q12-02', topicId: '12', type: 'fill', difficulty: 'intermediate',
    question: '5 歲以下兒童的診察費加成是 +_____% 。',
    answer: '30',
    explanation: '5 歲以下兒童的診察費加成 +30%。此加成只影響診察費，不影響其他處置碼費用。',
  },

  // ═══════════════════════════════════════════════════════
  // 13 - 調劑與藥品
  // ═══════════════════════════════════════════════════════
  {
    id: 'q13-01', topicId: '13', type: 'mc', difficulty: 'basic',
    question: '牙科最常用的調劑方式（rxWay）是？',
    options: [
      { key: 'A', text: '0 — 自行調劑' },
      { key: 'B', text: '1 — 交付調劑' },
      { key: 'C', text: '2 — 未開處方' },
      { key: 'D', text: '7 — 院內開藥' },
    ],
    answer: 'A',
    explanation: '牙科最常用 0（自行調劑：診所直接給藥）和 2（未開處方：洗牙/檢查不開藥）。',
  },
  {
    id: 'q13-02', topicId: '13', type: 'mc', difficulty: 'intermediate',
    question: '孕婦用藥中，下列哪個是 Category B（建議使用）？',
    options: [
      { key: 'A', text: 'Ibuprofen（第三孕期）' },
      { key: 'B', text: 'Tetracycline' },
      { key: 'C', text: 'Acetaminophen' },
      { key: 'D', text: 'Methotrexate' },
    ],
    answer: 'C',
    explanation: 'Acetaminophen（普拿疼）是 Category B，孕婦首選止痛藥。Ibuprofen 第三孕期是 D，Tetracycline 是 D（影響胎兒牙齒），Methotrexate 是 X（絕對禁忌）。',
  },
  {
    id: 'q13-03', topicId: '13', type: 'tf', difficulty: 'intermediate',
    question: 'Metronidazole（甲硝唑）服藥期間可以喝酒。',
    answer: false,
    explanation: 'Metronidazole + 酒精會產生 disulfiram reaction（雙硫侖反應），引起嚴重噁心、潮紅。必須告知病人服藥期間禁酒。',
  },
  {
    id: 'q13-04', topicId: '13', type: 'fill', difficulty: 'basic',
    question: '藥品數量公式：sumVolume = dosage × frequency.volume × _____',
    answer: 'day',
    explanation: 'sumVolume = dosage（每次劑量）× frequency.volume（每日次數）× day（天數）。例如：1 顆 × 3 次/天 × 3 天 = 9 顆。',
  },

  // ═══════════════════════════════════════════════════════
  // 02 - 設計考量
  // ═══════════════════════════════════════════════════════
  {
    id: 'q02-01', topicId: '02', type: 'mc', difficulty: 'intermediate',
    question: '對於 IC 上傳部分失敗的處理，系統採用什麼策略？',
    options: [
      { key: 'A', text: '積極策略：只重傳失敗的部分' },
      { key: 'B', text: '保守策略：整批重傳' },
      { key: 'C', text: '不處理，等月結時統一處理' },
      { key: 'D', text: '通知健保署手動處理' },
    ],
    answer: 'B',
    explanation: '採保守策略（整批重傳），因為多傳無害、漏傳有嚴重後果。',
  },

  // ═══════════════════════════════════════════════════════
  // 實作篇 — 狀態機
  // ═══════════════════════════════════════════════════════
  {
    id: 'qsm-01', topicId: 'state-machine', type: 'mc', difficulty: 'intermediate',
    question: 'process = 5 時，deriveRegistState 的 group 是什麼？',
    options: [
      { key: 'A', text: 'done' },
      { key: 'B', text: 'inProgress' },
      { key: 'C', text: 'waiting' },
      { key: 'D', text: 'amended' },
    ],
    answer: 'B',
    explanation: 'process=5（已改病歷）時 recordState=amended，需要重寫卡才算完成，所以 group 是 inProgress 而非 done。',
  },
  {
    id: 'qsm-02', topicId: 'state-machine', type: 'mc', difficulty: 'intermediate',
    question: 'cardNo 為 "D010" 時，cardState 是什麼？',
    options: [
      { key: 'A', text: 'none' },
      { key: 'B', text: 'gotCard' },
      { key: 'C', text: 'exception' },
      { key: 'D', text: 'debt' },
    ],
    answer: 'C',
    explanation: '"D010" 不是 12 位純數字也不是 "欠卡"，所以判定為異常代碼，cardState = exception。',
  },
  {
    id: 'qsm-03', topicId: 'state-machine', type: 'mc', difficulty: 'advanced',
    question: 'process=7, cardNo="", hasRecord=true 時，deriveRegistState 的結果中 group 是？',
    options: [
      { key: 'A', text: 'waiting' },
      { key: 'B', text: 'inProgress' },
      { key: 'C', text: 'done' },
      { key: 'D', text: 'ejected' },
    ],
    answer: 'C',
    explanation: 'hasRecord=true → recordState=recorded（process 不是 5）→ 有病歷就完成 → group=done。cardState=ejected（process=7 且 cardNo 為空），但分組由 recordState 決定。',
  },
]
