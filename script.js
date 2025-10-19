// ===================================
// 主要應用程式類別
// ===================================

class StudyPlannerApp {
    constructor() {
        this.tasks = [];
        this.subjects = {};
        this.exams = [];
        this.settings = {};
        
        // 預設科目資料
        this.defaultSubjects = {
            '高中社會組': [
                { name: '國文', color: '#e74c3c' },
                { name: '英文', color: '#3498db' },
                { name: '數學', color: '#2ecc71' },
                { name: '歷史', color: '#f39c12' },
                { name: '地理', color: '#9b59b6' },
                { name: '公民與社會', color: '#1abc9c' }
            ],
            '高中自然組': [
                { name: '國文', color: '#e74c3c' },
                { name: '英文', color: '#3498db' },
                { name: '數學', color: '#2ecc71' },
                { name: '物理', color: '#f39c12' },
                { name: '化學', color: '#9b59b6' },
                { name: '生物', color: '#1abc9c' },
                { name: '地球科學', color: '#34495e' }
            ],
            '高職': [
                { name: '國文', color: '#e74c3c' },
                { name: '英文', color: '#3498db' },
                { name: '數學', color: '#2ecc71' },
                { name: '計算機概論', color: '#f39c12' },
                { name: '專業科目一', color: '#9b59b6' },
                { name: '專業科目二', color: '#1abc9c' }
            ],
            '五專': [
                { name: '國文', color: '#e74c3c' },
                { name: '英文', color: '#3498db' },
                { name: '數學', color: '#2ecc71' },
                { name: '專業基礎科目', color: '#f39c12' }
            ],
            '獨招': [
                { name: '國文', color: '#e74c3c' },
                { name: '英文', color: '#3498db' },
                { name: '數學', color: '#2ecc71' },
                { name: '專業科目', color: '#f39c12' }
            ]
        };
        
        this.currentEditingTask = null;
        this.currentView = 'card';
        this.filters = {
            status: '',
            stage: '',
            subject: '',
            sort: 'deadline'
        };
        
        this.init();
    }

    // 初始化應用程式
    async init() {
        try {
            this.showLoading();
            await this.loadData();
            this.initializeSubjects();
            this.setupEventListeners();
            this.renderDashboard();
            this.renderTasks();
            this.renderExams();
            this.renderSubjects();
            this.updateStatistics();
            this.hideLoading();
            
            // 顯示歡迎訊息
            if (this.tasks.length === 0) {
                this.showToast('歡迎使用升大學備考讀書計畫！', 'info');
            }
        } catch (error) {
            console.error('初始化失敗:', error);
            this.showToast('應用程式初始化失敗', 'error');
            this.hideLoading();
        }
    }

    // 顯示載入畫面
    showLoading() {
        document.getElementById('loading').style.display = 'flex';
        document.getElementById('app').style.display = 'none';
    }

    // 隱藏載入畫面
    hideLoading() {
        setTimeout(() => {
            document.getElementById('loading').style.display = 'none';
            document.getElementById('app').style.display = 'block';
        }, 500);
    }

    // ===================================
    // 資料管理
    // ===================================

    // 載入資料
    async loadData() {
        try {
            const tasksData = localStorage.getItem('studyPlanner_tasks');
            const subjectsData = localStorage.getItem('studyPlanner_subjects');
            const examsData = localStorage.getItem('studyPlanner_exams');
            const settingsData = localStorage.getItem('studyPlanner_settings');

            this.tasks = tasksData ? JSON.parse(tasksData) : [];
            this.subjects = subjectsData ? JSON.parse(subjectsData) : {};
            this.exams = examsData ? JSON.parse(examsData) : [];
            this.settings = settingsData ? JSON.parse(settingsData) : this.getDefaultSettings();
            
            // 應用設定
            this.applySettings();
        } catch (error) {
            console.error('資料載入失敗:', error);
            this.tasks = [];
            this.subjects = {};
            this.exams = [];
            this.settings = this.getDefaultSettings();
        }
    }

    // 儲存資料
    saveData() {
        try {
            localStorage.setItem('studyPlanner_tasks', JSON.stringify(this.tasks));
            localStorage.setItem('studyPlanner_subjects', JSON.stringify(this.subjects));
            localStorage.setItem('studyPlanner_exams', JSON.stringify(this.exams));
            localStorage.setItem('studyPlanner_settings', JSON.stringify(this.settings));
        } catch (error) {
            console.error('資料儲存失敗:', error);
            this.showToast('資料儲存失敗', 'error');
        }
    }

    // 取得預設設定
    getDefaultSettings() {
        return {
            theme: 'light',
            fontSize: 'medium',
            userName: '',
            targetSchool: '',
            mainTrack: '',
            notifications: true,
            autoSave: true
        };
    }

    // 應用設定
    applySettings() {
        // 應用主題
        document.documentElement.setAttribute('data-theme', this.settings.theme);
        
        // 應用字體大小
        document.body.className = document.body.className.replace(/font-\w+/g, '');
        if (this.settings.fontSize !== 'medium') {
            document.body.classList.add(`font-${this.settings.fontSize}`);
        }

        // 更新設定表單
        this.updateSettingsForm();
    }

    // 初始化科目
    initializeSubjects() {
        // 如果沒有自訂科目，使用預設科目
        if (Object.keys(this.subjects).length === 0) {
            this.subjects = JSON.parse(JSON.stringify(this.defaultSubjects));
            this.saveData();
        }
    }

    // ===================================
    // 事件監聽器設定
    // ===================================

