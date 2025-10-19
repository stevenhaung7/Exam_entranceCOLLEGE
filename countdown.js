// ===================================
// 考試倒數計時管理器
// ===================================

class CountdownManager {
    constructor(app) {
        this.app = app;
        this.countdownIntervals = new Map();
        this.init();
    }

    init() {
        this.renderCountdowns();
        this.setupEventListeners();
        // 每分鐘更新一次倒數計時
        setInterval(() => {
            this.updateAllCountdowns();
        }, 60000);
    }

    setupEventListeners() {
        // 考試表單提交後重新渲染
        document.getElementById('exam-form').addEventListener('submit', () => {
            setTimeout(() => {
                this.renderCountdowns();
            }, 100);
        });
    }

    // 渲染所有倒數計時
    renderCountdowns() {
        const container = document.getElementById('countdown-list');
        const exams = this.app.exams || [];

        // 篩選未來的考試
        const upcomingExams = exams.filter(exam => {
            const examDate = new Date(exam.date + (exam.time ? `T${exam.time}` : 'T09:00'));
            return examDate > new Date();
        }).sort((a, b) => {
            const dateA = new Date(a.date + (a.time ? `T${a.time}` : 'T09:00'));
            const dateB = new Date(b.date + (b.time ? `T${b.time}` : 'T09:00'));
            return dateA - dateB;
        });

        if (upcomingExams.length === 0) {
            container.innerHTML = `
                <div class="countdown-placeholder">
                    <i class="fas fa-calendar-plus"></i>
                    <p>還沒有設定考試日期</p>
                    <p>點擊「新增考試」開始設定您的目標考試</p>
                </div>
            `;
            return;
        }

        container.innerHTML = upcomingExams.map(exam => this.createCountdownCard(exam)).join('');
        this.startCountdowns(upcomingExams);
    }

