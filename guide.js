// ===================================
// 使用指南互動功能
// ===================================

class GuideManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupScrollSpy();
        this.setupInteractiveDemo();
        this.setupThemeSync();
        this.addAnimations();
    }

    // ===================================
    // 導航功能
    // ===================================

    setupNavigation() {
        // 導航連結點擊事件
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.scrollToSection(targetId);
                this.updateActiveNav(link);
            });
        });

        // 平滑滾動到指定區段
        this.scrollToSection = (targetId) => {
            const target = document.getElementById(targetId);
            if (target) {
                const offsetTop = target.offsetTop - 80; // 考慮固定導航高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        };

        // 更新導航活躍狀態
        this.updateActiveNav = (activeLink) => {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            activeLink.classList.add('active');
        };
    }

    // ===================================
    // 滾動監聽
    // ===================================

    setupScrollSpy() {
        const sections = document.querySelectorAll('.guide-section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -70% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    const correspondingLink = document.querySelector(`a[href="#${sectionId}"]`);
                    
                    if (correspondingLink) {
                        this.updateActiveNav(correspondingLink);
                    }
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            observer.observe(section);
        });

        // 顯示滾動進度
        this.setupScrollProgress();
    }

    setupScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.innerHTML = '<div class="progress-fill"></div>';
        document.body.appendChild(progressBar);

        // 添加CSS樣式
        const style = document.createElement('style');
        style.textContent = `
            .scroll-progress {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 3px;
                background: rgba(255,255,255,0.3);
                z-index: 9999;
            }
            .progress-fill {
                height: 100%;
                background: var(--primary-color);
                width: 0%;
                transition: width 0.1s ease;
            }
        `;
        document.head.appendChild(style);

        // 更新進度
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            
            progressBar.querySelector('.progress-fill').style.width = Math.min(scrollPercent, 100) + '%';
        });
    }

    // ===================================
    // 互動演示功能
    // ===================================

    setupInteractiveDemo() {
        this.addDemoButtons();
        this.addInteractiveElements();
    }

    addDemoButtons() {
        // 任務管理演示
        const taskSection = document.getElementById('tasks');
        if (taskSection) {
            const demoContainer = document.createElement('div');
            demoContainer.className = 'demo-container';
            demoContainer.innerHTML = `
                <h4><i class="fas fa-play"></i> 互動演示</h4>
                <p>點擊下方按鈕體驗任務管理功能：</p>
                <button class="demo-button" onclick="guideManager.demoNewTask()">
                    <i class="fas fa-plus"></i> 模擬新增任務
                </button>
                <button class="demo-button" onclick="guideManager.demoTaskStatus()">
                    <i class="fas fa-check"></i> 模擬狀態切換
                </button>
                <div id="demo-task-result" class="demo-result" style="display: none;">
                    <div class="demo-task-card">
                        <h5>📚 複習數學三角函數</h5>
                        <div class="demo-meta">
                            <span class="demo-badge stage">高中自然組</span>
                            <span class="demo-badge subject">數學</span>
                            <span class="demo-badge status" id="demo-status">未開始</span>
                        </div>
                        <div class="demo-info">
                            <span><i class="fas fa-clock"></i> 2.5 小時</span>
                            <span><i class="fas fa-calendar"></i> 明天</span>
                        </div>
                    </div>
                </div>
            `;
            
            const tipBox = taskSection.querySelector('.tip-box');
            if (tipBox) {
                taskSection.insertBefore(demoContainer, tipBox);
            }
        }

        // 統計圖表演示
        const statsSection = document.getElementById('statistics');
        if (statsSection) {
            this.addChartDemo(statsSection);
        }
    }

    addChartDemo(statsSection) {
        const demoContainer = document.createElement('div');
        demoContainer.className = 'demo-container';
        demoContainer.innerHTML = `
            <h4><i class="fas fa-chart-bar"></i> 統計圖表預覽</h4>
            <div class="chart-demo-grid">
                <div class="mini-chart" onclick="guideManager.showChartExample('completion')">
                    <i class="fas fa-chart-line"></i>
                    <span>完成率趨勢</span>
                </div>
                <div class="mini-chart" onclick="guideManager.showChartExample('subject')">
                    <i class="fas fa-chart-pie"></i>
                    <span>科目分配</span>
                </div>
                <div class="mini-chart" onclick="guideManager.showChartExample('weekly')">
                    <i class="fas fa-chart-bar"></i>
                    <span>週統計</span>
                </div>
            </div>
            <div id="chart-example" class="chart-example" style="display: none;">
                <canvas id="demo-chart" width="400" height="200"></canvas>
            </div>
        `;

        const style = document.createElement('style');
        style.textContent = `
            .demo-container {
                background: var(--bg-secondary);
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius-lg);
                padding: var(--spacing-lg);
                margin: var(--spacing-lg) 0;
            }
            .chart-demo-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: var(--spacing-md);
                margin: var(--spacing-md) 0;
            }
            .mini-chart {
                text-align: center;
                padding: var(--spacing-md);
                background: var(--bg-primary);
                border-radius: var(--border-radius-md);
                cursor: pointer;
                transition: all var(--transition-fast);
                border: 1px solid var(--border-color);
            }
            .mini-chart:hover {
                background: var(--primary-color);
                color: white;
                transform: translateY(-2px);
            }
            .mini-chart i {
                display: block;
                font-size: 1.5rem;
                margin-bottom: var(--spacing-sm);
            }
            .demo-result {
                margin-top: var(--spacing-md);
                padding: var(--spacing-md);
                background: var(--bg-primary);
                border-radius: var(--border-radius-md);
                border: 1px solid var(--border-color);
            }
            .demo-task-card {
                padding: var(--spacing-md);
                background: var(--bg-secondary);
                border-radius: var(--border-radius-md);
                border-left: 4px solid var(--primary-color);
            }
            .demo-meta {
                margin: var(--spacing-sm) 0;
            }
            .demo-badge {
                display: inline-block;
                padding: 2px 8px;
                border-radius: 4px;
                font-size: 0.8rem;
                margin-right: var(--spacing-xs);
            }
            .demo-badge.stage { background: var(--primary-color); color: white; }
            .demo-badge.subject { background: var(--secondary-color); color: white; }
            .demo-badge.status { background: var(--bg-tertiary); color: var(--text-secondary); }
            .demo-badge.status.completed { background: var(--secondary-color); color: white; }
            .demo-info span {
                margin-right: var(--spacing-md);
                font-size: 0.9rem;
                color: var(--text-secondary);
            }
            .chart-example {
                margin-top: var(--spacing-md);
                text-align: center;
            }
        `;
        document.head.appendChild(style);

        statsSection.appendChild(demoContainer);
    }

    addInteractiveElements() {
        // 添加可展開的詳細說明
        document.querySelectorAll('.guide-section h3').forEach(heading => {
            if (heading.nextElementSibling && heading.nextElementSibling.tagName === 'UL') {
                heading.style.cursor = 'pointer';
                heading.innerHTML = `<i class="fas fa-chevron-down toggle-icon"></i> ${heading.textContent}`;
                
                heading.addEventListener('click', () => {
                    const list = heading.nextElementSibling;
                    const icon = heading.querySelector('.toggle-icon');
                    
                    if (list.style.display === 'none') {
                        list.style.display = 'block';
                        icon.className = 'fas fa-chevron-down toggle-icon';
                    } else {
                        list.style.display = 'none';
                        icon.className = 'fas fa-chevron-right toggle-icon';
                    }
                });
            }
        });

        // 添加複製代碼功能
        this.addCopyCodeButtons();
    }

    addCopyCodeButtons() {
        document.querySelectorAll('.keyboard-shortcut').forEach(shortcut => {
            shortcut.title = '點擊複製快捷鍵';
            shortcut.style.cursor = 'pointer';
            
            shortcut.addEventListener('click', () => {
                navigator.clipboard.writeText(shortcut.textContent).then(() => {
                    this.showToast('快捷鍵已複製', 'success');
                });
            });
        });
    }

    // ===================================
    // 演示功能
    // ===================================

    demoNewTask() {
        const resultDiv = document.getElementById('demo-task-result');
        resultDiv.style.display = 'block';
        
        // 動畫效果
        resultDiv.style.opacity = '0';
        resultDiv.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            resultDiv.style.transition = 'all 0.3s ease';
            resultDiv.style.opacity = '1';
            resultDiv.style.transform = 'translateY(0)';
        }, 100);

        this.showToast('新任務建立成功！', 'success');
    }

    demoTaskStatus() {
        const statusElement = document.getElementById('demo-status');
        const statuses = [
            { text: '未開始', class: '' },
            { text: '進行中', class: 'in-progress' },
            { text: '��完成', class: 'completed' }
        ];
        
        let currentIndex = statuses.findIndex(s => s.text === statusElement.textContent);
        currentIndex = (currentIndex + 1) % statuses.length;
        
        const newStatus = statuses[currentIndex];
        statusElement.textContent = newStatus.text;
        statusElement.className = `demo-badge status ${newStatus.class}`;
        
        this.showToast(`任務狀態已更新為：${newStatus.text}`, 'info');
    }

    showChartExample(type) {
        const chartContainer = document.getElementById('chart-example');
        chartContainer.style.display = 'block';
        
        // 模擬圖表資料
        const examples = {
            completion: {
                title: '完成率趨勢範例',
                description: '顯示過去30天的任務完成率變化'
            },
            subject: {
                title: '科目時間分配範例',
                description: '各科目學習時間分配比例'
            },
            weekly: {
                title: '週學習統計範例',
                description: '一週內每天的學習活躍度'
            }
        };

        const example = examples[type];
        chartContainer.innerHTML = `
            <h5>${example.title}</h5>
            <p>${example.description}</p>
            <div class="chart-placeholder">
                <i class="fas fa-chart-${type === 'subject' ? 'pie' : type === 'weekly' ? 'bar' : 'line'}" style="font-size: 3rem; color: var(--primary-color);"></i>
                <p>此處會顯示實際的互動式圖表</p>
            </div>
        `;

        this.showToast(`顯示${example.title}`, 'info');
    }

    // ===================================
    // 主題同步
    // ===================================

    setupThemeSync() {
        // 嘗試從主應用程式同步主題設定
        try {
            const theme = localStorage.getItem('studyPlanner_settings');
            if (theme) {
                const settings = JSON.parse(theme);
                if (settings.theme) {
                    document.documentElement.setAttribute('data-theme', settings.theme);
                }
            }
        } catch (error) {
            console.log('無法同步主題設定');
        }

        // 添加主題切換按鈕
        this.addThemeToggle();
    }

    addThemeToggle() {
        const themeToggle = document.createElement('button');
        themeToggle.className = 'theme-toggle-guide';
        themeToggle.innerHTML = '<i class="fas fa-palette"></i>';
        themeToggle.title = '切換主題';
        
        const style = document.createElement('style');
        style.textContent = `
            .theme-toggle-guide {
                position: fixed;
                top: 20px;
                right: 20px;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                border: none;
                background: var(--primary-color);
                color: white;
                font-size: 1.2rem;
                cursor: pointer;
                box-shadow: var(--shadow-medium);
                transition: all var(--transition-fast);
                z-index: 1001;
            }
            .theme-toggle-guide:hover {
                background: var(--primary-dark);
                transform: scale(1.1);
            }
        `;
        document.head.appendChild(style);
        
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            this.showToast(`已切換為${newTheme === 'dark' ? '深色' : '淺色'}模式`, 'info');
        });
        
        document.body.appendChild(themeToggle);
    }

    // ===================================
    // 動畫效果
    // ===================================

    addAnimations() {
        // 滾動顯示動畫
        const animateElements = document.querySelectorAll('.guide-section, .feature-card, .step-item');
        
        const animateObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                }
            });
        }, {
            threshold: 0.1
        });

        // 添加動畫CSS
        const animationStyle = document.createElement('style');
        animationStyle.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .guide-section,
            .feature-card,
            .step-item {
                opacity: 0;
                transform: translateY(20px);
            }
        `;
        document.head.appendChild(animationStyle);

        animateElements.forEach(element => {
            animateObserver.observe(element);
        });

        // 打字機效果標題
        this.addTypingEffect();
    }

    addTypingEffect() {
        const heroTitle = document.querySelector('.guide-hero h1');
        if (heroTitle) {
            const text = heroTitle.textContent;
            heroTitle.textContent = '';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    heroTitle.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                }
            };
            
            setTimeout(typeWriter, 500);
        }
    }

    // ===================================
    // 工具函數
    // ===================================

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `guide-toast toast-${type}`;
        toast.textContent = message;
        
        const style = document.createElement('style');
        style.textContent = `
            .guide-toast {
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%);
                background: var(--bg-primary);
                color: var(--text-primary);
                padding: var(--spacing-sm) var(--spacing-lg);
                border-radius: var(--border-radius-md);
                box-shadow: var(--shadow-medium);
                z-index: 2000;
                animation: slideDown 0.3s ease;
            }
            .toast-success { border-left: 4px solid var(--secondary-color); }
            .toast-info { border-left: 4px solid var(--primary-color); }
            .toast-warning { border-left: 4px solid var(--warning-color); }
            .toast-error { border-left: 4px solid var(--accent-color); }
            
            @keyframes slideDown {
                from { opacity: 0; transform: translateX(-50%) translateY(-10px); }
                to { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
        `;
        if (!document.head.querySelector('style[data-toast="true"]')) {
            style.setAttribute('data-toast', 'true');
            document.head.appendChild(style);
        }
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // 搜尋功能
    addSearchFeature() {
        const searchContainer = document.createElement('div');
        searchContainer.className = 'guide-search';
        searchContainer.innerHTML = `
            <div class="search-box">
                <input type="text" id="guide-search" placeholder="搜尋指南內容...">
                <i class="fas fa-search search-icon"></i>
            </div>
            <div id="search-results" class="search-results" style="display: none;"></div>
        `;
        
        const guideNav = document.querySelector('.guide-nav');
        guideNav.appendChild(searchContainer);
        
        const searchInput = document.getElementById('guide-search');
        const resultsContainer = document.getElementById('search-results');
        
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            
            if (query.length < 2) {
                resultsContainer.style.display = 'none';
                return;
            }
            
            const results = this.searchContent(query);
            this.displaySearchResults(results, resultsContainer);
        });
    }

    searchContent(query) {
        const sections = document.querySelectorAll('.guide-section');
        const results = [];
        
        sections.forEach(section => {
            const sectionId = section.id;
            const sectionTitle = section.querySelector('h2').textContent;
            const content = section.textContent.toLowerCase();
            
            if (content.includes(query)) {
                results.push({
                    id: sectionId,
                    title: sectionTitle,
                    snippet: this.extractSnippet(section.textContent, query)
                });
            }
        });
        
        return results;
    }

    extractSnippet(text, query) {
        const index = text.toLowerCase().indexOf(query);
        const start = Math.max(0, index - 50);
        const end = Math.min(text.length, index + 100);
        return '...' + text.substring(start, end) + '...';
    }

    displaySearchResults(results, container) {
        if (results.length === 0) {
            container.innerHTML = '<p class="no-results">找不到相關內容</p>';
        } else {
            container.innerHTML = results.map(result => `
                <div class="search-result" onclick="guideManager.scrollToSection('${result.id}')">
                    <h5>${result.title}</h5>
                    <p>${result.snippet}</p>
                </div>
            `).join('');
        }
        
        container.style.display = 'block';
    }
}

// ===================================
// 初始化指南管理器
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    window.guideManager = new GuideManager();
    
    // 添加返回頂部按鈕
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: var(--secondary-color);
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        box-shadow: var(--shadow-medium);
        opacity: 0;
        transition: all var(--transition-fast);
        z-index: 1000;
    `;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.style.opacity = '1';
        } else {
            backToTop.style.opacity = '0';
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    document.body.appendChild(backToTop);
});

// 防止意外關閉頁面
window.addEventListener('beforeunload', (e) => {
    // 不需要特別處理，因為這是指南頁面
});