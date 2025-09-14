class SchoolManager {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.showCompleted = true;
        this.classNames = {
            class1: 'Math',
            class2: 'Science', 
            class3: 'History',
            class4: 'English',
            class5: 'Art'
        };
        
        this.init();
    }

    init() {
        this.loadData();
        this.setupEventListeners();
        this.updateClassNames();
        this.renderTasks();
        this.updateStats();
    }

    setupEventListeners() {
        // Navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setActiveFilter(e.target.closest('.nav-btn').dataset.class);
            });
        });

        // Task form
        document.getElementById('taskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });

        // Class name editor
        document.getElementById('saveClassNames').addEventListener('click', () => {
            this.saveClassNames();
        });

        // Sort and filter controls
        document.getElementById('sortBy').addEventListener('change', () => {
            this.renderTasks();
        });

        document.getElementById('toggleCompleted').addEventListener('click', () => {
            this.toggleCompletedTasks();
        });

        // Modal controls
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('cancelEdit').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('editTaskForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveEditedTask();
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('taskModal');
            if (e.target === modal) {
                this.closeModal();
            }
        });
    }

    addTask() {
        const title = document.getElementById('taskTitle').value.trim();
        const className = document.getElementById('taskClass').value;
        const dueDate = document.getElementById('taskDueDate').value;
        const priority = document.getElementById('taskPriority').value;
        const description = document.getElementById('taskDescription').value.trim();

        if (!title || !className || !dueDate) {
            alert('Please fill in all required fields');
            return;
        }

        const task = {
            id: Date.now().toString(),
            title,
            class: className,
            dueDate,
            priority,
            description,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.push(task);
        this.saveData();
        this.renderTasks();
        this.updateStats();
        
        // Reset form
        document.getElementById('taskForm').reset();
        
        // Show success message
        this.showNotification('Assignment added successfully!', 'success');
    }

    editTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;

        // Populate edit form
        document.getElementById('editTaskId').value = task.id;
        document.getElementById('editTaskTitle').value = task.title;
        document.getElementById('editTaskClass').value = task.class;
        document.getElementById('editTaskDueDate').value = task.dueDate;
        document.getElementById('editTaskPriority').value = task.priority;
        document.getElementById('editTaskDescription').value = task.description;

        // Update class options in edit form
        this.updateSelectOptions('editTaskClass');

        // Show modal
        document.getElementById('taskModal').style.display = 'block';
    }

    saveEditedTask() {
        const taskId = document.getElementById('editTaskId').value;
        const task = this.tasks.find(t => t.id === taskId);
        
        if (!task) return;

        task.title = document.getElementById('editTaskTitle').value.trim();
        task.class = document.getElementById('editTaskClass').value;
        task.dueDate = document.getElementById('editTaskDueDate').value;
        task.priority = document.getElementById('editTaskPriority').value;
        task.description = document.getElementById('editTaskDescription').value.trim();

        this.saveData();
        this.renderTasks();
        this.updateStats();
        this.closeModal();
        
        this.showNotification('Assignment updated successfully!', 'success');
    }

    deleteTask(taskId) {
        if (confirm('Are you sure you want to delete this assignment?')) {
            this.tasks = this.tasks.filter(t => t.id !== taskId);
            this.saveData();
            this.renderTasks();
            this.updateStats();
            this.showNotification('Assignment deleted successfully!', 'success');
        }
    }

    toggleTaskComplete(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.saveData();
            this.renderTasks();
            this.updateStats();
            
            const message = task.completed ? 'Assignment marked as completed!' : 'Assignment marked as pending!';
            this.showNotification(message, 'success');
        }
    }

    setActiveFilter(filter) {
        this.currentFilter = filter;
        
        // Update active button
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-class="${filter}"]`).classList.add('active');
        
        // Update section title
        const sectionTitle = document.getElementById('sectionTitle');
        if (filter === 'all') {
            sectionTitle.textContent = 'All Assignments';
        } else {
            sectionTitle.textContent = `${this.classNames[filter]} Assignments`;
        }
        
        this.renderTasks();
    }

    toggleCompletedTasks() {
        this.showCompleted = !this.showCompleted;
        const btn = document.getElementById('toggleCompleted');
        
        if (this.showCompleted) {
            btn.innerHTML = '<i class="fas fa-eye"></i> Hide Completed';
        } else {
            btn.innerHTML = '<i class="fas fa-eye-slash"></i> Show Completed';
        }
        
        this.renderTasks();
    }

    saveClassNames() {
        for (let i = 1; i <= 5; i++) {
            const input = document.getElementById(`className${i}`);
            const newName = input.value.trim() || `Class ${i}`;
            this.classNames[`class${i}`] = newName;
        }
        
        this.updateClassNames();
        this.saveData();
        this.showNotification('Class names updated successfully!', 'success');
    }

    updateClassNames() {
        // Update navigation buttons
        document.querySelectorAll('.class-name').forEach(span => {
            const classKey = span.dataset.class;
            span.textContent = this.classNames[classKey];
        });

        // Update select options
        this.updateSelectOptions('taskClass');
        this.updateSelectOptions('editTaskClass');

        // Update input values
        for (let i = 1; i <= 5; i++) {
            const input = document.getElementById(`className${i}`);
            if (input) {
                input.value = this.classNames[`class${i}`];
            }
        }
    }

    updateSelectOptions(selectId) {
        const select = document.getElementById(selectId);
        const options = select.querySelectorAll('option[value^="class"]');
        
        options.forEach(option => {
            const classKey = option.value;
            if (this.classNames[classKey]) {
                option.textContent = this.classNames[classKey];
            }
        });
    }

    renderTasks() {
        const tasksList = document.getElementById('tasksList');
        const emptyState = document.getElementById('emptyState');
        
        let filteredTasks = this.getFilteredTasks();
        
        if (filteredTasks.length === 0) {
            tasksList.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }
        
        tasksList.style.display = 'block';
        emptyState.style.display = 'none';
        
        // Sort tasks
        filteredTasks = this.sortTasks(filteredTasks);
        
        tasksList.innerHTML = filteredTasks.map(task => this.createTaskHTML(task)).join('');
    }

    getFilteredTasks() {
        let filtered = this.tasks;
        
        // Filter by class
        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(task => task.class === this.currentFilter);
        }
        
        // Filter by completion status
        if (!this.showCompleted) {
            filtered = filtered.filter(task => !task.completed);
        }
        
        return filtered;
    }

    sortTasks(tasks) {
        const sortBy = document.getElementById('sortBy').value;
        
        return tasks.sort((a, b) => {
            switch (sortBy) {
                case 'dueDate':
                    return new Date(a.dueDate) - new Date(b.dueDate);
                case 'priority':
                    const priorityOrder = { high: 3, medium: 2, low: 1 };
                    return priorityOrder[b.priority] - priorityOrder[a.priority];
                case 'class':
                    return a.class.localeCompare(b.class);
                case 'created':
                    return new Date(b.createdAt) - new Date(a.createdAt);
                default:
                    return 0;
            }
        });
    }

    createTaskHTML(task) {
        const dueDate = new Date(task.dueDate);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        let dueDateClass = '';
        let dueDateText = dueDate.toLocaleDateString();
        
        if (dueDate < today) {
            dueDateClass = 'due-overdue';
            dueDateText += ' (Overdue)';
        } else if (dueDate.toDateString() === today.toDateString()) {
            dueDateClass = 'due-today';
            dueDateText = 'Today';
        } else if (dueDate.toDateString() === tomorrow.toDateString()) {
            dueDateClass = 'due-soon';
            dueDateText = 'Tomorrow';
        }

        return `
            <div class="task-item ${task.completed ? 'completed' : ''} ${dueDateClass}">
                <div class="task-header">
                    <div>
                        <div class="task-title">${task.title}</div>
                        <span class="task-class">${this.classNames[task.class]}</span>
                    </div>
                </div>
                
                <div class="task-meta">
                    <div class="task-due">
                        <i class="fas fa-calendar"></i>
                        <span>${dueDateText}</span>
                    </div>
                    <span class="task-priority priority-${task.priority}">
                        ${task.priority} priority
                    </span>
                </div>
                
                ${task.description ? `<div class="task-description">${task.description}</div>` : ''}
                
                <div class="task-actions">
                    <button class="btn ${task.completed ? 'btn-secondary' : 'btn-primary'}" 
                            onclick="schoolManager.toggleTaskComplete('${task.id}')">
                        <i class="fas fa-${task.completed ? 'undo' : 'check'}"></i>
                        ${task.completed ? 'Mark Pending' : 'Mark Complete'}
                    </button>
                    <button class="btn btn-secondary" onclick="schoolManager.editTask('${task.id}')">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-danger" onclick="schoolManager.deleteTask('${task.id}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
    }

    updateStats() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(t => t.completed).length;
        const pendingTasks = totalTasks - completedTasks;
        
        document.getElementById('totalTasks').textContent = totalTasks;
        document.getElementById('completedTasks').textContent = completedTasks;
        document.getElementById('pendingTasks').textContent = pendingTasks;
    }

    closeModal() {
        document.getElementById('taskModal').style.display = 'none';
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#48bb78' : '#667eea'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1001;
            animation: slideInRight 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    saveData() {
        const data = {
            tasks: this.tasks,
            classNames: this.classNames
        };
        localStorage.setItem('schoolManagerData', JSON.stringify(data));
    }

    loadData() {
        const saved = localStorage.getItem('schoolManagerData');
        if (saved) {
            const data = JSON.parse(saved);
            this.tasks = data.tasks || [];
            this.classNames = { ...this.classNames, ...data.classNames };
        }
    }
}

// Add notification animations to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app
const schoolManager = new SchoolManager();