    setupEventListeners() {
        // 導航選單
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.closest('.nav-btn').dataset.tab);
            });
        });

        // 主題切換
        document.getElementById('theme-toggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // 使用指南
        document.getElementById('guide-btn').addEventListener('click', () => {
            window.open('guide.html', '_blank');
        });

        // 任務相關
        document.getElementById('add-task-btn').addEventListener('click', () => {
            this.showTaskModal();
        });

        document.getElementById('task-form').addEventListener('submit', (e) => {
            this.handleTaskSubmit(e);
        });

        // 考試相關
        document.getElementById('add-exam-btn').addEventListener('click', () => {
            this.showExamModal();
        });
        
        // 儀表板中的新增考試按鈕
        const addExamBtnMain = document.getElementById('add-exam-btn-main');
        if (addExamBtnMain) {
            addExamBtnMain.addEventListener('click', () => {
                this.showExamModal();
            });
        }

        document.getElementById('exam-form').addEventListener('submit', (e) => {
            this.handleExamSubmit(e);
        });

        // 科目相關
        document.getElementById('add-subject-btn').addEventListener('click', () => {
            this.showSubjectModal();
        });

        document.getElementById('subject-form').addEventListener('submit', (e) => {
            this.handleSubjectSubmit(e);
        });

        // 篩選和排序
        document.getElementById('status-filter').addEventListener('change', (e) => {
            this.filters.status = e.target.value;
            this.renderTasks();
        });

        document.getElementById('stage-filter').addEventListener('change', (e) => {
            this.filters.stage = e.target.value;
            this.updateSubjectFilter();
            this.renderTasks();
        });

        document.getElementById('subject-filter').addEventListener('change', (e) => {
            this.filters.subject = e.target.value;
            this.renderTasks();
        });

        document.getElementById('sort-by').addEventListener('change', (e) => {
            this.filters.sort = e.target.value;
            this.renderTasks();
        });

        // 檢視切換
        document.getElementById('card-view-btn').addEventListener('click', () => {
            this.switchView('card');
        });

        document.getElementById('list-view-btn').addEventListener('click', () => {
            this.switchView('list');
        });

        // 教育階段變更時更新科目選項
        document.getElementById('task-stage').addEventListener('change', (e) => {
            this.updateTaskSubjectOptions(e.target.value);
        });

        // 模態視窗關閉
        document.querySelectorAll('.modal .close-btn, .modal .cancel-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeModals();
            });
        });

        // 點擊模態背景關閉
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModals();
                }
            });
        });

        // 設定相關
        document.getElementById('profile-form').addEventListener('input', () => {
            this.updateUserProfile();
        });

        document.querySelectorAll('input[name="theme"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.settings.theme = e.target.value;
                this.applySettings();
                this.saveData();
            });
        });

        document.getElementById('font-size').addEventListener('change', (e) => {
            this.settings.fontSize = e.target.value;
            this.applySettings();
            this.saveData();
        });

        // 資料管理
        document.getElementById('export-data-btn').addEventListener('click', () => {
            this.exportData();
        });

        document.getElementById('import-data-btn').addEventListener('click', () => {
            document.getElementById('import-file').click();
        });

        document.getElementById('import-file').addEventListener('change', (e) => {
            this.importData(e.target.files[0]);
        });

        document.getElementById('reset-data-btn').addEventListener('click', () => {
            this.confirmResetData();
        });

        // 鍵盤快捷鍵
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });
    }

    // ===================================
    // UI 互動功能
    // ===================================

    // 切換分頁
    switchTab(tabName) {
        // 更新導航按鈕
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        // 更新內容區域
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-tab`);
        });

        // 更新對應內容
        switch (tabName) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'tasks':
                this.renderTasks();
                break;
            case 'exams':
                this.renderExams();
                break;
            case 'statistics':
                this.renderStatistics();
                break;
            case 'subjects':
                this.renderSubjects();
                break;
            case 'settings':
                this.renderSettings();
                break;
        }
    }

    // 切換主題
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        this.settings.theme = newTheme;
        this.applySettings();
        this.saveData();

        // 更新按鈕圖示
        const themeBtn = document.getElementById('theme-toggle');
        const icon = themeBtn.querySelector('i');
        icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';

        this.showToast(`已切換為${newTheme === 'dark' ? '深色' : '淺色'}模式`, 'info');
    }

    // 切換檢視模式
    switchView(viewType) {
        this.currentView = viewType;
        
        // 更新按鈕狀態
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        if (viewType === 'card') {
            document.getElementById('card-view-btn').classList.add('active');
        } else {
            document.getElementById('list-view-btn').classList.add('active');
        }

        this.renderTasks();
    }

    // ===================================
    // 任務管理功能
    // ===================================

    // 顯示任務模態
    showTaskModal(task = null) {
        this.currentEditingTask = task;
        const modal = document.getElementById('task-modal');
        const title = document.getElementById('task-modal-title');
        const form = document.getElementById('task-form');

        if (task) {
            title.textContent = '編輯任務';
            this.fillTaskForm(task);
        } else {
            title.textContent = '新增任務';
            form.reset();
            // 設定預設截止日期為明天
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            document.getElementById('task-deadline').value = tomorrow.toISOString().split('T')[0];
        }

        modal.classList.add('show');
        document.getElementById('task-title').focus();
    }

    // 填入任務表單
    fillTaskForm(task) {
        document.getElementById('task-title').value = task.title;
        document.getElementById('task-stage').value = task.stage;
        document.getElementById('task-hours').value = task.hours;
        document.getElementById('task-deadline').value = task.deadline;
        document.getElementById('task-priority').checked = task.priority;
        document.getElementById('task-notes').value = task.notes || '';

        // 更新科目選項並設定值
        this.updateTaskSubjectOptions(task.stage);
        setTimeout(() => {
            document.getElementById('task-subject').value = task.subject;
        }, 100);
    }

    // 更新任務科目選項
    updateTaskSubjectOptions(stage) {
        const subjectSelect = document.getElementById('task-subject');
        subjectSelect.innerHTML = '<option value="">請選擇科目</option>';

        if (stage && this.subjects[stage]) {
            this.subjects[stage].forEach(subject => {
                const option = document.createElement('option');
                option.value = subject.name;
                option.textContent = subject.name;
                subjectSelect.appendChild(option);
            });
        }
    }

    // 處理任務提交
    handleTaskSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const taskData = {
            id: this.currentEditingTask?.id || this.generateId(),
            title: document.getElementById('task-title').value.trim(),
            stage: document.getElementById('task-stage').value,
            subject: document.getElementById('task-subject').value,
            hours: parseFloat(document.getElementById('task-hours').value) || 0,
            deadline: document.getElementById('task-deadline').value,
            priority: document.getElementById('task-priority').checked,
            notes: document.getElementById('task-notes').value.trim(),
            status: this.currentEditingTask?.status || 'not-started',
            createdAt: this.currentEditingTask?.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        // 驗證必填欄位
        if (!taskData.title) {
            this.showToast('請輸入任務名稱', 'error');
            return;
        }
        
        if (!taskData.stage) {
            this.showToast('請選擇教育階段', 'error');
            return;
        }
        
        if (!taskData.subject) {
            this.showToast('請選擇科目', 'error');
            return;
        }

        if (this.currentEditingTask) {
            // 編輯現有任務
            const index = this.tasks.findIndex(t => t.id === this.currentEditingTask.id);
            this.tasks[index] = taskData;
            this.showToast('任務更新成功', 'success');
        } else {
            // 新增任務
            this.tasks.push(taskData);
            this.showToast('任務新增成功', 'success');
        }

        this.saveData();
        this.closeModals();
        this.renderTasks();
        this.renderDashboard();
        this.updateStatistics();
    }

    // 更新任務狀態
    updateTaskStatus(taskId, newStatus) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.status = newStatus;
            task.updatedAt = new Date().toISOString();
            
            if (newStatus === 'completed') {
                task.completedAt = new Date().toISOString();
            }
            
            this.saveData();
            this.renderTasks();
            this.renderDashboard();
            this.updateStatistics();
            
            const statusText = {
                'not-started': '未開始',
                'in-progress': '進行中', 
                'completed': '已完成'
            };
            
            this.showToast(`任務狀態已更新為：${statusText[newStatus]}`, 'success');
        }
    }

    // 刪除任務
    deleteTask(taskId) {
        this.showConfirm(
            '確認刪除',
            '您確定要刪除此任務嗎？此操作無法復原。',
            () => {
                this.tasks = this.tasks.filter(t => t.id !== taskId);
                this.saveData();
                this.renderTasks();
                this.renderDashboard();
                this.updateStatistics();
                this.showToast('任務已刪除', 'success');
            }
        );
    }

    // 複製任務
    duplicateTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            const newTask = {
                ...task,
                id: this.generateId(),
                title: `${task.title} (副本)`,
                status: 'not-started',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                completedAt: null
            };
            
            this.tasks.push(newTask);
            this.saveData();
            this.renderTasks();
            this.showToast('任務已複製', 'success');
        }
    }

    // ===================================
    // 渲染功能
    // ===================================

    // 渲染儀表板
    renderDashboard() {
        this.updateStatistics();
        this.renderPriorityTasks();
        this.renderTodayTasks();
    }

    // 渲染重點任務
    renderPriorityTasks() {
        const container = document.getElementById('priority-task-list');
        const priorityTasks = this.tasks.filter(task => task.priority && task.status !== 'completed');

        if (priorityTasks.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-star"></i>
                    <p>還沒有標記重點任務</p>
                </div>
            `;
        } else {
            container.innerHTML = priorityTasks.slice(0, 5).map(task => `
                <div class="priority-task-item">
                    <div class="task-info">
                        <h4>${task.title}</h4>
                        <span class="task-subject">${task.subject}</span>
                    </div>
                    <div class="task-actions">
                        <button class="btn btn-sm" onclick="app.updateTaskStatus('${task.id}', 'in-progress')">
                            開始
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }

    // 渲染今日任務
    renderTodayTasks() {
        const container = document.getElementById('today-task-list');
        const today = new Date().toISOString().split('T')[0];
        const todayTasks = this.tasks.filter(task => task.deadline === today);

        if (todayTasks.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-calendar-day"></i>
                    <p>今天沒有安排任務</p>
                </div>
            `;
        } else {
            container.innerHTML = todayTasks.map(task => `
                <div class="today-task-item">
                    <div class="task-info">
                        <h4>${task.title}</h4>
                        <span class="task-subject">${task.subject}</span>
                        <span class="task-status status-${task.status}">${this.getStatusText(task.status)}</span>
                    </div>
                </div>
            `).join('');
        }
    }

    // 渲染任務清單
    renderTasks() {
        const container = document.getElementById('task-list');
        let filteredTasks = this.getFilteredTasks();

        if (filteredTasks.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-clipboard-list"></i>
                    <h3>沒有符合條件的任務</h3>
                    <p>嘗試調整篩選條件或新增任務</p>
                </div>
            `;
            return;
        }

        if (this.currentView === 'card') {
            container.className = 'task-list';
            container.innerHTML = `<div class="task-grid">${filteredTasks.map(task => this.createTaskCard(task)).join('')}</div>`;
        } else {
            container.className = 'task-list list-view';
            container.innerHTML = `<div class="task-table">${this.createTaskTable(filteredTasks)}</div>`;
        }

        this.updateSubjectFilter();
    }

    // 建立任務卡片
    createTaskCard(task) {
        const deadlineText = task.deadline ? new Date(task.deadline).toLocaleDateString('zh-TW') : '無截止日期';
        const isOverdue = task.deadline && new Date(task.deadline) < new Date() && task.status !== 'completed';
        
        return `
            <div class="task-card ${task.priority ? 'priority' : ''} ${isOverdue ? 'overdue' : ''}">
                <div class="task-header">
                    <div>
                        <h3 class="task-title">${task.title}</h3>
                        ${task.priority ? '<i class="fas fa-star priority-icon" title="重點任務"></i>' : ''}
                    </div>
                    <div class="task-actions">
                        <button class="icon-btn" onclick="app.showTaskModal(app.tasks.find(t => t.id === '${task.id}'))" title="編輯">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="icon-btn" onclick="app.duplicateTask('${task.id}')" title="複製">
                            <i class="fas fa-copy"></i>
                        </button>
                        <button class="icon-btn" onclick="app.deleteTask('${task.id}')" title="刪除">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                
                <div class="task-meta">
                    <span class="task-badge stage">${task.stage}</span>
                    <span class="task-badge subject" style="background-color: ${this.getSubjectColor(task.stage, task.subject)}">${task.subject}</span>
                    <span class="task-badge status status-${task.status}">${this.getStatusText(task.status)}</span>
                </div>
                
                ${task.notes ? `<p class="task-notes">${task.notes}</p>` : ''}
                
                <div class="task-footer">
                    <div class="task-time">
                        ${task.hours > 0 ? `<i class="fas fa-clock"></i> ${task.hours} 小時` : ''}
                    </div>
                    <div class="task-deadline ${isOverdue ? 'overdue' : ''}">
                        <i class="fas fa-calendar"></i> ${deadlineText}
                    </div>
                </div>
                
                <div class="task-status-controls">
                    <select onchange="app.updateTaskStatus('${task.id}', this.value)" class="status-select">
                        <option value="not-started" ${task.status === 'not-started' ? 'selected' : ''}>未開始</option>
                        <option value="in-progress" ${task.status === 'in-progress' ? 'selected' : ''}>進行中</option>
                        <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>已完成</option>
                    </select>
                </div>
            </div>
        `;
    }

    // 建立任務表格
    createTaskTable(tasks) {
        return `
            <table class="task-table-content">
                <thead>
                    <tr>
                        <th>任務名稱</th>
                        <th>階段</th>
                        <th>科目</th>
                        <th>狀態</th>
                        <th>預計時間</th>
                        <th>截止日期</th>
                        <th>操作</th>
                    </tr>
                </thead>
                <tbody>
                    ${tasks.map(task => `
                        <tr class="${task.priority ? 'priority' : ''}">
                            <td>
                                <div class="task-title-cell">
                                    ${task.priority ? '<i class="fas fa-star priority-icon"></i>' : ''}
                                    ${task.title}
                                </div>
                            </td>
                            <td>${task.stage}</td>
                            <td>
                                <span class="subject-badge" style="background-color: ${this.getSubjectColor(task.stage, task.subject)}">
                                    ${task.subject}
                                </span>
                            </td>
                            <td>
                                <select onchange="app.updateTaskStatus('${task.id}', this.value)" class="status-select-inline">
                                    <option value="not-started" ${task.status === 'not-started' ? 'selected' : ''}>未開始</option>
                                    <option value="in-progress" ${task.status === 'in-progress' ? 'selected' : ''}>進行中</option>
                                    <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>已完成</option>
                                </select>
                            </td>
                            <td>${task.hours > 0 ? `${task.hours} 小時` : '-'}</td>
                            <td>${task.deadline ? new Date(task.deadline).toLocaleDateString('zh-TW') : '-'}</td>
                            <td>
                                <div class="table-actions">
                                    <button class="icon-btn" onclick="app.showTaskModal(app.tasks.find(t => t.id === '${task.id}'))" title="編輯">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button class="icon-btn" onclick="app.duplicateTask('${task.id}')" title="複製">
                                        <i class="fas fa-copy"></i>
                                    </button>
                                    <button class="icon-btn" onclick="app.deleteTask('${task.id}')" title="刪除">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    // 繼續下一部分...
    
    // ===================================
    // 工具函數
    // ===================================
    
    // 產生唯一ID
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    
    // 取得狀態文字
    getStatusText(status) {
        const statusMap = {
            'not-started': '未開始',
            'in-progress': '進行中',
            'completed': '已完成'
        };
        return statusMap[status] || status;
    }
    
    // 取得科目顏色
    getSubjectColor(stage, subjectName) {
        if (this.subjects[stage]) {
            const subject = this.subjects[stage].find(s => s.name === subjectName);
            return subject ? subject.color : '#3498db';
        }
        return '#3498db';
    }
    
    // 取得篩選後的任務
    getFilteredTasks() {
        let filtered = [...this.tasks];
        
        if (this.filters.status) {
            filtered = filtered.filter(task => task.status === this.filters.status);
        }
        
        if (this.filters.stage) {
            filtered = filtered.filter(task => task.stage === this.filters.stage);
        }
        
        if (this.filters.subject) {
            filtered = filtered.filter(task => task.subject === this.filters.subject);
        }
        
        // 排序
        filtered.sort((a, b) => {
            switch (this.filters.sort) {
                case 'deadline':
                    if (!a.deadline && !b.deadline) return 0;
                    if (!a.deadline) return 1;
                    if (!b.deadline) return -1;
                    return new Date(a.deadline) - new Date(b.deadline);
                    
                case 'created':
                    return new Date(b.createdAt) - new Date(a.createdAt);
                    
                case 'priority':
                    if (a.priority === b.priority) return 0;
                    return a.priority ? -1 : 1;
                    
                case 'hours':
                    return b.hours - a.hours;
                    
                default:
                    return 0;
            }
        });
        
        return filtered;
    }
    
    // 更新科目篩選選項
    updateSubjectFilter() {
        const subjectSelect = document.getElementById('subject-filter');
        const currentStage = this.filters.stage;
        
        // 清除現有選項
        subjectSelect.innerHTML = '<option value="">所有科目</option>';
        
        if (currentStage && this.subjects[currentStage]) {
            this.subjects[currentStage].forEach(subject => {
                const option = document.createElement('option');
                option.value = subject.name;
                option.textContent = subject.name;
                subjectSelect.appendChild(option);
            });
        } else {
            // 顯示所有科目
            const allSubjects = new Set();
            Object.values(this.subjects).forEach(stageSubjects => {
                stageSubjects.forEach(subject => allSubjects.add(subject.name));
            });
            
            Array.from(allSubjects).sort().forEach(subjectName => {
                const option = document.createElement('option');
                option.value = subjectName;
                option.textContent = subjectName;
                subjectSelect.appendChild(option);
            });
        }
        
        // 恢復之前選擇的科目
        subjectSelect.value = this.filters.subject;
    }
    
    // 更新統計資料
    updateStatistics() {
        const totalTasks = this.tasks.length;
        const activeTasks = this.tasks.filter(t => t.status === 'in-progress').length;
        const completedTasks = this.tasks.filter(t => t.status === 'completed').length;
        const totalHours = this.tasks.reduce((sum, t) => sum + (t.hours || 0), 0);
        
        document.getElementById('total-tasks').textContent = totalTasks;
        document.getElementById('active-tasks').textContent = activeTasks;
        document.getElementById('completed-tasks').textContent = completedTasks;
        document.getElementById('total-hours').textContent = totalHours.toFixed(1);
    }
    
    // 顯示 Toast 通知
    showToast(message, type = 'info', duration = 3000) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const iconMap = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        
        toast.innerHTML = `
            <i class="${iconMap[type]}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, duration);
    }
    
    // 顯示確認對話框
    showConfirm(title, message, onConfirm) {
        const modal = document.getElementById('confirm-modal');
        document.getElementById('confirm-title').textContent = title;
        document.getElementById('confirm-message').textContent = message;
        
        const confirmBtn = document.getElementById('confirm-ok');
        const cancelBtn = document.getElementById('confirm-cancel');
        
        const handleConfirm = () => {
            modal.classList.remove('show');
            onConfirm();
            cleanup();
        };
        
        const handleCancel = () => {
            modal.classList.remove('show');
            cleanup();
        };
        
        const cleanup = () => {
            confirmBtn.removeEventListener('click', handleConfirm);
            cancelBtn.removeEventListener('click', handleCancel);
        };
        
        confirmBtn.addEventListener('click', handleConfirm);
        cancelBtn.addEventListener('click', handleCancel);
        
        modal.classList.add('show');
    }
    
    // 關閉所有模態視窗
    closeModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('show');
        });
        this.currentEditingTask = null;
    }
    
    // 鍵盤快捷鍵處理
    handleKeyboardShortcuts(e) {
        // Ctrl/Cmd + Enter 提交表單
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            const activeModal = document.querySelector('.modal.show');
            if (activeModal) {
                const submitBtn = activeModal.querySelector('button[type="submit"]');
                if (submitBtn) {
                    submitBtn.click();
                }
            }
        }
        
        // Escape 關閉模態視窗
        if (e.key === 'Escape') {
            this.closeModals();
        }
        
        // Ctrl/Cmd + N 新增任務
        if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
            e.preventDefault();
            this.showTaskModal();
        }
    }

    // ===================================
    // 考試倒數渲染
    // ===================================
    
    renderExams() {
        const container = document.getElementById('exam-countdown-container');
        
        if (!container) {
            console.warn('找不到考試倒數容器');
            return;
        }
        
        if (this.exams.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-calendar-plus"></i>
                    <p>尚未設定考試日期</p>
                    <p class="text-muted">添加重要考試日期，讓倒數計時幫助您把握時間！</p>
                    <button class="btn btn-primary" onclick="app.showExamModal()">
                        <i class="fas fa-plus"></i> 新增考試日期
                    </button>
                </div>
            `;
            return;
        }
        
        // 按日期排序考試
        const sortedExams = [...this.exams].sort((a, b) => new Date(a.date) - new Date(b.date));
        
        container.innerHTML = `
            <div class="exam-cards">
                ${sortedExams.map(exam => this.createExamCard(exam)).join('')}
            </div>
        `;
    }
    
    // 創建考試卡片
    createExamCard(exam) {
        const examDate = new Date(exam.date);
        const now = new Date();
        const diffTime = examDate - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        let statusClass = '';
        let statusText = '';
        let countdownText = '';
        
        if (diffDays < 0) {
            statusClass = 'exam-passed';
            statusText = '已結束';
            countdownText = `已過去 ${Math.abs(diffDays)} 天`;
        } else if (diffDays === 0) {
            statusClass = 'exam-today';
            statusText = '今天考試';
            countdownText = '就是今天！';
        } else if (diffDays <= 7) {
            statusClass = 'exam-urgent';
            statusText = '即將到來';
            countdownText = `還有 ${diffDays} 天`;
        } else {
            statusClass = 'exam-normal';
            statusText = '準備中';
            countdownText = `還有 ${diffDays} 天`;
        }
        
        return `
            <div class="exam-card ${statusClass}">
                <div class="exam-card-header">
                    <div class="exam-info">
                        <h3 class="exam-name">${exam.name}</h3>
                        <p class="exam-date">
                            <i class="fas fa-calendar-alt"></i>
                            ${examDate.toLocaleDateString('zh-TW', { 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric',
                                weekday: 'long'
                            })}
                        </p>
                    </div>
                    <div class="exam-actions">
                        <button class="icon-btn" onclick="app.showExamModal(app.exams.find(e => e.id === '${exam.id}'))" title="編輯">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="icon-btn" onclick="app.deleteExam('${exam.id}')" title="刪除">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                
                <div class="exam-countdown">
                    <div class="countdown-display">
                        <span class="countdown-number">${diffDays >= 0 ? diffDays : 0}</span>
                        <span class="countdown-label">天</span>
                    </div>
                    <div class="countdown-status">
                        <span class="status-badge ${statusClass}">${statusText}</span>
                        <p class="countdown-text">${countdownText}</p>
                    </div>
                </div>
                
                ${exam.description ? `
                    <div class="exam-description">
                        <p><i class="fas fa-info-circle"></i> ${exam.description}</p>
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    // 刪除考試
    deleteExam(examId) {
        this.showConfirm('確定要刪除這個考試嗎？', '此操作無法復原', () => {
            this.exams = this.exams.filter(exam => exam.id !== examId);
            this.saveData();
            this.renderExams();
            this.renderDashboard(); // 更新儀表板
            this.showToast('考試已刪除', 'success');
        });
    }
    
    // ===================================
    // 考試管理功能
    // ===================================
    
    // 顯示考試模態
    showExamModal(exam = null) {
        const modal = document.getElementById('exam-modal');
        const form = document.getElementById('exam-form');
        
        if (exam) {
            this.fillExamForm(exam);
        } else {
            form.reset();
        }
        
        modal.classList.add('show');
        document.getElementById('exam-name').focus();
    }
    
    // 填入考試表單
    fillExamForm(exam) {
        document.getElementById('exam-name').value = exam.name;
        document.getElementById('exam-date').value = exam.date;
        document.getElementById('exam-time').value = exam.time || '';
        document.getElementById('exam-notes').value = exam.notes || '';
    }
    
    // 處理考試提交
    handleExamSubmit(e) {
        e.preventDefault();
        
        const examData = {
            id: this.generateId(),
            name: document.getElementById('exam-name').value.trim(),
            date: document.getElementById('exam-date').value,
            time: document.getElementById('exam-time').value,
            notes: document.getElementById('exam-notes').value.trim(),
            createdAt: new Date().toISOString()
        };
        
        if (!examData.name || !examData.date) {
            this.showToast('請填寫考試名稱和日期', 'error');
            return;
        }
        
        this.exams.push(examData);
        this.saveData();
        this.closeModals();
        this.showToast('考試新增成功', 'success');
        
        // 如果在倒數頁面，重新渲染
        if (window.countdownManager) {
            window.countdownManager.renderCountdowns();
        }
    }
    
    // ===================================
    // 科目管理功能
    // ===================================
    
    // 顯示科目模態
    showSubjectModal(stage = '', subject = null) {
        const modal = document.getElementById('subject-modal');
        const form = document.getElementById('subject-form');
        
        if (subject) {
            document.getElementById('subject-name').value = subject.name;
            document.getElementById('subject-stage').value = stage;
            
            // 設定顏色
            const colorRadios = document.querySelectorAll('input[name="subject-color"]');
            colorRadios.forEach(radio => {
                radio.checked = radio.value === subject.color;
            });
        } else {
            form.reset();
            // 預設第一個顏色
            document.querySelector('input[name="subject-color"]').checked = true;
        }
        
        modal.classList.add('show');
        document.getElementById('subject-name').focus();
    }
    
    // 處理科目提交
    handleSubjectSubmit(e) {
        e.preventDefault();
        
        const name = document.getElementById('subject-name').value.trim();
        const stage = document.getElementById('subject-stage').value;
        const color = document.querySelector('input[name="subject-color"]:checked').value;
        
        if (!name || !stage) {
            this.showToast('請填寫科目名稱和適用階段', 'error');
            return;
        }
        
        // 檢查是否已存在
        if (this.subjects[stage] && this.subjects[stage].find(s => s.name === name)) {
            this.showToast('此科目已存在', 'error');
            return;
        }
        
        // 初始化階段科目陣列
        if (!this.subjects[stage]) {
            this.subjects[stage] = [];
        }
        
        this.subjects[stage].push({ name, color });
        this.saveData();
        this.closeModals();
        this.renderSubjects();
        this.showToast('科目新增成功', 'success');
    }
    
    // 渲染科目
    renderSubjects() {
        const container = document.getElementById('subject-list');
        const allStages = Object.keys(this.subjects);
        
        if (allStages.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-book"></i>
                    <h3>還沒有科目</h3>
                    <p>點擊「新增科目」開始建立科目</p>
                </div>
            `;
            return;
        }
        
        const subjectsHtml = allStages.map(stage => {
            const subjects = this.subjects[stage];
            return `
                <div class="stage-section">
                    <h3 class="stage-title">
                        <i class="fas fa-graduation-cap"></i>
                        ${stage}
                        <span class="subject-count">(${subjects.length} 科目)</span>
                    </h3>
                    <div class="stage-subjects">
                        ${subjects.map(subject => this.createSubjectCard(stage, subject)).join('')}
                    </div>
                </div>
            `;
        }).join('');
        
        container.innerHTML = subjectsHtml;
    }
    
    // 建立科目卡片
    createSubjectCard(stage, subject) {
        const taskCount = this.tasks.filter(t => t.stage === stage && t.subject === subject.name).length;
        
        return `
            <div class="subject-card">
                <div class="subject-color" style="background-color: ${subject.color}"></div>
                <div class="subject-header">
                    <div>
                        <div class="subject-name">${subject.name}</div>
                        <div class="subject-stage">${stage}</div>
                    </div>
                    <div class="subject-actions">
                        <button class="icon-btn" onclick="app.editSubject('${stage}', '${subject.name}')" title="編輯">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="icon-btn" onclick="app.deleteSubject('${stage}', '${subject.name}')" title="刪除">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="subject-stats">
                    <span class="subject-task-count">
                        <i class="fas fa-tasks"></i>
                        ${taskCount} 個任務
                    </span>
                </div>
            </div>
        `;
    }
    
    // 編輯科目
    editSubject(stage, subjectName) {
        const subject = this.subjects[stage].find(s => s.name === subjectName);
        if (subject) {
            this.showSubjectModal(stage, subject);
        }
    }
    
    // 刪除科目
    deleteSubject(stage, subjectName) {
        const taskCount = this.tasks.filter(t => t.stage === stage && t.subject === subjectName).length;
        
        if (taskCount > 0) {
            this.showConfirm(
                '確認刪除科目',
                `此科目有 ${taskCount} 個相關任務，刪除科目會同時刪除這些任務。您確定要繼續嗎？`,
                () => {
                    // 刪除相關任務
                    this.tasks = this.tasks.filter(t => !(t.stage === stage && t.subject === subjectName));
                    // 刪除科目
                    this.subjects[stage] = this.subjects[stage].filter(s => s.name !== subjectName);
                    this.saveData();
                    this.renderSubjects();
                    this.renderTasks();
                    this.updateStatistics();
                    this.showToast('科目及相關任務已刪除', 'success');
                }
            );
        } else {
            this.showConfirm(
                '確認刪除科目',
                '您確定要刪除此科目嗎？',
                () => {
                    this.subjects[stage] = this.subjects[stage].filter(s => s.name !== subjectName);
                    this.saveData();
                    this.renderSubjects();
                    this.showToast('科目已刪除', 'success');
                }
            );
        }
    }
    
    // ===================================
    // 統計功能
    // ===================================
    
    // 渲染統計頁面
    renderStatistics() {
        if (window.chartManager) {
            window.chartManager.updateAllCharts();
        }
        this.renderMonthlyReport();
    }
    
    // 渲染月報表
    renderMonthlyReport() {
        const container = document.getElementById('monthly-report');
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        
        // 計算本月統計
        const monthlyTasks = this.tasks.filter(task => {
            if (!task.createdAt) return false;
            const taskDate = new Date(task.createdAt);
            return taskDate.getMonth() === currentMonth && taskDate.getFullYear() === currentYear;
        });
        
        const completedThisMonth = monthlyTasks.filter(t => t.status === 'completed').length;
        const totalHoursThisMonth = monthlyTasks.reduce((sum, t) => sum + (t.hours || 0), 0);
        const completionRate = monthlyTasks.length > 0 ? (completedThisMonth / monthlyTasks.length * 100).toFixed(1) : 0;
        
        container.innerHTML = `
            <div class="monthly-stats">
                <div class="monthly-stat-item">
                    <h4>本月新增任務</h4>
                    <div class="stat-value">${monthlyTasks.length}</div>
                </div>
                <div class="monthly-stat-item">
                    <h4>本月完成任務</h4>
                    <div class="stat-value">${completedThisMonth}</div>
                </div>
                <div class="monthly-stat-item">
                    <h4>本月學習時數</h4>
                    <div class="stat-value">${totalHoursThisMonth.toFixed(1)} 小時</div>
                </div>
                <div class="monthly-stat-item">
                    <h4>本月完成率</h4>
                    <div class="stat-value">${completionRate}%</div>
                </div>
            </div>
            
            <div class="monthly-subjects">
                <h4>本月各科目統計</h4>
                ${this.renderSubjectStats(monthlyTasks)}
            </div>
        `;
    }
    
    // 渲染科目統計
    renderSubjectStats(tasks) {
        const subjectStats = {};
        
        tasks.forEach(task => {
            const key = `${task.stage}-${task.subject}`;
            if (!subjectStats[key]) {
                subjectStats[key] = {
                    stage: task.stage,
                    subject: task.subject,
                    total: 0,
                    completed: 0,
                    hours: 0
                };
            }
            subjectStats[key].total++;
            subjectStats[key].hours += task.hours || 0;
            if (task.status === 'completed') {
                subjectStats[key].completed++;
            }
        });
        
        const sortedStats = Object.values(subjectStats).sort((a, b) => b.hours - a.hours);
        
        if (sortedStats.length === 0) {
            return '<p class="no-data">本月還沒有任務資料</p>';
        }
        
        return `
            <div class="subject-stats-list">
                ${sortedStats.map(stat => `
                    <div class="subject-stat-item">
                        <div class="subject-info">
                            <span class="subject-name" style="color: ${this.getSubjectColor(stat.stage, stat.subject)}">
                                ${stat.subject}
                            </span>
                            <span class="subject-stage">${stat.stage}</span>
                        </div>
                        <div class="subject-numbers">
                            <span class="stat-tasks">${stat.completed}/${stat.total} 完成</span>
                            <span class="stat-hours">${stat.hours.toFixed(1)} 小時</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    // ===================================
    // 設定功能
    // ===================================
    
    // 渲染設定頁面
    renderSettings() {
        this.updateSettingsForm();
    }
    
    // 更新設定表單
    updateSettingsForm() {
        document.getElementById('user-name').value = this.settings.userName || '';
        document.getElementById('target-school').value = this.settings.targetSchool || '';
        document.getElementById('main-track').value = this.settings.mainTrack || '';
        
        // 更新主題選項
        document.querySelector(`input[name="theme"][value="${this.settings.theme}"]`).checked = true;
        
        // 更新字體大小選項
        document.getElementById('font-size').value = this.settings.fontSize;
    }
    
    // 更新用戶資料
    updateUserProfile() {
        this.settings.userName = document.getElementById('user-name').value;
        this.settings.targetSchool = document.getElementById('target-school').value;
        this.settings.mainTrack = document.getElementById('main-track').value;
        this.saveData();
    }
    
    // ===================================
    // 資料匯入匯出
    // ===================================
    
    // 匯出資料
    exportData() {
        const data = {
            tasks: this.tasks,
            subjects: this.subjects,
            exams: this.exams,
            settings: this.settings,
            exportDate: new Date().toISOString(),
            version: '4.0.0'
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `study-planner-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showToast('資料匯出成功', 'success');
    }
    
    // 匯入資料
    importData(file) {
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                // 驗證資料格式
                if (!data.tasks || !data.subjects || !data.settings) {
                    throw new Error('資料格式不正確');
                }
                
                this.showConfirm(
                    '確認匯入資料',
                    '匯入會覆蓋現有所有資料，您確定要繼續嗎？',
                    () => {
                        this.tasks = data.tasks || [];
                        this.subjects = data.subjects || {};
                        this.exams = data.exams || [];
                        this.settings = { ...this.getDefaultSettings(), ...data.settings };
                        
                        this.saveData();
                        this.applySettings();
                        this.renderDashboard();
                        this.renderTasks();
                        this.renderSubjects();
                        this.updateStatistics();
                        
                        this.showToast('資料匯入成功', 'success');
                    }
                );
            } catch (error) {
                console.error('匯入失敗:', error);
                this.showToast('資料匯入失敗：格式不正確', 'error');
            }
        };
        reader.readAsText(file);
    }
    
    // 確認重置資料
    confirmResetData() {
        this.showConfirm(
            '確認重置',
            '這會刪除所有資料並恢復預設值，此操作無法復原。您確定要繼續嗎？',
            () => {
                localStorage.clear();
                location.reload();
            }
        );
    }
}

// ===================================
// 應用程式初始化
// ===================================

// 測試 Chart.js 是否正確載入並渲染圖表
function renderTestChart() {
    const testChartElement = document.getElementById('test-chart');
    if (!testChartElement) {
        console.warn('測試圖表元素不存在');
        return;
    }
    const ctx = testChartElement.getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
            datasets: [{
                label: '# of Votes',
                data: [12, 19, 3, 5, 2, 3],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                    'rgba(255, 159, 64, 0.2)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// 測試模態視窗功能
function testModals() {
    if (!window.app) {
        console.warn('應用程式尚未初始化，無法執行模態視窗測試');
        return;
    }
    
    console.log('開始測試模態視窗功能...');

    try {
        // 測試新增任務模態視窗
        const addTaskBtn = document.getElementById('add-task-btn');
        if (addTaskBtn) {
            addTaskBtn.click();
            console.log('✓ 新增任務模態視窗可以開啟');
            const closeBtn = document.querySelector('#task-modal .close-btn');
            if (closeBtn) closeBtn.click();
        }

        // 測試新增考試模態視窗
        const addExamBtn = document.getElementById('add-exam-btn');
        if (addExamBtn) {
            addExamBtn.click();
            console.log('✓ 新增考試模態視窗可以開啟');
            const closeBtn = document.querySelector('#exam-modal .close-btn');
            if (closeBtn) closeBtn.click();
        }

        // 測試新增科目模態視窗
        const addSubjectBtn = document.getElementById('add-subject-btn');
        if (addSubjectBtn) {
            addSubjectBtn.click();
            console.log('✓ 新增科目模態視窗可以開啟');
            const closeBtn = document.querySelector('#subject-modal .close-btn');
            if (closeBtn) closeBtn.click();
        }

        console.log('模態視窗功能測試完成！');
    } catch (error) {
        console.error('模態視窗測試過程中出現錯誤:', error);
    }
}

// 防止意外離開頁面
window.addEventListener('beforeunload', (e) => {
    if (window.app && window.app.tasks.length > 0) {
        e.preventDefault();
        e.returnValue = '';
    }
});