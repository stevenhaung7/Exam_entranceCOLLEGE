# 🚀 部署到 Render 指南

## 快速部署步驟

### 1. 準備 GitHub 倉庫

```bash
# 初始化 Git（如果還沒有）
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: 升大學備考讀書計畫"

# 添加遠端倉庫（替換為你的 GitHub 倉庫地址）
git remote add origin https://github.com/你的用戶名/tech-exam-study-planner.git

# 推送到 GitHub
git push -u origin main
```

### 2. 連接 Render

1. 前往 [Render Dashboard](https://dashboard.render.com)
2. 點擊 **"New +"** → 選擇 **"Static Site"**
3. 連接你的 GitHub 帳號
4. 選擇 `tech-exam-study-planner` 倉庫

### 3. 配置設定

在 Render 配置頁面填入：

```
Name: my-study-planner（或你喜歡的名稱）
Branch: main
Build Command: (留空)
Publish Directory: .
Auto-Deploy: Yes
```

### 4. 部署完成

- 點擊 **"Create Static Site"**
- 等待 1-3 分鐘部署完成
- 獲得網址：`https://my-study-planner.onrender.com`

## 自動部署

之後每次推送到 GitHub，Render 會自動重新部署：

```bash
# 修改代碼後
git add .
git commit -m "更新功能"
git push origin main

# Render 自動部署 ✨
```

## 自訂域名（可選）

1. 在 Render Dashboard 中進入你的服務
2. 前往 **Settings** → **Custom Domains**
3. 添加你的域名
4. 在你的域名 DNS 設定中添加 CNAME 記錄

## 環境變數（可選）

如果需要設定環境變數：

1. 前往 **Settings** → **Environment**
2. 添加環境變數，例如：
   ```
   APP_ENV=production
   APP_VERSION=1.0.0
   ```

## 故障排除

### 部署失敗
- 檢查 `render.yaml` 文件是否正確
- 確保所有文件都已推送到 GitHub
- 查看 Render 的部署日誌

### 頁面無法訪問
- 等待 2-3 分鐘讓 DNS 生效
- 清除瀏覽器緩存
- 檢查 Render 服務狀態

### 更新未生效
- 確認已推送到正確的分支
- 手動觸發重新部署：Dashboard → Manual Deploy

## 監控與維護

### 查看部署狀態
- Dashboard → Events：查看部署歷史
- Dashboard → Logs：查看運行日誌

### 性能優化
- Render 自動提供全球 CDN
- HTTPS 自動配置
- 自動壓縮資源

## 成本

✅ **完全免費**
- 靜態網站永久免費
- 無流量限制
- 無需信用卡

---

**需要幫助？**
- [Render 官方文檔](https://render.com/docs/static-sites)
- [GitHub 倉庫](https://github.com/你的用戶名/tech-exam-study-planner)