    // 建立倒數卡片
    createCountdownCard(exam) {
        const examDateTime = new Date(exam.date + (exam.time ? `T${exam.time}` : 'T09:00'));
        const now = new Date();
        const timeDiff = examDateTime - now;

        // 計算剩餘時間
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));

        // 根據剩餘時間決定樣式
        let urgencyClass = '';
        let urgencyIcon = 'fas fa-calendar';
        
        if (days <= 1) {
            urgencyClass = 'urgent-red';
            urgencyIcon = 'fas fa-exclamation-triangle';
        } else if (days <= 7) {
            urgencyClass = 'urgent-orange';
            urgencyIcon = 'fas fa-clock';
        } else if (days <= 30) {
            urgencyClass = 'urgent-yellow';
            urgencyIcon = 'fas fa-calendar-check';
        }

        return `
            <div class="countdown-item ${urgencyClass}" data-exam-id="${exam.id}">
                <div class="countdown-header">
                    <h3>
                        <i class="${urgencyIcon}"></i>
                        ${exam.name}
                    </h3>
                    <div class="exam-actions">
                        <button class="icon-btn" onclick="countdownManager.editExam('${exam.id}')" title="編輯考試">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="icon-btn" onclick="countdownManager.deleteExam('${exam.id}')" title="刪除考試">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                
                <div class="countdown-display">
                    <div class="countdown-time">
                        <div class="time-unit">
                            <span class="time-number" id="days-${exam.id}">${days}</span>
                            <span class="time-label">天</span>
                        </div>
                        <div class="time-separator">:</div>
                        <div class="time-unit">
                            <span class="time-number" id="hours-${exam.id}">${hours.toString().padStart(2, '0')}</span>
                            <span class="time-label">時</span>
                        </div>
                        <div class="time-separator">:</div>
                        <div class="time-unit">
                            <span class="time-number" id="minutes-${exam.id}">${minutes.toString().padStart(2, '0')}</span>
                            <span class="time-label">分</span>
                        </div>
                    </div>
                </div>

                <div class="exam-info">
                    <div class="exam-date">
                        <i class="fas fa-calendar"></i>
                        ${this.formatDate(exam.date)}
                        ${exam.time ? `<i class="fas fa-clock"></i> ${exam.time}` : ''}
                    </div>
                    ${exam.notes ? `<div class="exam-notes">${exam.notes}</div>` : ''}
                </div>

                <div class="countdown-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${this.calculateProgress(exam)}%"></div>
                    </div>
                    <div class="progress-text">
                        ${this.getProgressText(exam)}
                    </div>
                </div>

                ${this.getMotivationalMessage(days)}
            </div>
        `;
    }

    // 啟動倒數計時
    startCountdowns(exams) {
        // 清除現有計時器
        this.countdownIntervals.forEach(interval => clearInterval(interval));
        this.countdownIntervals.clear();

        // 為每個考試啟動計時器
        exams.forEach(exam => {
            const interval = setInterval(() => {
                this.updateCountdown(exam.id);
            }, 1000);
            this.countdownIntervals.set(exam.id, interval);
        });
    }

    // 更新單個倒數計時
    updateCountdown(examId) {
        const exam = this.app.exams.find(e => e.id === examId);
        if (!exam) return;

        const examDateTime = new Date(exam.date + (exam.time ? `T${exam.time}` : 'T09:00'));
        const now = new Date();
        const timeDiff = examDateTime - now;

        if (timeDiff <= 0) {
            // 考試時間到了
            this.handleExamExpired(examId);
            return;
        }

        // 計算剩餘時間
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));

        // 更新顯示
        const daysElement = document.getElementById(`days-${examId}`);
        const hoursElement = document.getElementById(`hours-${examId}`);
        const minutesElement = document.getElementById(`minutes-${examId}`);

        if (daysElement) daysElement.textContent = days;
        if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
        if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');

        // 更新緊急程度樣式
        const cardElement = document.querySelector(`[data-exam-id="${examId}"]`);
        if (cardElement) {
            cardElement.className = `countdown-item ${this.getUrgencyClass(days)}`;
        }
    }

    // 更新所有倒數計時
    updateAllCountdowns() {
        this.app.exams.forEach(exam => {
            this.updateCountdown(exam.id);
        });
    }

    // 處理考試過期
    handleExamExpired(examId) {
        const interval = this.countdownIntervals.get(examId);
        if (interval) {
            clearInterval(interval);
            this.countdownIntervals.delete(examId);
        }

        // 移除過期考試
        this.app.exams = this.app.exams.filter(e => e.id !== examId);
        this.app.saveData();

        // 顯示通知
        this.app.showToast('考試時間已到！', 'info');
        
        // 重新渲染
        this.renderCountdowns();
    }

    // 取得緊急程度樣式
    getUrgencyClass(days) {
        if (days <= 1) return 'urgent-red';
        if (days <= 7) return 'urgent-orange';
        if (days <= 30) return 'urgent-yellow';
        return '';
    }

    // 格式化日期
    formatDate(dateString) {
        const date = new Date(dateString);
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
        };
        return date.toLocaleDateString('zh-TW', options);
    }

    // 計算進度百分比
    calculateProgress(exam) {
        const examDate = new Date(exam.date);
        const createdDate = new Date(exam.createdAt);
        const now = new Date();
        
        const totalTime = examDate - createdDate;
        const elapsedTime = now - createdDate;
        
        return Math.min(100, Math.max(0, (elapsedTime / totalTime) * 100));
    }

    // 取得進度文字
    getProgressText(exam) {
        const examDate = new Date(exam.date);
        const createdDate = new Date(exam.createdAt);
        const now = new Date();
        
        const totalDays = Math.floor((examDate - createdDate) / (1000 * 60 * 60 * 24));
        const elapsedDays = Math.floor((now - createdDate) / (1000 * 60 * 60 * 24));
        const remainingDays = Math.floor((examDate - now) / (1000 * 60 * 60 * 24));
        
        if (totalDays > 0) {
            return `已過 ${elapsedDays} 天，剩餘 ${remainingDays} 天`;
        }
        return '';
    }

    // 取得激勵訊息
    getMotivationalMessage(days) {
        if (days <= 1) {
            return `
                <div class="motivation-message urgent">
                    <i class="fas fa-fire"></i>
                    <span>最後衝刺！加油！</span>
                </div>
            `;
        } else if (days <= 7) {
            return `
                <div class="motivation-message warning">
                    <i class="fas fa-rocket"></i>
                    <span>進入倒數階段，全力以赴！</span>
                </div>
            `;
        } else if (days <= 30) {
            return `
                <div class="motivation-message info">
                    <i class="fas fa-target"></i>
                    <span>目標就在前方，持續努力！</span>
                </div>
            `;
        } else {
            return `
                <div class="motivation-message normal">
                    <i class="fas fa-seedling"></i>
                    <span>穩紮穩打，慢慢準備</span>
                </div>
            `;
        }
    }

    // 編輯考試
    editExam(examId) {
        const exam = this.app.exams.find(e => e.id === examId);
        if (exam) {
            this.app.showExamModal(exam);
        }
    }

    // 刪除考試
    deleteExam(examId) {
        const exam = this.app.exams.find(e => e.id === examId);
        if (exam) {
            this.app.showConfirm(
                '確認刪除考試',
                `您確定要刪除「${exam.name}」考試嗎？`,
                () => {
                    // 清除計時器
                    const interval = this.countdownIntervals.get(examId);
                    if (interval) {
                        clearInterval(interval);
                        this.countdownIntervals.delete(examId);
                    }

                    // 刪除考試資料
                    this.app.exams = this.app.exams.filter(e => e.id !== examId);
                    this.app.saveData();
                    this.renderCountdowns();
                    this.app.showToast('考試已刪除', 'success');
                }
            );
        }
    }

    // 新增考試提醒功能
    checkExamReminders() {
        const now = new Date();
        
        this.app.exams.forEach(exam => {
            const examDateTime = new Date(exam.date + (exam.time ? `T${exam.time}` : 'T09:00'));
            const timeDiff = examDateTime - now;
            const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            
            // 檢查是否需要提醒
            const reminderKey = `reminder_${exam.id}_${days}`;
            const hasShownReminder = localStorage.getItem(reminderKey);
            
            if (!hasShownReminder) {
                let message = '';
                if (days === 30) {
                    message = `距離「${exam.name}」還有 30 天，開始準備吧！`;
                } else if (days === 7) {
                    message = `距離「${exam.name}」還有 7 天，加緊複習！`;
                } else if (days === 1) {
                    message = `「${exam.name}」明天就要考試了，做最後衝刺！`;
                }
                
                if (message) {
                    this.app.showToast(message, 'warning', 5000);
                    localStorage.setItem(reminderKey, 'true');
                }
            }
        });
    }

    // 取得考試統計
    getExamStats() {
        const now = new Date();
        const upcomingExams = this.app.exams.filter(exam => {
            const examDate = new Date(exam.date);
            return examDate > now;
        });

        const nextExam = upcomingExams.sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            return dateA - dateB;
        })[0];

        return {
            totalExams: this.app.exams.length,
            upcomingExams: upcomingExams.length,
            nextExam: nextExam,
            daysToNext: nextExam ? Math.floor((new Date(nextExam.date) - now) / (1000 * 60 * 60 * 24)) : null
        };
    }

    // 清理過期考試
    cleanupExpiredExams() {
        const now = new Date();
        const initialLength = this.app.exams.length;
        
        this.app.exams = this.app.exams.filter(exam => {
            const examDate = new Date(exam.date + (exam.time ? `T${exam.time}` : 'T23:59'));
            return examDate > now;
        });

        if (this.app.exams.length < initialLength) {
            this.app.saveData();
            this.renderCountdowns();
        }
    }

    // 銷毀管理器
    destroy() {
        this.countdownIntervals.forEach(interval => clearInterval(interval));
        this.countdownIntervals.clear();
    }
}

