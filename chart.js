// ===================================
// 圖表統計管理器
// ===================================

class ChartManager {
    constructor(app) {
        this.app = app;
        this.charts = {};
        this.colors = [
            '#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', 
            '#1abc9c', '#34495e', '#e67e22', '#95a5a6', '#16a085'
        ];
        this.init();
    }

    init() {
        // 等待 Chart.js 載入完成
        if (typeof Chart !== 'undefined') {
            this.setupCharts();
        } else {
            setTimeout(() => this.init(), 100);
        }
    }

    setupCharts() {
        // 設定 Chart.js 全域設定
        Chart.defaults.font.family = "'Noto Sans TC', sans-serif";
        Chart.defaults.font.size = 12;
        Chart.defaults.responsive = true;
        Chart.defaults.maintainAspectRatio = false;
        
        // 初始化所有圖表
        this.initCompletionTrendChart();
        this.initSubjectTimeChart();
        this.initWeeklyStatsChart();
        
        // 更新圖表資料
        this.updateAllCharts();
    }

    // ===================================
    // 完成率趨勢圖
    // ===================================

    initCompletionTrendChart() {
        const ctx = document.getElementById('completion-trend-chart');
        if (!ctx) return;

        this.charts.completionTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: '完成率 (%)',
                    data: [],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#3498db',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                plugins: {
                    title: {
                        display: true,
                        text: '過去 30 天完成率趨勢',
                        font: {
                            size: 16,
                            weight: 'bold'
                        }
                    },
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: '#3498db',
                        borderWidth: 1,
                        callbacks: {
                            label: function(context) {
                                return `完成率: ${context.parsed.y.toFixed(1)}%`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        display: true,
                        title: {
                            display: true,
                            text: '日期'
                        },
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        display: true,
                        title: {
                            display: true,
                            text: '完成率 (%)'
                        },
                        min: 0,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    updateCompletionTrendChart() {
        if (!this.charts.completionTrend) return;

        const data = this.getCompletionTrendData();
        this.charts.completionTrend.data.labels = data.labels;
        this.charts.completionTrend.data.datasets[0].data = data.data;
        this.charts.completionTrend.update('none');
    }

    getCompletionTrendData() {
        const labels = [];
        const data = [];
        const now = new Date();

        // 取得過去 30 天的資料
        for (let i = 29; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            
            // 計算該日期前的累積任務和完成任務
            const tasksBeforeDate = this.app.tasks.filter(task => 
                new Date(task.createdAt) <= date
            );
            const completedBeforeDate = tasksBeforeDate.filter(task =>
                task.status === 'completed' && 
                new Date(task.completedAt || task.updatedAt) <= date
            );

            const completionRate = tasksBeforeDate.length > 0 
                ? (completedBeforeDate.length / tasksBeforeDate.length) * 100 
                : 0;

            labels.push(date.toLocaleDateString('zh-TW', { month: 'short', day: 'numeric' }));
            data.push(completionRate);
        }

        return { labels, data };
    }

    // ===================================
    // 科目時間分配圓餅圖
    // ===================================

    initSubjectTimeChart() {
        const ctx = document.getElementById('subject-time-chart');
        if (!ctx) return;

        this.charts.subjectTime = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: [],
                datasets: [{
                    data: [],
                    backgroundColor: [],
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: '各科目時間分配',
                        font: {
                            size: 16,
                            weight: 'bold'
                        }
                    },
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${value} 小時 (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '60%',
                elements: {
                    arc: {
                        borderWidth: 2
                    }
                }
            }
        });
    }

    updateSubjectTimeChart() {
        if (!this.charts.subjectTime) return;

        const data = this.getSubjectTimeData();
        this.charts.subjectTime.data.labels = data.labels;
        this.charts.subjectTime.data.datasets[0].data = data.data;
        this.charts.subjectTime.data.datasets[0].backgroundColor = data.colors;
        this.charts.subjectTime.update('none');
    }

    getSubjectTimeData() {
        const subjectTime = {};
        
        this.app.tasks.forEach(task => {
            const key = `${task.stage} - ${task.subject}`;
            if (!subjectTime[key]) {
                subjectTime[key] = {
                    hours: 0,
                    color: this.app.getSubjectColor(task.stage, task.subject)
                };
            }
            subjectTime[key].hours += task.hours || 0;
        });

        // 排序並取前10名
        const sorted = Object.entries(subjectTime)
            .sort(([,a], [,b]) => b.hours - a.hours)
            .slice(0, 10);

        const labels = sorted.map(([key]) => key);
        const data = sorted.map(([,value]) => value.hours);
        const colors = sorted.map(([,value]) => value.color);

        return { labels, data, colors };
    }

    // ===================================
    // 週學習統計長條圖
    // ===================================

    initWeeklyStatsChart() {
        const ctx = document.getElementById('weekly-stats-chart');
        if (!ctx) return;

        this.charts.weeklyStats = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['週一', '週二', '週三', '週四', '週五', '週六', '週日'],
                datasets: [
                    {
                        label: '新增任務',
                        data: [],
                        backgroundColor: 'rgba(52, 152, 219, 0.6)',
                        borderColor: '#3498db',
                        borderWidth: 1
                    },
                    {
                        label: '完成任務',
                        data: [],
                        backgroundColor: 'rgba(46, 204, 113, 0.6)',
                        borderColor: '#2ecc71',
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: '週間學習統計',
                        font: {
                            size: 16,
                            weight: 'bold'
                        }
                    },
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        callbacks: {
                            label: function(context) {
                                return `${context.dataset.label}: ${context.parsed.y} 個`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        display: true,
                        title: {
                            display: true,
                            text: '星期'
                        }
                    },
                    y: {
                        display: true,
                        title: {
                            display: true,
                            text: '任務數量'
                        },
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }

    updateWeeklyStatsChart() {
        if (!this.charts.weeklyStats) return;

        const data = this.getWeeklyStatsData();
        this.charts.weeklyStats.data.datasets[0].data = data.created;
        this.charts.weeklyStats.data.datasets[1].data = data.completed;
        this.charts.weeklyStats.update('none');
    }

    getWeeklyStatsData() {
        const created = new Array(7).fill(0);  // 週一到週日
        const completed = new Array(7).fill(0);
        
        const now = new Date();
        const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

        this.app.tasks.forEach(task => {
            // 統計新增任務
            if (task.createdAt) {
                const createdDate = new Date(task.createdAt);
                if (createdDate >= oneWeekAgo && createdDate <= now) {
                    const dayOfWeek = (createdDate.getDay() + 6) % 7; // 轉換為週一=0的索引
                    created[dayOfWeek]++;
                }
            }

            // 統計完成任務
            if (task.status === 'completed' && task.completedAt) {
                const completedDate = new Date(task.completedAt);
                if (completedDate >= oneWeekAgo && completedDate <= now) {
                    const dayOfWeek = (completedDate.getDay() + 6) % 7; // 轉換為週一=0的索引
                    completed[dayOfWeek]++;
                }
            }
        });

        return { created, completed };
    }

    // ===================================
    // 學習效率分析圖
    // ===================================

    initEfficiencyChart() {
        const ctx = document.getElementById('efficiency-chart');
        if (!ctx) return;

        this.charts.efficiency = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['計畫執行率', '任務完成率', '時間達成率', '重點科目', '學習穩定性', '目標進度'],
                datasets: [{
                    label: '學習效率',
                    data: [],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.2)',
                    borderWidth: 2,
                    pointBackgroundColor: '#3498db',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#3498db'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: '學習效率分析',
                        font: {
                            size: 16,
                            weight: 'bold'
                        }
                    },
                    legend: {
                        display: false
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20,
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    updateEfficiencyChart() {
        if (!this.charts.efficiency) return;

        const data = this.getEfficiencyData();
        this.charts.efficiency.data.datasets[0].data = data;
        this.charts.efficiency.update('none');
    }

    getEfficiencyData() {
        const totalTasks = this.app.tasks.length;
        const completedTasks = this.app.tasks.filter(t => t.status === 'completed').length;
        const inProgressTasks = this.app.tasks.filter(t => t.status === 'in-progress').length;
        const priorityTasks = this.app.tasks.filter(t => t.priority).length;
        const completedPriorityTasks = this.app.tasks.filter(t => t.priority && t.status === 'completed').length;

        return [
            totalTasks > 0 ? (inProgressTasks / totalTasks) * 100 : 0,  // 計畫執行率
            totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0,    // 任務完成率
            this.getTimeAchievementRate(),                                // 時間達成率
            priorityTasks > 0 ? (completedPriorityTasks / priorityTasks) * 100 : 0, // 重點科目
            this.getStabilityRate(),                                      // 學習穩定性
            this.getProgressRate()                                        // 目標進度
        ];
    }

    getTimeAchievementRate() {
        const tasksWithTime = this.app.tasks.filter(t => t.hours > 0);
        if (tasksWithTime.length === 0) return 0;

        const completedWithTime = tasksWithTime.filter(t => t.status === 'completed');
        return (completedWithTime.length / tasksWithTime.length) * 100;
    }

    getStabilityRate() {
        const last7Days = new Array(7).fill(0);
        const now = new Date();

        for (let i = 0; i < 7; i++) {
            const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
            const dayTasks = this.app.tasks.filter(task => {
                if (!task.completedAt) return false;
                const completedDate = new Date(task.completedAt);
                return completedDate.toDateString() === date.toDateString();
            });
            last7Days[i] = dayTasks.length;
        }

        const avg = last7Days.reduce((a, b) => a + b, 0) / 7;
        const variance = last7Days.reduce((acc, val) => acc + Math.pow(val - avg, 2), 0) / 7;
        const stability = Math.max(0, 100 - (Math.sqrt(variance) * 10));

        return stability;
    }

    getProgressRate() {
        const now = new Date();
        const currentMonth = now.getMonth();
        const daysInMonth = new Date(now.getFullYear(), currentMonth + 1, 0).getDate();
        const daysPassed = now.getDate();
        
        const monthProgress = (daysPassed / daysInMonth) * 100;
        
        const monthlyTasks = this.app.tasks.filter(task => {
            if (!task.createdAt) return false;
            const taskDate = new Date(task.createdAt);
            return taskDate.getMonth() === currentMonth;
        });

        const completedMonthlyTasks = monthlyTasks.filter(t => t.status === 'completed');
        const completionProgress = monthlyTasks.length > 0 
            ? (completedMonthlyTasks.length / monthlyTasks.length) * 100 
            : 0;

        return Math.min(completionProgress, monthProgress * 1.2);
    }

    // ===================================
    // 通用功能
    // ===================================

    // 更新所有圖表
    updateAllCharts() {
        this.updateCompletionTrendChart();
        this.updateSubjectTimeChart();
        this.updateWeeklyStatsChart();
        if (this.charts.efficiency) {
            this.updateEfficiencyChart();
        }
    }

    // 重新調整所有圖表大小
    resizeAllCharts() {
        Object.values(this.charts).forEach(chart => {
            if (chart) {
                chart.resize();
            }
        });
    }

    // 匯出圖表為圖片
    exportChart(chartName, filename) {
        const chart = this.charts[chartName];
        if (!chart) return;

        const url = chart.toBase64Image('image/png', 1.0);
        const link = document.createElement('a');
        link.download = filename || `${chartName}-chart.png`;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // 取得統計摘要
    getStatsSummary() {
        const totalTasks = this.app.tasks.length;
        const completedTasks = this.app.tasks.filter(t => t.status === 'completed').length;
        const inProgressTasks = this.app.tasks.filter(t => t.status === 'in-progress').length;
        const totalHours = this.app.tasks.reduce((sum, t) => sum + (t.hours || 0), 0);
        const completedHours = this.app.tasks
            .filter(t => t.status === 'completed')
            .reduce((sum, t) => sum + (t.hours || 0), 0);

        const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
        const avgDailyTasks = this.getAverageDailyTasks();
        const mostActiveDay = this.getMostActiveDay();
        const topSubject = this.getTopSubject();

        return {
            totalTasks,
            completedTasks,
            inProgressTasks,
            totalHours: totalHours.toFixed(1),
            completedHours: completedHours.toFixed(1),
            completionRate: completionRate.toFixed(1),
            avgDailyTasks: avgDailyTasks.toFixed(1),
            mostActiveDay,
            topSubject
        };
    }

    getAverageDailyTasks() {
        const days = Math.max(1, Math.ceil((Date.now() - new Date(this.app.tasks[0]?.createdAt || Date.now())) / (1000 * 60 * 60 * 24)));
        return this.app.tasks.length / days;
    }

    getMostActiveDay() {
        const dayCount = new Array(7).fill(0);
        const dayNames = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
        
        this.app.tasks.forEach(task => {
            if (task.completedAt) {
                const day = new Date(task.completedAt).getDay();
                dayCount[day]++;
            }
        });

        const maxIndex = dayCount.indexOf(Math.max(...dayCount));
        return dayNames[maxIndex];
    }

    getTopSubject() {
        const subjectCount = {};
        this.app.tasks
            .filter(t => t.status === 'completed')
            .forEach(task => {
                const key = `${task.stage} - ${task.subject}`;
                subjectCount[key] = (subjectCount[key] || 0) + 1;
            });

        const entries = Object.entries(subjectCount);
        if (entries.length === 0) return '尚無資料';
        
        return entries.sort(([,a], [,b]) => b - a)[0][0];
    }

    // 銷毀所有圖表
    destroyAllCharts() {
        Object.values(this.charts).forEach(chart => {
            if (chart) {
                chart.destroy();
            }
        });
        this.charts = {};
    }
}

// ===================================
// 初始化圖表管理器
// ===================================

// 等待主應用程式載入完成後初始化
document.addEventListener('DOMContentLoaded', () => {
    // 延遲初始化，確保 app 和 Chart.js 已經載入
    setTimeout(() => {
        if (window.app && typeof Chart !== 'undefined') {
            window.chartManager = new ChartManager(window.app);
            
            // 監聽視窗大小變化
            window.addEventListener('resize', () => {
                setTimeout(() => {
                    if (window.chartManager) {
                        window.chartManager.resizeAllCharts();
                    }
                }, 300);
            });
        }
    }, 1500);
});

// 頁面卸載時清理資源
window.addEventListener('beforeunload', () => {
    if (window.chartManager) {
        window.chartManager.destroyAllCharts();
    }
});