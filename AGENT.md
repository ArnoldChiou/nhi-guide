# NHI 健保知識指南 — AI Agent 導航

> 本資料夾是一份互動式健保學習指南（靜態 HTML），同時也可以搭配 Claude App / Codex 開啟來進行 AI 輔助學習。

## 資料夾結構

```
nhi-guide/
├── index.html                    # 首頁：主題卡片總覽 + 學習進度
├── quiz.html                     # 測驗中心
├── topics/                       # 13 篇主題頁
│   ├── 01-domain-intro.html      # 領域入門
│   ├── 02-design-concerns.html   # 設計考量
│   ├── 03-ic-card-operations.html# IC 卡操作
│   ├── 04-medical-record.html    # 病歷結構
│   ├── 05-nhi-vs-self-pay.html   # 健保 vs 自費
│   ├── 06-billing-compliance.html# 申報合規
│   ├── 07-patient-identity.html  # 病人身份與部分負擔
│   ├── 08-specialized-care.html  # 特殊方案
│   ├── 09-daily-upload.html      # 每日上傳
│   ├── 10-claim-cycle.html       # 月結與點值
│   ├── 11-multi-visit.html       # 多次療程規則
│   ├── 12-surcharge-special.html # 加成與特殊情境
│   └── 13-dispensing-pharmacy.html# 調劑與藥品
├── impl/                         # 實作篇（互動工具）
│   ├── state-machine.html        # Process 狀態機模擬器
│   ├── error-codes.html          # 錯誤碼查詢表
│   └── button-rules.html         # 按鈕真值表
├── css/                          # 樣式
├── js/                           # JavaScript 模組
│   ├── app.js                    # 共用模組（sidebar、進度、TOC）
│   ├── quiz.js                   # 測驗引擎
│   ├── quiz-data.js              # 預定義題庫（~50 題）
│   └── search-index.js           # 搜尋索引
└── CLAUDE.md                     # 本檔案
```

## 知識文件摘要索引

### 基礎篇（建議先讀）

| # | 主題 | 核心知識 |
|---|------|---------|
| 01 | 領域入門 | 健保上傳的 why/what/how、IC vs EMR、取卡→讀IC→寫卡→退卡流程、doctorId vs nhiDoctorId |
| 02 | 設計考量 | 離線優先設計、冪等性、狀態機、併發處理、資料驗證、audit log |
| 05 | 健保 vs 自費 | 健保給付範圍、自費項目、混合收費、自費同意書 |

### 臨床篇

| # | 主題 | 核心知識 |
|---|------|---------|
| 04 | 病歷結構 | SOAP 架構、ICD-10、處置碼、藥品結構、費用 12 欄位、FDI 牙位 |
| 07 | 病人身份 | nhiStatus 身份碼、barrier 障礙碼、重大傷病、部分負擔計算（診所固定 $50） |
| 11 | 多次療程 | 根管/補牙/拔牙/洗牙代碼、互斥表、180天/90天頻率限制 |
| 12 | 加成與特殊情境 | 時段加成（夜間+30%/假日+40%）、兒童+30%、山地離島、轉診、PCS 碼 |
| 13 | 調劑與藥品 | rxWay（0=自行/1=交付/2=未開）、藥品結構、管制藥、交互作用 |

### 營運篇

| # | 主題 | 核心知識 |
|---|------|---------|
| 03 | IC 卡操作 | SDK 函式（4044/5066/3033）、序號機制、虛擬卡 VHC、離線欠卡 |
| 08 | 特殊方案 | 牙周統合照護、兒童塗氟、溝隙封閉、口腔癌篩檢 |
| 09 | 每日上傳 | IC 上傳（XML/D21/VPN）、EMR 上傳（JSON/HTTPS）、修改重傳 |
| 10 | 月結與點值 | 月結申報流程、總額預算、點值浮動（≈0.9）、費用 12 欄位 |
| 06 | 申報合規 | 核刪原因、申復流程、自費同意書、收據報稅 |

### 實作篇

| 工具 | 說明 |
|------|------|
| Process 狀態機 | process 1-8 的三軌道解壓：phase/cardState/recordState/writeState/group |
| 錯誤碼查詢表 | IC(4044)/VHC(3033)/5066 三類 700+ 錯誤碼 |
| 按鈕真值表 | cardState 決定 5 個 NHI 按鈕的啟停規則 |

---

## 可用的 Skill 指令

以下指令可在 Claude App / Codex 中使用：

### `/learn` — 引導學習

根據使用者目前的學習進度，推薦下一篇要讀的文章。

**引導原則：**
1. 先確認使用者是否已有健保系統開發經驗
2. 新手一律從基礎篇（01→02→05）開始
3. 讀完基礎篇後，依角色推薦：
   - 前端工程師 → 臨床篇（04→07）→ 實作篇
   - 後端工程師 → 營運篇（03→09→10）→ 臨床篇
   - 全端 → 按編號順序
