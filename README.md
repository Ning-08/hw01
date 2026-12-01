# 海岸文化創意學系

一個以地方文化、田野實踐與學生創作為主題的系網範例，包含作品榮譽牆、關鍵字搜尋、年度與類別篩選，以及作品介紹視窗。全站使用原生 HTML、CSS、JavaScript，無需建置步驟。

## 本機預覽

直接以瀏覽器開啟 `index.html` 即可預覽。Google Fonts 需要網路連線；離線時會自動使用系統字型。

## 更新榮譽牆

編輯 `app.js` 開頭的 `works` 陣列，為每件作品提供 `title`、`author`、`year`、`category`、`symbol`、`keywords` 和 `description`。年度和類別篩選器會依作品資料自動更新。請先取得作品與作者的公開展示授權，再新增真實資料。

## 上傳 GitHub

在 GitHub 建立空白 repository，於此資料夾執行：

```bash
git init
git add .
git commit -m "建立文創系系網與榮譽牆"
git branch -M main
git remote add origin https://github.com/<你的帳號>/<repository名稱>.git
git push -u origin main
```

## 部署 Render

在 Render 選擇 **New → Static Site**，連結剛才的 GitHub repository。Render 會讀取根目錄的 `render.yaml`：

- Build command 留空
- Publish directory 設為 `.`
- 選擇 `main` 分支並建立服務

之後推送到 `main` 的變更會自動重新部署。也可在 Render Dashboard 用 Blueprint 匯入本 repository。

## 上線前請替換

- 系名、學校、地址、招生資訊與聯絡信箱
- 畢業展與系上消息的日期、內容
- 榮譽牆範例作品及作者資料
- `index.html` 的頁面標題和中繼描述
