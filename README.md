# NHI 健保知識指南

專為新進工程師設計的台灣健保系統互動學習指南。從領域入門到實作細節，一步步掌握牙科 HIS 的健保申報知識。

## 啟動方式

### 本地預覽

```bash
# 方式 1：用 npx serve
cd ./nhi-guide
npx serve ./

# 方式 2：用 Python
cd ./nhi-guide
python3 -m http.server 8080

# 方式 3：用 Node.js
cd ./nhi-guide
npx http-server ./ -p 8080
```

然後開啟瀏覽器訪問 `http://localhost:8080`（或 serve 顯示的 URL）。

### GitHub Pages 部署

此資料夾可獨立部署到 GitHub Pages：

1. 將 `docs/nhi-guide/` 設定為 Pages 的根目錄
2. 或直接推到獨立的 `gh-pages` branch

不需要建置步驟，所有檔案都是靜態的。

## 功能

- **16 篇主題文章**：涵蓋基礎、臨床、營運、實作四大分類
- **互動工具**：
  - Process 狀態機模擬器（輸入 process/cardNo/hasRecord → 即時顯示推導結果）
  - 錯誤碼查詢表（搜尋 700+ IC/VHC/5066 錯誤碼）
  - 按鈕真值表（選擇 cardState 查看各按鈕啟停狀態）
- **測驗系統**：~50 題預定義題庫，支援按主題 / 混合 / 弱點加強三種模式
- **進度追蹤**：localStorage 記錄閱讀進度與測驗成績
- **全文搜尋**：關鍵字搜尋所有主題
- **響應式設計**：桌機、平板、手機全適配

## AI 輔助學習

用 Claude App 或 Codex 開啟此資料夾，AI agent 可以：

- **引導學習**（`/learn`）：根據進度推薦下一篇
- **動態出題**（`/quiz`）：即時產生測驗題
- **解釋概念**（`/explain`）：深入解釋欄位或概念
- **情境演練**（`/scenario`）：模擬臨床情境判斷

詳見 `CLAUDE.md`。

## 技術

- 純 HTML + CSS + JavaScript（ES Module）
- 零依賴、零建置
- CSS Custom Properties 設計系統
- localStorage 進度持久化

## 內容來源

所有知識內容取自 `DHIS/nhi-knowhow/` 的 13 篇 markdown 文件。
實作篇的互動邏輯取自 `clinic/src/` 的實際程式碼。