// ===================================
// 考試提醒管理器
// ===================================

class ExamReminderManager {
    constructor(app) {
        this.app = app;
        this.init();
    }

    init() {
        // 每小時檢查一次提醒
        setInterval(() => {
            this.checkReminders();
        }, 3600000); // 1小時

        // 立即檢查一次
        setTimeout(() => {
            this.checkReminders();
        }, 5000);
    }

    checkReminders() {
        if (!this.app.settings.notifications) return;

        const now = new Date();
        
        this.app.exams.forEach(exam => {
            const examDateTime = new Date(exam.date + (exam.time ? `T${exam.time}` : 'T09:00'));
            const timeDiff = examDateTime - now;
            const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
            const hours = Math.floor(timeDiff / (1000 * 60 * 60));

            // 檢查各種提醒條件
            this.checkDayReminder(exam, days);
            this.checkHourReminder(exam, hours);
            this.checkWeeklyReminder(exam, days);
        });
    }

    checkDayReminder(exam, days) {
        const reminderDays = [30, 14, 7, 3, 1];
        
        reminderDays.forEach(reminderDay => {
            if (days === reminderDay) {
                const key = `day_reminder_${exam.id}_${reminderDay}`;
                if (!this.hasShownReminder(key)) {
                    this.showReminder(exam, `距離考試還有 ${reminderDay} 天`, 'warning');
                    this.markReminderShown(key);
                }
            }
        });
    }

