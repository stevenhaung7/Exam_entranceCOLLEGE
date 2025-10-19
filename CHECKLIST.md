# ✅ 部署前檢查清單

在部署到 Render 之前，請確保完成以下項目：

## 📋 必要檢查

### 1. 文件完整性
- [ ] ✅ index.html 存在且可正常開啟
- [ ] ✅ script.js 無語法錯誤
- [ ] ✅ style.css 樣式正常
- [ ] ✅ countdown.js 存在
- [ ] ✅ chart.js 存在
- [ ] ✅ guide.html 使用指南完整
- [ ] ✅ render.yaml 配置正確

### 2. 功能測試
- [ ] ✅ 新增任務功能正常
- [ ] ✅ 新增考試功能正常
- [ ] ✅ 新增科目功能正常
- [ ] ✅ 模態視窗可以開啟和關閉
- [ ] ✅ 資料可以儲存到 LocalStorage
- [ ] ✅ 頁面切換功能正常
- [ ] ✅ 響應式設計在手機上正常

### 3. Git 設定
- [ ] Git 已初始化 (`git init`)
- [ ] 所有文件已添加 (`git add .`)
- [ ] 已提交變更 (`git commit -m "..."`)
- [ ] .gitignore 配置正確

### 4. GitHub 準備
- [ ] GitHub 帳號已創建
- [ ] 新倉庫已創建（建議名稱：tech-exam-study-planner）
- [ ] 遠端倉庫已添加 (`git remote add origin ...`)
- [ ] 代碼已推送到 GitHub (`git push -u origin main`)

### 5. Render 帳號
- [ ] Render 帳號已創建（https://render.com）
- [ ] GitHub 帳號已連接到 Render
- [ ] 了解部署流程

## 🚀 部署步驟

### 快速部署（5 分鐘）

1. **初始化並推送到 GitHub**
   ```powershell
   # 執行部署腳本
   .\deploy.ps1
   ```

2. **在 Render 創建服務**
   - 前往：https://dashboard.render.com
   - 點擊：New + → Static Site
   - 選擇你的 GitHub 倉庫
   - 配置：
     - Name: `my-study-planner`
     - Branch: `main`
     - Build Command: (留空)
     - Publish Directory: `.`
   - 點擊：Create Static Site

3. **等待部署完成**
   - 通常需要 1-3 分鐘
   - 部署完成後會獲得網址

4. **測試線上版本**
   - 開啟你的網站 URL
   - 測試所有功能是否正常
   - 檢查響應式設計

## 🔧 常見問題

### Q: 部署後頁面空白？
**A:** 檢查瀏覽器控制台的錯誤訊息，確保所有 JavaScript 文件都正確載入。

### Q: 功能在本地正常但線上不工作？
**A:** 確認所有文件路徑使用相對路徑，不要使用絕對路徑。

### Q: 如何更新已部署的網站？
**A:** 只需推送新的代碼到 GitHub，Render 會自動重新部署。
```bash
git add .
git commit -m "更新功能"
git push origin main
```

### Q: 可以使用自己的域名嗎？
**A:** 可以！在 Render Dashboard 的 Settings → Custom Domains 中添加。

## 📊 部署後優化

### 性能優化
- [ ] 測試網站載入速度
- [ ] 檢查移動設備體驗
- [ ] 確認 HTTPS 已啟用

### SEO 優化
- [ ] 更新 meta 標籤（title、description）
- [ ] 添加 favicon
- [ ] 生成 sitemap（可選）

### 分享與推廣
- [ ] 在 GitHub README 中更新實際的部署 URL
- [ ] 分享給朋友測試
- [ ] 收集使用回饋

## 🎉 恭喜！

完成所有檢查後，你的讀書計畫工具就可以部署了！

---

**需要幫助？** 查看 [DEPLOYMENT.md](DEPLOYMENT.md) 獲取詳細步驟。
