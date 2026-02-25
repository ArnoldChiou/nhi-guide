/* ── NHI Guide — Search Index ────────────────────── */
/* Pre-built inverted index for client-side full-text search */

export const SEARCH_INDEX = [
  {
    id: '01', title: '領域入門', file: 'topics/01-domain-intro.html',
    keywords: '健保上傳 IC 每日上傳 EMR 上傳 安全簽章 讀卡機 健保卡 取卡 讀IC 寫卡 退卡 D21 XML VPN HTTPS JSON doctorId nhiDoctorId 欠卡 重傳 修改重傳 HPC SAM HC 健保署 電子病歷 申報 請款 部分負擔 序號',
  },
  {
    id: '02', title: '設計考量', file: 'topics/02-design-concerns.html',
    keywords: '設計考量 離線優先 重試機制 冪等性 idempotent 資料一致性 IC卡離線 序號 錯誤處理 狀態機 process 併發 race condition 資料驗證 防呆 用戶體驗 UX 日誌 audit log 時間同步 NTP',
  },
  {
    id: '03', title: 'IC 卡操作', file: 'topics/03-ic-card-operations.html',
    keywords: 'IC卡 健保卡 取卡 takeCard 讀IC readIc 寫卡 writeCard 退卡 ejectCard 序號 cardSeq 讀卡機 SDK 虛擬卡 VHC QR code 5066 4044 3033 SAM HPC HC 安全模組 離線 欠卡 noCard 異常卡 rollback SSID 就醫識別碼 累計就醫序號',
  },
  {
    id: '04', title: '病歷結構', file: 'topics/04-medical-record.html',
    keywords: '病歷結構 SOAP 主訴 subjective 客觀 objective 評估 assessment 計畫 plan ICD-10 診斷碼 處置碼 NHI code 藥品 drug 點數 fee FDI 牙位 tooth 費用 order 病名 diagnosis 交付機構 phar 調劑 自費 copayment',
  },
  {
    id: '05', title: '健保 vs 自費', file: 'topics/05-nhi-vs-self-pay.html',
    keywords: '健保 自費 給付範圍 混合收費 自費同意書 事前審查 美白 矯正 植牙 全瓷冠 牙齒美容 健保給付 自費項目 差額負擔 核退 收費標準',
  },
  {
    id: '06', title: '申報合規', file: 'topics/06-billing-compliance.html',
    keywords: '申報合規 核刪 核減 申復 爭審 自費同意書 收據 報稅 虛報 溢報 掛號費 醫療費用 合規 稽核 違規 停約 詐領 申報規範 月結 年度 點值',
  },
  {
    id: '07', title: '病人身份與部分負擔', file: 'topics/07-patient-identity.html',
    keywords: '病人身份 部分負擔 nhiStatus 身份碼 barrier 障礙碼 重大傷病 catastrophic 低收入戶 榮民 兒童 山地離島 福保 copayment 掛號費 藥費 藥品部分負擔 免部分負擔',
  },
  {
    id: '08', title: '特殊方案', file: 'topics/08-specialized-care.html',
    keywords: '特殊方案 牙周統合照護 periodontal 兒童塗氟 fluoride 溝隙封閉 sealant 口腔癌篩檢 oral cancer screening 預防保健 特殊醫療 計畫 方案代碼',
  },
  {
    id: '09', title: '每日上傳', file: 'topics/09-daily-upload.html',
    keywords: '每日上傳 IC上傳 EMR上傳 D21 XML VPN 重試 修改重傳 批次 daily upload 上傳檔 格式 欄位 錯誤碼 上傳失敗 重新上傳 時間 排程 自動上傳',
  },
  {
    id: '10', title: '月結與點值', file: 'topics/10-claim-cycle.html',
    keywords: '月結 點值 申報 總額預算 global budget 費用 12欄位 monthly claim 結算 請款 健保點數 點值浮動 核定 核付 費用明細 申報週期 結帳',
  },
  {
    id: '11', title: '多次療程規則', file: 'topics/11-multi-visit.html',
    keywords: '多次療程 根管治療 補牙 拔牙 洗牙 處置碼 代碼規則 互斥 頻率限制 90天 180天 同一牙位 90001C 90002C 90003C 91003C 91004C 92013C 92014C 92071C 排牙 再治療',
  },
  {
    id: '12', title: '加成與特殊情境', file: 'topics/12-surcharge-special.html',
    keywords: '加成 時段加成 兒童加成 山地離島 轉診 PCS碼 夜間 假日 急診 特殊身份 加成比例 00257C 偏遠地區',
  },
  {
    id: '13', title: '調劑與藥品', file: 'topics/13-dispensing-pharmacy.html',
    keywords: '調劑 藥品 rxWay 調劑方式 院內調劑 交付調劑 管制藥 交互作用 孕婦用藥 藥價基準 用量 用法 天數 常用藥品 藥品代碼 ATC 健保藥價',
  },
  {
    id: 'state-machine', title: 'Process 狀態機', file: 'impl/state-machine.html',
    keywords: '狀態機 state machine process deriveRegistState 模擬器 phase cardState recordState writeState group 報到 叫號 取卡 寫卡 退卡 欠卡 掛號狀態 三軌道',
  },
  {
    id: 'error-codes', title: '錯誤碼查詢表', file: 'impl/error-codes.html',
    keywords: '錯誤碼 error code IC VHC 5066 查詢 搜尋 4044 3033 錯誤訊息 A0001 B0001 C0001 lookupError createNhiError',
  },
  {
    id: 'button-rules', title: '按鈕真值表', file: 'impl/button-rules.html',
    keywords: '按鈕 真值表 truth table cardState BTN_RULES btnDisabled 取卡 讀IC 寫卡 退卡 欠卡 gotCard none exception debt ejected visitRules',
  },
];