4. 每推薦一篇，簡述 1-2 句為什麼要讀這篇

### `/quiz [主題]` — 動態出題

根據指定主題或全範圍，即時產生測驗題目。

**出題格式：**
```
【題目 1/5】[難度]
Q: 問題描述

A) 選項 A
B) 選項 B
C) 選項 C
D) 選項 D

> 請選擇你的答案（A/B/C/D）
```

**回答後反饋：**
```
✓ 正確！/ ✗ 答錯了

[解說]
正確答案是 X。因為...

→ 下一題 (2/5)
```

**出題原則：**
- 每次 5 題，涵蓋基礎/進階/挑戰
- 優先出情境題（「今天來了一個榮民，要洗牙，部分負擔多少？」）
- 如果使用者指定主題，只出該主題的題目
- 答錯的知識點，在後續題目中再次測試

### `/explain [概念]` — 解釋概念

深入解釋某個健保概念或系統欄位，結合 clinic 程式碼說明。

**回答結構：**
1. 一句話白話解釋
2. 業務背景（為什麼需要這個）
3. 在系統中的位置（哪個 Model / 欄位）
4. 程式碼範例（從 clinic/ 取實際程式碼）
5. 常見陷阱

**可解釋的概念範例：**
- `process 狀態機`、`部分負擔`、`點值`、`序號機制`
- `nhiStatus`、`barrier`、`rxWay`、`icReadCard`
- `deriveRegistState`、`BTN_RULES`、`writeCard`

### `/scenario [情境]` — 情境演練

給定一個臨床情境，引導使用者判斷正確的處理方式。

**情境範例：**
1. 「一個 4 歲小孩來做溝隙封閉，該用什麼身份碼？部分負擔多少？」
2. 「病人上次洗牙是 150 天前，今天可以再洗嗎？」
3. 「補了一顆牙 89002C，可以另外報麻醉 96001C 嗎？」
4. 「晚上 8 點來了一個急診拔牙，費用怎麼算？」
5. 「病人沒帶卡，要怎麼處理？之後補卡流程是什麼？」

**回答結構：**
1. 先讓使用者思考並回答
2. 公布正確答案 + 詳細解說
3. 引用相關文件章節
4. 提供類似情境的變化題

---

## 與 clinic 程式碼的對應

| 知識主題 | clinic 程式碼位置 |
|---------|------------------|
| IC 卡操作 | `src/app/service/nhi/index.js` (takeCard/readIc/writeCard) |
| IC 卡 SDK | `src/app/service/nhi/providers/nhiV6.js` (4044 API) |
| 安全簽章 | `src/app/service/nhi/providers/nhi5066.js` (5066 API) |
| 虛擬健保卡 | `src/app/service/nhi/providers/nhi3033.js` (3033 API) |
| 掛號狀態 | `src/app/page/dashboard/registState.js` (deriveRegistState) |
| 按鈕規則 | `src/app/page/dashboard/visitRules.js` (BTN_RULES) |
| 就醫彈窗 | `src/app/page/dashboard/visitDialog.js` |
| 錯誤碼 | `src/app/service/nhi/nhiErrors.js` |
| 上傳 API | `src/app/service/service9920/upload.js` |
| 掛號 API | `src/app/service/service9920/regist.js` |

---

## 知識庫原始文件

完整的 markdown 知識文件位於：
```
DHIS/nhi-knowhow/01-domain-intro.md ~ 13-dispensing-and-pharmacy.md
```

Agent 濃縮版（快速欄位對照）：
```
DHIS/nhi-knowhow/CLAUDE.md
```

---

## 常見問答速查

**Q: 點數和金額有什麼差別？**
A: fee 欄位存的是「點數」不是金額。實際金額 = 點數 × 點值（≈0.9），點值每季浮動。

**Q: doctorId 和 nhiDoctorId 差在哪？**
A: doctorId = 實際看診醫師（EMR 用），nhiDoctorId = 健保掛名醫師（IC 上傳用）。

**Q: 診所的部分負擔怎麼算？**
A: 一般身份固定 $50。榮民/低收/重大傷病/3歲以下 = $0。注意：中低收入戶不免。

**Q: 洗牙的頻率限制？**
A: 一般人 180 天 1 次，特殊身份（孕婦/糖尿病/洗腎/口腔癌）90 天 1 次。全國性限制，跨院也算。

**Q: 欠卡怎麼處理？**
A: process>2 時可按欠卡（process→8）。補卡時取卡+讀IC補簽章，重置 icDaily.isUploaded=false 讓下次上傳帶上。

**Q: 補牙可以另報麻醉嗎？**
A: 不行！89001C-89005C 已含麻醉，加報 96001C 會被核刪。拔牙（92013C+）可以另報麻醉。
