import { Product, Order, AppNotification } from '../types';

const getAuthHeader = () => {
  const token = localStorage.getItem('edumart_auth_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const api = {
  // Public Products
  getProducts: async (params?: { stage?: string; query?: string; category?: string }) => {
    const queryParams = new URLSearchParams();
    if (params?.stage) queryParams.set('stage', params.stage);
    if (params?.query) queryParams.set('query', params.query);
    if (params?.category) queryParams.set('category', params.category);

    const res = await fetch(`/api/products?${queryParams.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  },

  getProductById: async (id: string) => {
    const res = await fetch(`/api/products/${id}`);
    if (!res.ok) throw new Error('Failed to fetch product details');
    return res.json();
  },

  // Student Endpoints (Strictly requires Student Token)
  student: {
    getProducts: async (params?: { stage?: string; query?: string; category?: string }) => {
      const queryParams = new URLSearchParams();
      if (params?.stage) queryParams.set('stage', params.stage);
      if (params?.query) queryParams.set('query', params.query);
      if (params?.category) queryParams.set('category', params.category);

      const res = await fetch(`/api/products?${queryParams.toString()}`, {
        headers: { ...getAuthHeader() },
      });
      if (!res.ok) throw new Error('Failed to fetch products');
      return res.json();
    },

    createOrder: async (orderData: {
      items: any[];
      paymentMethod: string;
      shippingAddress: any;
      totalUSD: number;
      totalINR: number;
    }) => {
      const res = await fetch('/api/student/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader(),
        },
        body: JSON.stringify(orderData),
      });
      if (res.status === 403) throw new Error('FORBIDDEN_STUDENT_ONLY');
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to place order');
      }
      return res.json();
    },

    getDashboard: async () => {
      const res = await fetch('/api/student/dashboard', {
        headers: { ...getAuthHeader() },
      });
      if (res.status === 403) throw new Error('FORBIDDEN_STUDENT_ONLY');
      if (!res.ok) throw new Error('Failed to load student dashboard');
      return res.json();
    },

    getProfile: async () => {
      const res = await fetch('/api/student/profile', {
        headers: { ...getAuthHeader() },
      });
      if (!res.ok) throw new Error('Failed to load profile');
      return res.json();
    },

    getOrders: async () => {
      const res = await fetch('/api/student/orders', {
        headers: { ...getAuthHeader() },
      });
      if (res.status === 403) throw new Error('FORBIDDEN_STUDENT_ONLY');
      if (!res.ok) throw new Error('Failed to fetch orders');
      return res.json();
    },

    placeOrder: async (orderData: {
      items: any[];
      paymentMethod: string;
      shippingAddress: any;
      totalUSD: number;
      totalINR: number;
    }) => {
      const res = await fetch('/api/student/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader(),
        },
        body: JSON.stringify(orderData),
      });
      if (res.status === 403) throw new Error('FORBIDDEN_STUDENT_ONLY');
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to place order');
      }
      return res.json();
    },

    getNotifications: async () => {
      const res = await fetch('/api/student/notifications', {
        headers: { ...getAuthHeader() },
      });
      if (!res.ok) throw new Error('Failed to fetch notifications');
      return res.json();
    },

    markNotificationRead: async (id: string) => {
      const res = await fetch(`/api/student/notifications/${id}/read`, {
        method: 'PATCH',
        headers: { ...getAuthHeader() },
      });
      return res.json();
    },

    markAllNotificationsRead: async () => {
      const res = await fetch('/api/student/notifications/read-all', {
        method: 'POST',
        headers: { ...getAuthHeader() },
      });
      return res.json();
    },
  },

  // Seller Endpoints (Strictly requires Seller Token)
  seller: {
    getDashboard: async () => {
      const res = await fetch('/api/seller/dashboard', {
        headers: { ...getAuthHeader() },
      });
      if (res.status === 403) throw new Error('FORBIDDEN_SELLER_ONLY');
      if (!res.ok) throw new Error('Failed to load seller dashboard');
      return res.json();
    },

    getProducts: async () => {
      const res = await fetch('/api/seller/products', {
        headers: { ...getAuthHeader() },
      });
      if (res.status === 403) throw new Error('FORBIDDEN_SELLER_ONLY');
      if (!res.ok) throw new Error('Failed to fetch seller products');
      return res.json();
    },

    createProduct: async (productData: any) => {
      const res = await fetch('/api/seller/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader(),
        },
        body: JSON.stringify(productData),
      });
      if (res.status === 403) throw new Error('FORBIDDEN_SELLER_ONLY');
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to create product');
      }
      return res.json();
    },

    updateProduct: async (id: string, productData: any) => {
      const res = await fetch(`/api/seller/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader(),
        },
        body: JSON.stringify(productData),
      });
      if (res.status === 403) throw new Error('FORBIDDEN_SELLER_ONLY');
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to update product');
      }
      return res.json();
    },

    deleteProduct: async (id: string) => {
      const res = await fetch(`/api/seller/products/${id}`, {
        method: 'DELETE',
        headers: { ...getAuthHeader() },
      });
      if (res.status === 403) throw new Error('FORBIDDEN_SELLER_ONLY');
      if (!res.ok) throw new Error('Failed to delete product');
      return res.json();
    },

    updateStockAndPrice: async (id: string, stockQuantity?: number, priceINR?: number) => {
      const res = await fetch(`/api/seller/products/${id}/stock`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader(),
        },
        body: JSON.stringify({ stockQuantity, priceINR }),
      });
      if (res.status === 403) throw new Error('FORBIDDEN_SELLER_ONLY');
      if (!res.ok) throw new Error('Failed to update stock');
      return res.json();
    },

    getOrders: async () => {
      const res = await fetch('/api/seller/orders', {
        headers: { ...getAuthHeader() },
      });
      if (res.status === 403) throw new Error('FORBIDDEN_SELLER_ONLY');
      if (!res.ok) throw new Error('Failed to fetch seller orders');
      return res.json();
    },

    updateOrderStatus: async (orderId: string, status: string, trackingNumber?: string) => {
      const res = await fetch(`/api/seller/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader(),
        },
        body: JSON.stringify({ status, trackingNumber }),
      });
      if (res.status === 403) throw new Error('FORBIDDEN_SELLER_ONLY');
      if (!res.ok) throw new Error('Failed to update order status');
      return res.json();
    },

    getSalesAnalytics: async () => {
      const res = await fetch('/api/seller/sales', {
        headers: { ...getAuthHeader() },
      });
      if (res.status === 403) throw new Error('FORBIDDEN_SELLER_ONLY');
      if (!res.ok) throw new Error('Failed to load sales analytics');
      return res.json();
    },

    getProfile: async () => {
      const res = await fetch('/api/seller/profile', {
        headers: { ...getAuthHeader() },
      });
      if (!res.ok) throw new Error('Failed to load seller profile');
      return res.json();
    },

    getNotifications: async () => {
      const res = await fetch('/api/seller/notifications', {
        headers: { ...getAuthHeader() },
      });
      if (!res.ok) throw new Error('Failed to load notifications');
      return res.json();
    },

    markNotificationRead: async (id: string) => {
      const res = await fetch(`/api/seller/notifications/${id}/read`, {
        method: 'PATCH',
        headers: { ...getAuthHeader() },
      });
      return res.json();
    },
  },
};
