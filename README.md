# 🎓 升大學備考讀書計畫 Web 版 (University Entrance Study Planner)

一個基於 **現代 Web 技術**（HTML5, CSS3, JavaScript ES6+）設計的線上讀書計畫管理工具，支援多種升學管道（高中學測、高職統測、五專、獨招），幫助學生有效規劃和追蹤升大學準備任務。

## 🌟 專案特色

✨ **現代化網頁介面** - 響應式設計，支援桌面和行動裝置  
🎯 **多元升學管道** - 支援高中、高職、五專、獨招等不同教育階段  
🏫 **完整科目分類** - 高中社會組/自然組、高職各群類科目  
💾 **本地資料儲存** - 使用 LocalStorage 保存資料，無需伺服器  
📊 **即時統計儀表板** - 視覺化顯示學習進度和統計  
🔄 **智能任務管理** - 支援任務狀態切換、篩選和排序  
🚀 **免費雲端部署** - Render 一鍵部署，永久免費託管，支援自訂網域  

---

## 🚀 線上預覽與部署

### 立即體驗
🌐 **線上版本：** [https://exam-entrancecollege.onrender.com](https://exam-entrancecollege.onrender.com)

**GitHub 倉庫：** [https://github.com/stevenhaung7/Exam_entranceCOLLEGE](https://github.com/stevenhaung7/Exam_entranceCOLLEGE)

### 🚀 一鍵快速部署到 Render

#### 30秒極速部署
1. **📥 Fork 此專案** → 點擊右上角 "Fork" 按鈕
2. **🔗 連接 Render** → [前往 Render Dashboard](https://dashboard.render.com)
3. **⚙️ 一鍵設定**：
   ```
   🏷️ Name: my-study-planner (可自訂)
   🌿 Branch: main
   🔨 Build Command: (留空)
   📁 Publish Directory: .
   ✅ Auto-Deploy: 開啟
   ```
4. **🚀 立即部署** → 點擊 "Create Static Site" → 完成！

#### 📱 部署完成後
- 🌐 **取得網址**：`https://my-study-planner.onrender.com`
- 🔄 **自動更新**：推送到 GitHub 即自動部署
- 📊 **零維護**：完全託管，無需管理伺服器

---

## 💻 本地開發

### 環境要求
- 現代瀏覽器（Chrome 90+, Firefox 88+, Safari 14+, Edge 90+）
- 可選：本地網頁伺服器（Python、Node.js 或任何靜態伺服器）

### 快速啟動

#### 方法一：直接使用線上版本（推薦新手）
```bash
# 直接在瀏覽器中開啟線上版本
# https://your-app-name.onrender.com
# 立即開始使用，無需設定
```

#### 方法二：建立個人版本（推薦）
```bash
# 1. Fork 此專案到個人 GitHub
# 2. Clone 到本地客製化
git clone https://github.com/你的帳號/tech-exam-study-planner.git
cd tech-exam-study-planner

# 3. 直接在瀏覽器中開啟
open index.html  # macOS
start index.html # Windows
```

#### 方法二：使用 Python 伺服器
```bash
# Python 3.x
python -m http.server 8000

# 然後在瀏覽器中開啟 http://localhost:8000
```

#### 方法三：使用 Node.js 伺服器
```bash
# 安裝簡單伺服器
npm install -g http-server

# 啟動伺服器
http-server -p 8000

# 在瀏覽器中開啟 http://localhost:8000
```

---

## 📂 專案結構

```
tech-exam-study-planner/
├── 📄 index.html          # 主要應用程式頁面
├── 📚 guide.html          # 使用指南頁面
├── 🎨 style.css           # CSS 樣式（響應式設計）
├── ⚡ script.js           # 主要應用邏輯
├── 📊 chart.js            # 圖表與統計功能
├── ⏰ countdown.js        # 考試倒數功能
├── 📋 guide.js            # 使用指南互動功能
├── 🔧 render.yaml         # Render 部署配置
├── 📦 package.json        # 專案資訊和腳本
├── 🚫 .gitignore          # Git 忽略檔案
└── 📖 README.md           # 專案說明文件
```

---

## 🛠️ 核心功能

### 📝 任務管理
- **多階段支援**：先選擇教育階段（高中/高職/五專/獨招），再選擇對應科目
- **新增任務**：支援任務名稱、教育階段、科目群類、預計時間、截止日期
- **狀態管理**：未開始 → 進行中 → 已完成
- **任務編輯**：修改任務狀態、更改教育階段和科目、刪除不需要的任務
- **智能篩選**：根據教育階段自動更新可選科目
- **重點標記**：為重要科目和任務加上星號標記，優先顯示
- **批次操作**：一鍵清除所有已完成任務

### 📊 資料統計
- **總任務數**：總共建立的任務數量
- **進行中任務**：目前正在執行的任務
- **已完成任務**：成功完成的任務數量
- **總預計時間**：所有任務的時間統計（小時）

### 🔍 篩選與排序
- **狀態篩選**：依據任務狀態篩選
- **教育階段篩選**：依據升學管道篩選（高中/高職/五專/獨招）
- **科目篩選**：依據科目群類篩選
- **智能聯動**：教育階段改變時自動更新對應科目選項
- **多種排序**：截止日期、建立時間、科目、預計時間

### 📱 響應式介面
- **桌面優化**：完整功能體驗
- **平板適配**：中等螢幕完美顯示
- **手機友善**：觸控操作優化

---

## 🆕 v3.0 重大更新 - 升大學全方位支援

### 🔥 最新功能
- **� 教育階段分類**：支援高中、高職、五專、獨招四大升學管道
- **📚 完整科目系統**：
  - **高中社會組**：國文、英文、數學、歷史、地理、公民與社會
  - **高中自然組**：國文、英文、數學、物理、化學、生物、地球科學
  - **高職各群類**：商管群、資電群、機械群、工程群、衛護群等專業科目
- **🎯 智能篩選系統**：根據教育階段自動載入對應科目群類
- **🛠️ 科目管理系統**：完全自訂科目類群，支援新增、編輯、刪除、顏色標記

### 🔥 v2.0 核心功能
- **📋 總任務清單**：卡片/表格雙重檢視模式
- **🔄 智能回收站**：歸檔機制防止誤刪，支援任務恢復
- **📊 詳細統計總表**：分科時長分析、完成率統計、進度視覺化
- **🛠️ 任務管理增強**：複製任務、編輯功能、彈出式操作介面
- **🎯 標籤式導航**：任務管理、總清單、統計、科目管理、回收站分頁

## 📚 多元教育階段支援

### 🏫 高中階段
**社會組科目**：國文、英文、數學、歷史、地理、公民與社會  
**自然組科目**：國文、英文、數學、物理、化學、生物、地球科學  

### 🏭 高職階段
**共同科目**：國文、英文、數學  
**商管群**：會計學、經濟學  
**資電群**：計算機概論、程式設計、電子學、基本電學  
**機械群**：機械製圖、機械基礎實習  
**工程群**：工程力學、工程材料  
**衛護群**：基礎生物、健康與護理  

### 🎓 五專與獨招
**五專**：結合高職共同科目與專業科目  
**獨招**：彈性科目設定，適應各校招生需求  
**其他科目**：完全自訂，支援任何特殊需求

### 自訂管理功能
- **📝 新增科目**：可自由新增任何科目名稱
- **🎨 顏色標記**：8種顏色選項，視覺化分類管理
- **📊 使用統計**：顯示每個科目的任務數量
- **🔄 安全編輯**：編輯科目名稱時自動更新相關任務
- **🛡️ 智能刪除**：刪除前檢查使用情況，防止資料遺失
- **⚡ 一鍵恢復**：可隨時恢復為預設科目設定

---

## 💾 資料儲存

### 本地儲存（LocalStorage）
- ✅ **優點**：無需網路、資料即時儲存、隱私安全
- ⚠️ **注意**：清除瀏覽器資料會遺失，建議定期匯出備份

### 未來擴展可能
- 🔄 雲端同步：Google Drive、Dropbox 整合
- 👥 多裝置同步：帳號系統開發
- 📤 資料匯出：JSON、CSV 格式支援

---

## 🎨 設計特色

### 視覺設計
- **現代化配色**：藍色系主題，專業且親和
- **統一圖示**：Font Awesome 圖示系統
- **優雅動畫**：微互動提升使用體驗
- **清晰層次**：卡片式設計，資訊層次分明

### 使用者體驗
- **直覺操作**：符合使用者預期的操作流程
- **即時回饋**：操作確認與狀態提示
- **錯誤處理**：友善的錯誤訊息與引導
- **鍵盤支援**：Ctrl+Enter 快速提交表單

---

## 🔧 技術規格

### 前端技術
- **HTML5**：語義化標籤、現代標準
- **CSS3**：Flexbox/Grid 佈局、CSS 變數、動畫效果
- **JavaScript ES6+**：模組化類別、箭頭函數、LocalStorage API
- **Chart.js**：輕量級圖表庫，實現數據視覺化
- **Font Awesome**：豐富的圖示系統
- **字體**：Noto Sans TC（中文最佳化）

### 相容性
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE 不支援（已停止維護）

### 效能優化
- **輕量級**：無外部框架依賴
- **快速載入**：CDN 字體和圖示
- **本地儲存**：離線也能使用
- **緩存策略**：靜態資源緩存

---

## � 個人化設定與客製化

### 🎯 快速個人化設定
學生可以通過以下方式完全客製化自己的讀書計畫工具：

#### 📋 方式一：直接使用（推薦新手）
1. **直接開啟網頁**：無需設定，立即開始使用
2. **建立個人資料**：
   - 設定姓名與目標學校
   - 選擇主要升學管道（學測/統測/獨招）
   - 新增個人考試時程
3. **自訂科目與類群**：
   - 新增特殊科目（如：各校獨招科目）
   - 設定科目顏色標記
   - 調整科目權重與重要度

#### 🔧 方式二：Fork 個人版本（推薦進階用戶）
```bash
# 1. Fork 此專案到個人 GitHub 帳號
# 2. Clone 到本地進行客製化
git clone https://github.com/你的帳號/tech-exam-study-planner.git
cd tech-exam-study-planner

# 3. 個人化設定檔案
# 可修改 config.js 中的預設值
```

### ⚙️ 個人化設定項目

#### 🎨 介面客製化
- **主題顏色**：可選擇個人偏好的配色方案
- **字體大小**：調整適合的閱讀字體大小
- **版面配置**：選擇緊湊或寬鬆的版面風格
- **暗色模式**：支援深色/淺色主題切換

#### 📚 學習內容設定
- **預設科目**：根據個人升學管道預設常用科目
- **時間單位**：選擇以小時或分鐘為單位記錄
- **提醒設定**：自訂任務截止日期提醒時間
- **目標設定**：設定每日/每週學習時數目標

#### ⏰ 考試管理客製化
```javascript
// 範例：個人考試時程設定
const personalExams = {
  "學科能力測驗": "2026-01-18",
  "統一入學測驗": "2026-04-25",
  "台大獨招": "2026-03-15",
  "模擬考三": "2025-12-20"
};
```

#### 📊 報表個人化
- **統計週期**：選擇週報或月報為主
- **圖表類型**：選擇偏好的視覺化圖表
- **匯出格式**：CSV、JSON 或列印友善格式
- **分析重點**：專注於時間管理或完成率分析

### 🔄 資料備份與同步

#### 📤 資料匯出
```javascript
// 一鍵匯出所有設定與資料
function exportPersonalData() {
  const data = {
    settings: getPersonalSettings(),
    tasks: getAllTasks(),
    subjects: getCustomSubjects(),
    exams: getPersonalExams(),
    statistics: getStatistics()
  };
  downloadJSON(data, 'my-study-plan-backup.json');
}
```

#### 📥 資料匯入
```javascript
// 從備份檔案恢復個人設定
function importPersonalData(backupFile) {
  // 安全驗證並恢復個人化設定
  restoreFromBackup(backupFile);
}
```

#### ☁️ 多裝置同步策略
1. **GitHub 個人倉庫同步**：
   - Fork 專案後，個人設定存在 `personal-config.json`
   - 推送到個人 GitHub，在任何裝置都能存取
   
2. **Render 個人部署**：
   - 連結個人 GitHub 到 Render
   - 每次修改設定後自動部署更新

3. **手動備份同步**：
   - 定期匯出設定檔案
   - 使用雲端硬碟（Google Drive、OneDrive）同步

### 🛠️ 進階客製化

#### 📝 自訂任務模板
```javascript
// 建立個人常用任務模板
const taskTemplates = {
  "數學刷題": {
    stage: "高中自然組",
    subject: "數學",
    defaultHours: 2,
    tags: ["重點科目", "每日必做"]
  },
  "英文單字": {
    stage: "共同科目",
    subject: "英文", 
    defaultHours: 0.5,
    recurring: "daily"
  }
};
```

#### 🎯 個人學習目標設定
- **短期目標**：每日/每週完成任務數量
- **中期目標**：月度學習時數與完成率
- **長期目標**：各考試的目標分數設定
- **動態調整**：根據學習進度自動調整目標

### 🔒 隱私與資料安全

#### 💾 本地儲存優勢
- **完全私密**：所有個人設定儲存在本地瀏覽器
- **離線可用**：無網路時仍可檢視和修改計畫
- **即時儲存**：任何修改立即自動儲存

#### 🛡️ 資料保護機制
- **自動備份**：每週自動建立本地備份
- **版本控制**：保留最近 5 次的設定變更記錄
- **誤刪保護**：刪除重要資料前二次確認
- **資料驗證**：匯入資料時檢查格式正確性

---

##  部署選項

### 1. Render 部署（推薦 - 完全免費）

#### 🚀 為什麼選擇 Render？
- ✅ **完全免費**：靜態網站永久免費託管
- ⚡ **自動部署**：連接 GitHub 後自動更新
- 🌍 **全球 CDN**：快速存取，支援 HTTPS
- 🔄 **即時同步**：GitHub 推送後自動部署
- 📱 **自訂網域**：支援個人網域綁定

#### 📋 詳細部署步驟

##### 步驟 1：準備 GitHub 儲存庫
```bash
# 1. Fork 此專案到個人 GitHub 帳號
# 2. 或者建立新的儲存庫並上傳檔案
git clone https://github.com/你的帳號/tech-exam-study-planner.git
cd tech-exam-study-planner

# 3. 確認 render.yaml 配置檔案存在
```

##### 步驟 2：建立 Render 帳號並連接
1. **註冊 Render**：前往 [render.com](https://render.com) 註冊免費帳號
2. **連接 GitHub**：授權 Render 存取您的 GitHub 帳號
3. **選擇儲存庫**：在 Dashboard 中選擇要部署的專案

##### 步驟 3：配置部署設定
```yaml
# render.yaml - 已包含在專案中
name: tech-exam-study-planner
type: static_site
buildCommand: ""
publishDir: "."
pullRequestPreviewsEnabled: true
```

**Render Dashboard 設定**：
```
Service Name: my-study-planner (可自訂)
Branch: main
Build Command: (留空或填入 "echo 'No build needed'")
Publish Directory: . 
Auto-Deploy: Yes (推薦開啟)
```

##### 步驟 4：完成部署
1. **點擊 "Create Static Site"**
2. **等待部署完成**（通常 1-3 分鐘）
3. **取得網址**：`https://你的服務名稱.onrender.com`

#### 🔧 進階 Render 設定

##### 自訂網域設定
```bash
# 在 Render Dashboard 中：
# 1. 進入 Settings → Custom Domains
# 2. 新增你的網域（如：mystudy.com）
# 3. 設定 DNS CNAME 記錄指向 Render
```

##### 環境變數設定（可選）
```yaml
# render.yaml 中可加入環境變數
envVars:
  - key: APP_ENV
    value: production
  - key: ANALYTICS_ID
    value: your-analytics-id
```

##### 自動部署觸發
```bash
# 任何推送到 main 分支都會自動部署
git add .
git commit -m "更新讀書計畫功能"
git push origin main
# Render 會自動偵測並重新部署
```

#### 📊 部署後管理

##### 監控與日誌
- **部署日誌**：在 Render Dashboard 查看部署狀態
- **存取統計**：查看網站流量和效能
- **錯誤監控**：自動偵測 404 或其他錯誤

##### 版本管理
```bash
# 建立發佈標籤
git tag -a v1.0.0 -m "第一個正式版本"
git push origin --tags

# Render 支援特定分支或標籤部署
```

#### 🎯 個人化部署範例
```bash
# 學生個人版本部署流程
1. Fork 原始專案
2. 客製化個人設定（科目、考試日期等）
3. 推送到個人 GitHub
4. 在 Render 建立新的 Static Site
5. 獲得個人專屬網址：https://小明學測計畫.onrender.com
```

### 2. Netlify
```toml
# netlify.toml
[build]
  publish = "."
  command = ""

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 3. Vercel
```json
{
  "name": "tech-exam-study-planner",
  "version": 2,
  "builds": [
    {
      "src": "**/*",
      "use": "@vercel/static"
    }
  ]
}
```

### 4. GitHub Pages
1. 推送程式碼到 GitHub
2. 設定 → Pages → Source 選擇分支
3. 自動部署完成

---

## 🛡️ 隱私與安全

- 🔐 **本地儲存**：資料不會上傳到任何伺服器
- 🚫 **無追蹤**：不收集任何使用者資料
- 📱 **離線使用**：不需要網路連線即可使用
- 🔄 **資料控制**：完全掌控自己的學習資料

---

## 🤝 貢獻與回饋

### 如何貢獻
1. Fork 此專案
2. 建立功能分支：`git checkout -b feature/AmazingFeature`
3. 提交變更：`git commit -m 'Add some AmazingFeature'`
4. 推送分支：`git push origin feature/AmazingFeature`
5. 建立 Pull Request

### 問題回報
- 🐛 [回報 Bug](https://github.com/yourusername/tech-exam-study-planner/issues)
- 💡 [功能建議](https://github.com/yourusername/tech-exam-study-planner/discussions)
- 📧 聯絡信箱：your-email@example.com

---

## 📜 授權條款

本專案採用 [MIT 授權條款](LICENSE)，您可以自由使用、修改和分享。

---

## 📚 相關資源

### 🎓 升學資訊
- 📖 [統測相關資訊](https://www.tcte.edu.tw/) - 技專校院入學測驗中心
- 🏫 [大學招生委員會聯合會](https://www.jbcrc.edu.tw/) - 學測相關資訊
- 🎯 [大學多元入學升學網](https://www.unews.com.tw/) - 升學管道整合資訊

### 📖 學習資源
- 🎯 [學習方法指南](https://www.example.com/study-tips) - 高效讀書技巧
- 💡 [時間管理技巧](https://www.example.com/time-management) - 考生時間規劃
- 📊 [讀書計畫範本](https://www.example.com/study-templates) - 各科讀書計畫模板

### 🛠️ 技術支援
- 🔧 [GitHub 使用教學](https://guides.github.com/) - Fork 與客製化指南
- ☁️ [Render 部署教學](https://render.com/docs) - 免費靜態網站部署
- 💾 [LocalStorage 說明](https://developer.mozilla.org/zh-TW/docs/Web/API/Window/localStorage) - 本地儲存技術

---

## 🙏 致謝

感謝所有為此專案貢獻的開發者和使用者，讓這個工具能夠幫助更多學生達成學習目標。

**祝您升學順利，金榜題名！** 🎉

---

*最後更新：2025年10月*