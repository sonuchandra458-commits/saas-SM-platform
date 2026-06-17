
    
        // Sample Data
        const subscriptions = [
            { id: 1, customer: 'Acme Corporation', email: 'acme@example.com', plan: 'Enterprise', status: 'active', cycle: 'Monthly', amount: 499, startDate: '2024-01-15', nextBilling: '2026-07-15', color: '#6366f1' },
            { id: 2, customer: 'TechStart Inc', email: 'hello@techstart.io', plan: 'Professional', status: 'active', cycle: 'Monthly', amount: 199, startDate: '2024-03-22', nextBilling: '2026-07-22', color: '#10b981' },
            { id: 3, customer: 'GlobalTech Inc', email: 'contact@globaltech.com', plan: 'Enterprise', status: 'trial', cycle: 'Monthly', amount: 499, startDate: '2026-06-01', nextBilling: '2026-07-01', color: '#f59e0b' },
            { id: 4, customer: 'SmallBiz Ltd', email: 'info@smallbiz.co', plan: 'Starter', status: 'cancelled', cycle: 'Monthly', amount: 49, startDate: '2023-11-10', nextBilling: null, color: '#ef4444' },
            { id: 5, customer: 'DataFlow Systems', email: 'sales@dataflow.com', plan: 'Professional', status: 'active', cycle: 'Yearly', amount: 199, startDate: '2024-02-28', nextBilling: '2027-02-28', color: '#0ea5e9' },
            { id: 6, customer: 'CloudBase Co', email: 'team@cloudbase.io', plan: 'Enterprise', status: 'active', cycle: 'Monthly', amount: 499, startDate: '2024-06-20', nextBilling: '2026-06-20', color: '#8b5cf6' },
            { id: 7, customer: 'AppWorks Ltd', email: 'hello@appworks.dev', plan: 'Professional', status: 'pending', cycle: 'Monthly', amount: 199, startDate: '2025-01-05', nextBilling: '2026-06-22', color: '#ec4899' },
            { id: 8, customer: 'StartupXYZ', email: 'founders@startupxyz.com', plan: 'Starter', status: 'active', cycle: 'Monthly', amount: 49, startDate: '2025-06-25', nextBilling: '2026-06-25', color: '#14b8a6' },
        ];

        const customers = [
            { id: 1, name: 'Sarah Johnson', company: 'Acme Corporation', email: 'sarah@acme.com', subscriptions: 2, totalSpent: 12976, joined: '2024-01-15', color: '#6366f1' },
            { id: 2, name: 'Michael Chen', company: 'TechStart Inc', email: 'michael@techstart.io', subscriptions: 1, totalSpent: 5970, joined: '2024-03-22', color: '#10b981' },
            { id: 3, name: 'Emily Rodriguez', company: 'GlobalTech Inc', email: 'emily@globaltech.com', subscriptions: 3, totalSpent: 28450, joined: '2023-09-10', color: '#f59e0b' },
            { id: 4, name: 'David Kim', company: 'DataFlow Systems', email: 'david@dataflow.com', subscriptions: 1, totalSpent: 4388, joined: '2024-02-28', color: '#0ea5e9' },
            { id: 5, name: 'Lisa Thompson', company: 'CloudBase Co', email: 'lisa@cloudbase.io', subscriptions: 2, totalSpent: 8976, joined: '2024-06-20', color: '#8b5cf6' },
        ];

        // Navigation
        document.querySelectorAll('.nav-item[data-page]').forEach(item => {
            item.addEventListener('click', function() {
                const page = this.getAttribute('data-page');
                navigateTo(page);
            });
        });

        function navigateTo(page) {
            // Update nav
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            document.querySelector(`.nav-item[data-page="${page}"]`)?.classList.add('active');
            
            // Update content
            document.querySelectorAll('.page-section').forEach(section => section.classList.remove('active'));
            document.getElementById(page)?.classList.add('active');

            // Load data
            if (page === 'subscriptions') loadSubscriptions();
            if (page === 'customers') loadCustomers();
        }

        // Load Subscriptions Table
        function loadSubscriptions() {
            const tbody = document.getElementById('subscriptionsTable');
            tbody.innerHTML = subscriptions.map(sub => `
                <tr>
                    <td>
                        <div class="customer-cell">
                            <div class="customer-avatar" style="background: linear-gradient(135deg, ${sub.color}, ${adjustColor(sub.color, 30)});">
                                ${getInitials(sub.customer)}
                            </div>
                            <div class="customer-info">
                                <h4>${sub.customer}</h4>
                                <p>${sub.email}</p>
                            </div>
                        </div>
                    </td>
                    <td><strong>${sub.plan}</strong></td>
                    <td><span class="badge badge-${sub.status}"><span class="badge-dot"></span>${capitalize(sub.status)}</span></td>
                    <td>${sub.cycle}</td>
                    <td><strong>$${sub.amount}/mo</strong></td>
                    <td>${formatDate(sub.startDate)}</td>
                    <td>${sub.nextBilling ? formatDate(sub.nextBilling) : '—'}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn" title="View">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                                </svg>
                            </button>
                            <button class="action-btn" title="Edit">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                                </svg>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        // Load Customers Table
        function loadCustomers() {
            const tbody = document.getElementById('customersTable');
            tbody.innerHTML = customers.map(cust => `
                <tr>
                    <td>
                        <div class="customer-cell">
                            <div class="customer-avatar" style="background: linear-gradient(135deg, ${cust.color}, ${adjustColor(cust.color, 30)});">
                                ${getInitials(cust.name)}
                            </div>
                            <div class="customer-info">
                                <h4>${cust.name}</h4>
                                <p>${cust.email}</p>
                            </div>
                        </div>
                    </td>
                    <td>${cust.company}</td>
                    <td><strong>${cust.subscriptions}</strong> active</td>
                    <td><strong>$${cust.totalSpent.toLocaleString()}</strong></td>
                    <td>${formatDate(cust.joined)}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn" title="View">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                                </svg>
                            </button>
                            <button class="action-btn" title="Edit">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                                </svg>
                            </button>
                            <button class="action-btn" title="Email">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                </svg>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        // Modal Functions
        function openModal(type) {
            document.getElementById(`${type}Modal`).classList.add('active');
        }

        function closeModal(type) {
            document.getElementById(`${type}Modal`).classList.remove('active');
        }

        // Close modal on overlay click
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', function(e) {
                if (e.target === this) {
                    this.classList.remove('active');
                }
            });
        });

        // Create Subscription
        function createSubscription() {
            // Simulate creating subscription
            alert('Subscription created successfully!');
            closeModal('newSubscription');
        }

        // Helper Functions
        function getInitials(name) {
            return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        }

        function capitalize(str) {
            return str.charAt(0).toUpperCase() + str.slice(1);
        }

        function formatDate(dateStr) {
            const date = new Date(dateStr);
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        }

        function adjustColor(color, amount) {
            const hex = color.replace('#', '');
            const num = parseInt(hex, 16);
            const r = Math.min(255, (num >> 16) + amount);
            const g = Math.min(255, ((num >> 8) & 0x00FF) + amount);
            const b = Math.min(255, (num & 0x0000FF) + amount);
            return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
        }

        // Tab switching
        document.querySelectorAll('.tabs .tab').forEach(tab => {
            tab.addEventListener('click', function() {
                this.parentElement.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });

        // Initialize
        loadSubscriptions();
        loadCustomers();
    