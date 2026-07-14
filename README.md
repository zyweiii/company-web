# 餐飲有限公司官方網站

餐飲集團官方網站專案。目前公司名稱暫以「餐飲有限公司」代稱，品牌識別與 Logo 為暫用版本，正式資訊確認後再統一替換。

目前規劃收錄的旗下品牌：

- 有籽義麵（[yoozipasta.com](https://yoozipasta.com)）
- 芝麻有籽（[zhimayouzi.com](https://zhimayouzi.com)）
- 有好多籽（品牌已營運，獨立官網與完整素材待補）

網站以繁體中文與台灣用語為主要內容，並提供英文、日文、韓文、越南文及印尼文版本。畫面採 RWD 設計，支援手機、平板與桌面裝置。

## 技術與環境

- React 19
- Vite 8
- ESLint 10
- Node.js 22.23.1（以 `.nvmrc` 固定）
- Render Static Site

## 本機開發

首次啟動前，請先安裝並切換到指定的 Node.js 版本：

```bash
nvm install
nvm use
npm install
```

啟動開發伺服器：

```bash
npm run dev
```

Vite 會在終端機顯示本機網址，預設通常為 `http://localhost:5173`。

## 常用指令

```bash
npm run dev      # 啟動本機開發伺服器
npm run build    # 產生正式版檔案至 dist/
npm run preview  # 在本機預覽正式版 build
npm run lint     # 執行程式碼檢查
```

提交或部署前建議至少執行：

```bash
npm run lint
npm run build
```

## 專案結構

```text
.
├── index.html         # HTML 入口與基本 SEO／Open Graph 資訊
├── src/               # React 頁面、元件與樣式
├── public/            # 不經 Vite 處理的靜態素材
├── render.yaml        # Render Blueprint 設定
├── vite.config.js     # Vite 設定
└── eslint.config.js   # ESLint 設定
```

## Render 部署

本專案以 Render Static Site 部署，設定已收錄於 `render.yaml`：

- Build Command：`npm ci && npm run build`
- Publish Directory：`dist`
- SPA Rewrite：所有前端路由改寫至 `/index.html`（HTTP 200）
- Auto Deploy：推送到連結分支後自動部署

正式部署步驟：

1. 確認 `package-lock.json` 已由 `npm install` 產生並提交；Render 使用 `npm ci`，缺少 lockfile 會無法建置。
2. 將完整專案 commit 並 push 至已連接的 Git 儲存庫。
3. 在 Render Dashboard 選擇 **New + → Blueprint**，連結此 Git 儲存庫。
4. 確認 Render 已讀取根目錄的 `render.yaml`，再套用 Blueprint。
5. 部署完成後，檢查首頁、內頁直接開啟、手機版導覽及社群分享預覽。

若不使用 Blueprint，也可在 Render 建立 Static Site，手動填入上述 Build Command 與 Publish Directory；並在 **Redirects/Rewrites** 新增 `/*` → `/index.html`、Action 選擇 **Rewrite**，確保直接開啟內頁不會回傳 404。

## 上線前待確認

- 公司正式中英文名稱、統一編號與聯絡資訊
- 正式 Logo、品牌識別色及 favicon
- 集團沿革、經營理念與招募資訊
- 各品牌最新門市、營業時間與訂位連結
- 具授權的餐點、門市及團隊照片
- 正式網域與 Open Graph 分享圖片
- 隱私權政策內容與實際網站資料處理方式核對

目前頁面內容可先以已公開的品牌資訊及暫用素材完成版型；正式上線前應逐項替換並核對。
