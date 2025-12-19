/**
 * TechNirmaan API Client
 * Handles all communication with the backend server
 */

const API_BASE_URL = 'http://localhost:5000/api';

// Token management
const getToken = () => localStorage.getItem('technirmaan-token');
const setToken = (token) => localStorage.setItem('technirmaan-token', token);
const removeToken = () => localStorage.removeItem('technirmaan-token');

// Current user management
const getCurrentUser = () => {
    const user = localStorage.getItem('technirmaan-user');
    return user ? JSON.parse(user) : null;
};
const setCurrentUser = (user) => localStorage.setItem('technirmaan-user', JSON.stringify(user));
const removeCurrentUser = () => localStorage.removeItem('technirmaan-user');

// API request helper
async function apiRequest(endpoint, options = {}) {
    const token = getToken();
    
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` }),
            ...options.headers
        },
        ...options
    };

    if (options.body && typeof options.body === 'object') {
        config.body = JSON.stringify(options.body);
    }

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'API request failed');
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// ==================== AUTH API ====================

const AuthAPI = {
    async register(userData) {
        const data = await apiRequest('/auth/register', {
            method: 'POST',
            body: userData
        });
        if (data.token) {
            setToken(data.token);
            setCurrentUser(data.user);
        }
        return data;
    },

    async login(email, password, userType) {
        const data = await apiRequest('/auth/login', {
            method: 'POST',
            body: { email, password, userType }
        });
        if (data.token) {
            setToken(data.token);
            setCurrentUser(data.user);
        }
        return data;
    },

    async getMe() {
        return await apiRequest('/auth/me');
    },

    logout() {
        removeToken();
        removeCurrentUser();
        localStorage.removeItem('adminAuth');
        localStorage.removeItem('clientAuth');
        window.location.href = 'main.html';
    },

    isLoggedIn() {
        return !!getToken();
    },

    isAdmin() {
        const user = getCurrentUser();
        return user && user.role === 'admin';
    }
};

// ==================== USERS API ====================

const UsersAPI = {
    async getContractors(params = {}) {
        const query = new URLSearchParams(params).toString();
        return await apiRequest(`/users/contractors?${query}`);
    },

    async getProfile(userId) {
        return await apiRequest(`/users/profile/${userId}`);
    },

    async updateProfile(profileData) {
        return await apiRequest('/users/profile', {
            method: 'PUT',
            body: profileData
        });
    },

    async addReview(userId, reviewData) {
        return await apiRequest(`/users/review/${userId}`, {
            method: 'POST',
            body: reviewData
        });
    },

    async getVendors() {
        return await apiRequest('/users/vendors');
    }
};

// ==================== MATERIALS API ====================

const MaterialsAPI = {
    async getAll(params = {}) {
        const query = new URLSearchParams(params).toString();
        return await apiRequest(`/materials?${query}`);
    },

    async getVendorMaterials() {
        return await apiRequest('/materials/vendor');
    },

    async add(materialData) {
        return await apiRequest('/materials', {
            method: 'POST',
            body: materialData
        });
    },

    async update(materialId, materialData) {
        return await apiRequest(`/materials/${materialId}`, {
            method: 'PUT',
            body: materialData
        });
    },

    async delete(materialId) {
        return await apiRequest(`/materials/${materialId}`, {
            method: 'DELETE'
        });
    }
};

// ==================== ORDERS API ====================

const OrdersAPI = {
    async getAll(params = {}) {
        const query = new URLSearchParams(params).toString();
        return await apiRequest(`/orders?${query}`);
    },

    async create(orderData) {
        return await apiRequest('/orders', {
            method: 'POST',
            body: orderData
        });
    },

    async updateStatus(orderId, status, deliveryDate) {
        return await apiRequest(`/orders/${orderId}/status`, {
            method: 'PUT',
            body: { status, deliveryDate }
        });
    },

    async getStats() {
        return await apiRequest('/orders/stats');
    }
};

// ==================== PROJECTS API ====================

const ProjectsAPI = {
    async getAll(params = {}) {
        const query = new URLSearchParams(params).toString();
        return await apiRequest(`/projects?${query}`);
    },

    async create(projectData) {
        return await apiRequest('/projects', {
            method: 'POST',
            body: projectData
        });
    },

    async update(projectId, projectData) {
        return await apiRequest(`/projects/${projectId}`, {
            method: 'PUT',
            body: projectData
        });
    },

    async assignContractor(projectId, contractorId) {
        return await apiRequest(`/projects/${projectId}/assign`, {
            method: 'PUT',
            body: { contractorId }
        });
    },

    async getStats() {
        return await apiRequest('/projects/stats');
    }
};

// ==================== TENDERS API ====================

const TendersAPI = {
    async getAll(params = {}) {
        const query = new URLSearchParams(params).toString();
        return await apiRequest(`/tenders?${query}`);
    },

    async get(tenderId) {
        return await apiRequest(`/tenders/${tenderId}`);
    },

    async apply(tenderId, applicationData) {
        return await apiRequest(`/tenders/${tenderId}/apply`, {
            method: 'POST',
            body: applicationData
        });
    },

    async getMyApplications() {
        return await apiRequest('/tenders/my/applications');
    },

    async create(tenderData) {
        return await apiRequest('/tenders', {
            method: 'POST',
            body: tenderData
        });
    }
};

// ==================== MESSAGES API ====================

const MessagesAPI = {
    async getConversations() {
        return await apiRequest('/messages/conversations');
    },

    async getMessages(conversationId) {
        return await apiRequest(`/messages/${conversationId}`);
    },

    async startConversation(userId) {
        return await apiRequest(`/messages/start/${userId}`, {
            method: 'POST'
        });
    },

    async sendMessage(conversationId, content) {
        return await apiRequest(`/messages/${conversationId}`, {
            method: 'POST',
            body: { content }
        });
    },

    async getUnreadCount() {
        return await apiRequest('/messages/unread/count');
    }
};

// ==================== ADMIN API ====================

const AdminAPI = {
    async getStats() {
        return await apiRequest('/admin/stats');
    },

    async getUsers(params = {}) {
        const query = new URLSearchParams(params).toString();
        return await apiRequest(`/admin/users?${query}`);
    },

    async verifyUser(userId, status) {
        return await apiRequest(`/admin/users/${userId}/verify`, {
            method: 'PUT',
            body: { status }
        });
    },

    async verifyMSME(userId, status) {
        return await apiRequest(`/admin/users/${userId}/msme`, {
            method: 'PUT',
            body: { status }
        });
    },

    async blockUser(userId) {
        return await apiRequest(`/admin/users/${userId}/block`, {
            method: 'PUT'
        });
    },

    async getVerificationQueue() {
        return await apiRequest('/admin/verification-queue');
    },

    async getMSMEQueue() {
        return await apiRequest('/admin/msme-queue');
    }
};

// Export for use in other scripts
window.TechNirmaanAPI = {
    Auth: AuthAPI,
    Users: UsersAPI,
    Materials: MaterialsAPI,
    Orders: OrdersAPI,
    Projects: ProjectsAPI,
    Tenders: TendersAPI,
    Messages: MessagesAPI,
    Admin: AdminAPI,
    getCurrentUser,
    getToken
};

console.log('✅ TechNirmaan API Client loaded');