    checkHourReminder(exam, hours) {
        const reminderHours = [24, 12, 6, 1];
        
        reminderHours.forEach(reminderHour => {
            if (hours === reminderHour) {
                const key = `hour_reminder_${exam.id}_${reminderHour}`;
                if (!this.hasShownReminder(key)) {
                    this.showReminder(exam, `距離考試還有 ${reminderHour} 小時`, 'error');
                    this.markReminderShown(key);
                }
            }
        });
    }

    checkWeeklyReminder(exam, days) {
        const weekDay = new Date().getDay();
        
        // 每週日提醒
        if (weekDay === 0 && days > 0 && days <= 90) {
            const key = `weekly_reminder_${exam.id}_${Math.floor(days / 7)}`;
            if (!this.hasShownReminder(key)) {
                this.showReminder(exam, `本週複習提醒：距離考試還有 ${days} 天`, 'info');
                this.markReminderShown(key);
            }
        }
    }

    showReminder(exam, message, type) {
        this.app.showToast(`【${exam.name}】${message}`, type, 6000);
        
        // 如果支援瀏覽器通知
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(`升學讀書計畫 - ${exam.name}`, {
                body: message,
                icon: '/favicon.ico'
            });
        }
    }

    hasShownReminder(key) {
        const today = new Date().toDateString();
        const reminderData = localStorage.getItem(key);
        
        if (reminderData) {
            const data = JSON.parse(reminderData);
            return data.date === today;
        }
        
        return false;
    }

    markReminderShown(key) {
        const today = new Date().toDateString();
        localStorage.setItem(key, JSON.stringify({
            date: today,
            timestamp: Date.now()
        }));
    }

    // 請求通知權限
    async requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            const permission = await Notification.requestPermission();
            return permission === 'granted';
        }
        return false;
    }
}

// ===================================
// 初始化倒數計時管理器
// ===================================

// 等待主應用程式載入完成後初始化
document.addEventListener('DOMContentLoaded', () => {
    // 延遲初始化，確保 app 已經載入
    setTimeout(() => {
        if (window.app) {
            window.countdownManager = new CountdownManager(window.app);
            window.reminderManager = new ExamReminderManager(window.app);
        }
    }, 1000);
});

// 頁面卸載時清理資源
window.addEventListener('beforeunload', () => {
    if (window.countdownManager) {
        window.countdownManager.destroy();
    }
});