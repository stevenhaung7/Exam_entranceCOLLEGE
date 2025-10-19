# 升大學備考讀書計畫 - Git 初始化與部署腳本

Write-Host "🚀 開始初始化 Git 倉庫並準備部署..." -ForegroundColor Cyan
Write-Host ""

# 檢查是否已經初始化 Git
if (Test-Path .git) {
    Write-Host "✓ Git 倉庫已存在" -ForegroundColor Green
} else {
    Write-Host "初始化 Git 倉庫..." -ForegroundColor Yellow
    git init
    Write-Host "✓ Git 初始化完成" -ForegroundColor Green
}

Write-Host ""
Write-Host "添加所有文件到 Git..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "提交變更..." -ForegroundColor Yellow
$commitMessage = Read-Host "請輸入提交訊息（直接按 Enter 使用預設訊息）"
if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    $commitMessage = "Initial commit: 升大學備考讀書計畫"
}
git commit -m "$commitMessage"

Write-Host ""
Write-Host "✓ 提交完成" -ForegroundColor Green

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "下一步：推送到 GitHub" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. 在 GitHub 創建新倉庫：" -ForegroundColor Yellow
Write-Host "   https://github.com/new" -ForegroundColor White
Write-Host ""
Write-Host "2. 倉庫名稱建議：tech-exam-study-planner" -ForegroundColor Yellow
Write-Host ""
Write-Host "3. 創建後，複製倉庫 URL（例如：https://github.com/用戶名/tech-exam-study-planner.git）" -ForegroundColor Yellow
Write-Host ""

$repoUrl = Read-Host "請輸入 GitHub 倉庫 URL"

if (![string]::IsNullOrWhiteSpace($repoUrl)) {
    Write-Host ""
    Write-Host "添加遠端倉庫..." -ForegroundColor Yellow
    
    # 檢查是否已有 origin
    $originExists = git remote get-url origin 2>$null
    if ($originExists) {
        Write-Host "更新遠端倉庫 URL..." -ForegroundColor Yellow
        git remote set-url origin $repoUrl
    } else {
        git remote add origin $repoUrl
    }
    
    Write-Host "✓ 遠端倉庫已配置" -ForegroundColor Green
    Write-Host ""
    
    Write-Host "推送到 GitHub..." -ForegroundColor Yellow
    git branch -M main
    git push -u origin main
    
    Write-Host ""
    Write-Host "✅ 成功推送到 GitHub！" -ForegroundColor Green
    Write-Host ""
    Write-Host "================================================" -ForegroundColor Cyan
    Write-Host "部署到 Render" -ForegroundColor Cyan
    Write-Host "================================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. 前往 Render Dashboard：https://dashboard.render.com" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "2. 點擊 'New +' → 選擇 'Static Site'" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "3. 連接你的 GitHub 倉庫" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "4. 配置設定：" -ForegroundColor Yellow
    Write-Host "   Name: my-study-planner" -ForegroundColor White
    Write-Host "   Branch: main" -ForegroundColor White
    Write-Host "   Build Command: (留空)" -ForegroundColor White
    Write-Host "   Publish Directory: ." -ForegroundColor White
    Write-Host "   Auto-Deploy: Yes" -ForegroundColor White
    Write-Host ""
    Write-Host "5. 點擊 'Create Static Site'" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "6. 等待部署完成（約 1-3 分鐘）" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "7. 獲得你的網站 URL：https://your-app-name.onrender.com" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "🎉 完成！" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "⚠️  未輸入倉庫 URL，請手動執行以下命令：" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "git remote add origin https://github.com/用戶名/倉庫名.git" -ForegroundColor White
    Write-Host "git branch -M main" -ForegroundColor White
    Write-Host "git push -u origin main" -ForegroundColor White
}

Write-Host ""
Write-Host "📚 詳細部署指南請查看 DEPLOYMENT.md" -ForegroundColor Cyan
Write-Host ""
