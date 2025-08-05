// 历史事件时间线应用
class TimelineApp {
    constructor() {
        this.events = [];
        this.currentEditingId = null;
        this.init();
    }

    init() {
        this.loadEvents();
        this.setupEventListeners();
        this.renderEvents();
    }

    // 设置事件监听器
    setupEventListeners() {
        // 添加事件按钮
        document.getElementById('add-event-btn').addEventListener('click', () => {
            this.openAddEventModal();
        });

        // 模态框关闭按钮
        document.getElementById('close-modal').addEventListener('click', () => {
            this.closeModal('event-modal');
        });

        document.getElementById('close-detail').addEventListener('click', () => {
            this.closeModal('detail-modal');
        });

        document.getElementById('cancel-btn').addEventListener('click', () => {
            this.closeModal('event-modal');
        });

        // 表单提交
        document.getElementById('event-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });

        // 图片预览
        document.getElementById('event-image').addEventListener('change', (e) => {
            this.handleImagePreview(e);
        });

        // 编辑和删除按钮
        document.getElementById('edit-event-btn').addEventListener('click', () => {
            this.editCurrentEvent();
        });

        document.getElementById('delete-event-btn').addEventListener('click', () => {
            this.deleteCurrentEvent();
        });

        // 点击模态框背景关闭
        document.getElementById('event-modal').addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal('event-modal');
            }
        });

        document.getElementById('detail-modal').addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal('detail-modal');
            }
        });

        // ESC键关闭模态框
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal('event-modal');
                this.closeModal('detail-modal');
            }
        });
    }

    // 从本地存储加载事件
    loadEvents() {
        const stored = localStorage.getItem('timeline-events');
        if (stored) {
            this.events = JSON.parse(stored);
        } else {
            // 默认示例数据
            this.events = [
                {
                    id: 'event-1',
                    date: '1969-07-20',
                    title: '人类首次登月',
                    description: '阿波罗11号任务成功，尼尔·阿姆斯特朗成为第一个踏上月球的人类。',
                    category: 'scientific',
                    image: null
                },
                {
                    id: 'event-2',
                    date: '1989-11-09',
                    title: '柏林墙倒塌',
                    description: '德国柏林墙倒塌，标志着冷战时代的结束和德国统一的开始。',
                    category: 'political',
                    image: null
                },
                {
                    id: 'event-3',
                    date: '2001-09-11',
                    title: '911恐怖袭击',
                    description: '美国纽约世贸中心和华盛顿五角大楼遭受恐怖袭击，改变了世界格局。',
                    category: 'political',
                    image: null
                }
            ];
            this.saveEvents();
        }
    }

    // 保存事件到本地存储
    saveEvents() {
        localStorage.setItem('timeline-events', JSON.stringify(this.events));
    }

    // 渲染事件列表
    renderEvents() {
        const container = document.getElementById('events-container');
        
        if (this.events.length === 0) {
            container.innerHTML = this.getEmptyStateHTML();
            return;
        }

        // 按日期排序
        const sortedEvents = [...this.events].sort((a, b) => new Date(a.date) - new Date(b.date));
        
        container.innerHTML = sortedEvents.map(event => this.createEventHTML(event)).join('');

        // 添加点击事件监听器
        container.querySelectorAll('.event-item').forEach(item => {
            item.addEventListener('click', () => {
                const eventId = item.dataset.eventId;
                this.showEventDetail(eventId);
            });
        });
    }

    // 创建事件HTML
    createEventHTML(event) {
        const date = new Date(event.date);
        const formattedDate = date.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const imageHTML = event.image ? 
            `<img src="${event.image}" alt="${event.title}" class="event-image">` : '';

        return `
            <div class="event-item" data-event-id="${event.id}">
                <div class="event-dot"></div>
                <div class="event-date">${formattedDate}</div>
                <div class="event-content">
                    <h3 class="event-title">${event.title}</h3>
                    <p class="event-description">${event.description}</p>
                    <div class="event-meta">
                        <span class="event-category category-${event.category}">
                            ${this.getCategoryLabel(event.category)}
                        </span>
                        ${imageHTML}
                    </div>
                </div>
            </div>
        `;
    }

    // 获取分类标签
    getCategoryLabel(category) {
        const labels = {
            political: '政治',
            cultural: '文化',
            scientific: '科学',
            social: '社会',
            economic: '经济',
            other: '其他'
        };
        return labels[category] || '其他';
    }

    // 空状态HTML
    getEmptyStateHTML() {
        return `
            <div class="empty-state">
                <i class="fas fa-clock"></i>
                <h3>还没有历史事件</h3>
                <p>点击右下角的加号按钮开始记录您的第一个历史事件</p>
            </div>
        `;
    }

    // 打开添加事件模态框
    openAddEventModal() {
        this.currentEditingId = null;
        this.resetForm();
        document.getElementById('modal-title').textContent = '添加历史事件';
        this.showModal('event-modal');
    }

    // 显示事件详情
    showEventDetail(eventId) {
        const event = this.events.find(e => e.id === eventId);
        if (!event) return;

        this.currentEditingId = eventId;

        // 设置详情内容
        document.getElementById('detail-title').textContent = event.title;
        
        const date = new Date(event.date);
        document.getElementById('detail-date').textContent = date.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
        });

        document.getElementById('detail-description').textContent = event.description;

        // 设置图片
        const imageContainer = document.getElementById('detail-image');
        if (event.image) {
            imageContainer.innerHTML = `<img src="${event.image}" alt="${event.title}">`;
        } else {
            imageContainer.innerHTML = '';
        }

        // 设置分类
        document.getElementById('detail-category').innerHTML = `
            <span>分类：</span>
            <span class="event-category category-${event.category}">
                ${this.getCategoryLabel(event.category)}
            </span>
        `;

        this.showModal('detail-modal');
    }

    // 编辑当前事件
    editCurrentEvent() {
        if (!this.currentEditingId) return;

        const event = this.events.find(e => e.id === this.currentEditingId);
        if (!event) return;

        // 填充表单
        document.getElementById('event-date').value = event.date;
        document.getElementById('event-title').value = event.title;
        document.getElementById('event-description').value = event.description;
        document.getElementById('event-category').value = event.category;

        // 显示当前图片
        const previewContainer = document.getElementById('image-preview');
        if (event.image) {
            previewContainer.innerHTML = `<img src="${event.image}" alt="预览">`;
        } else {
            previewContainer.innerHTML = '';
        }

        document.getElementById('modal-title').textContent = '编辑历史事件';
        this.closeModal('detail-modal');
        this.showModal('event-modal');
    }

    // 删除当前事件
    deleteCurrentEvent() {
        if (!this.currentEditingId) return;

        if (confirm('确定要删除这个历史事件吗？此操作无法撤销。')) {
            this.events = this.events.filter(e => e.id !== this.currentEditingId);
            this.saveEvents();
            this.renderEvents();
            this.closeModal('detail-modal');
            this.currentEditingId = null;
        }
    }

    // 处理表单提交
    handleFormSubmit() {
        const formData = new FormData(document.getElementById('event-form'));
        const eventData = {
            date: formData.get('date'),
            title: formData.get('title'),
            description: formData.get('description'),
            category: formData.get('category'),
            image: this.currentImageData
        };

        // 验证必填字段
        if (!eventData.date || !eventData.title) {
            alert('请填写日期和事件名称');
            return;
        }

        if (this.currentEditingId) {
            // 编辑现有事件
            const eventIndex = this.events.findIndex(e => e.id === this.currentEditingId);
            if (eventIndex !== -1) {
                this.events[eventIndex] = {
                    ...this.events[eventIndex],
                    ...eventData
                };
            }
        } else {
            // 添加新事件
            const newEvent = {
                id: 'event-' + Date.now(),
                ...eventData
            };
            this.events.push(newEvent);
        }

        this.saveEvents();
        this.renderEvents();
        this.closeModal('event-modal');
        this.currentEditingId = null;
        this.currentImageData = null;
    }

    // 处理图片预览
    handleImagePreview(event) {
        const file = event.target.files[0];
        const previewContainer = document.getElementById('image-preview');

        if (file) {
            // 检查文件大小 (限制为5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('图片文件大小不能超过5MB');
                event.target.value = '';
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                this.currentImageData = e.target.result;
                previewContainer.innerHTML = `<img src="${e.target.result}" alt="预览">`;
            };
            reader.readAsDataURL(file);
        } else {
            previewContainer.innerHTML = '';
            this.currentImageData = null;
        }
    }

    // 重置表单
    resetForm() {
        document.getElementById('event-form').reset();
        document.getElementById('image-preview').innerHTML = '';
        this.currentImageData = null;
    }

    // 显示模态框
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // 聚焦到第一个输入框
        if (modalId === 'event-modal') {
            setTimeout(() => {
                document.getElementById('event-date').focus();
            }, 100);
        }
    }

    // 关闭模态框
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.remove('show');
        document.body.style.overflow = '';
        
        if (modalId === 'event-modal') {
            this.resetForm();
            this.currentEditingId = null;
        }
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new TimelineApp();
});

// 导出历史事件数据
function exportEvents() {
    const app = window.timelineApp;
    if (app && app.events.length > 0) {
        const dataStr = JSON.stringify(app.events, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = 'timeline-events.json';
        link.click();
    }
}

// 导入历史事件数据
function importEvents(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const events = JSON.parse(e.target.result);
            if (Array.isArray(events)) {
                const app = window.timelineApp;
                if (app) {
                    app.events = events;
                    app.saveEvents();
                    app.renderEvents();
                    alert('导入成功！');
                }
            } else {
                alert('文件格式不正确');
            }
        } catch (error) {
            alert('文件解析失败');
        }
    };
    reader.readAsText(file);
}