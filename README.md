# Vibe coding 新手課

給完全不懂電腦的人的課程，中文和英文都有：15 課，從「什麼是檔案」到用 AI agent 做出作品、放上 GitHub 和公開網站，附白話名詞表。ChatGPT 和 Claude 的步驟分開寫。

純靜態網頁，沒有建置步驟，也不連第三方服務。

- `site/lessons.js`：課程內容和資料來源
- `site/terms.js`：名詞表
- `site/lessons.en.js`、`site/terms.en.js`：英文的課程和名詞，順序和中文相同，改內容時兩邊都要改
- `site/app.js`、`site/style.css`：畫面和互動
- `site/examples/`：範例作品的四個版本，由 `scripts/examples.py` 產生
- `site/fonts/sign.woff2`：標題字型，只留用到的字。課名改了字，要重跑 `scripts/font.py`

## 預覽和測試

```
npm ci
npm run dev
npx playwright install chromium webkit
npm test
```

## 上線

推到 `main` 會先自動測試，通過後發佈到 GitHub Pages。Settings > Pages 的 Source 要選 GitHub Actions。

每次上線都要一起換版本號：`package.json`（和 `package-lock.json`）、`site/app.js` 的 `VERSION`、`site/index.html` 的 `?v=`、`site/version.json`。漏改測試會失敗。

工具、價格和按鈕名稱會變。改內容時，要重新對照 `site/lessons.js` 最後的資料來源，並更新日期。

## 授權

標題字型 WDXL Lubrifont TC 採用 SIL Open Font License，全文在 `site/fonts/OFL.txt`。
