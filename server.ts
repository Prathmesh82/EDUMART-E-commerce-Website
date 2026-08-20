import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { INITIAL_PRODUCTS } from './src/data/mockProducts';
import { User, Order, AppNotification, Product, AcademicProfile } from './src/types';

// ============================================================================
// IN-MEMORY DATABASE & SEED DATA
// ============================================================================

const SEED_STUDENT_PROFILE: AcademicProfile = {
  stage: 'Undergraduate',
  courseOrClass: 'B.Tech / B.E.',
  board: 'AICTE / Autonomous',
  streamOrSpecialization: 'Computer Science & Engineering',
  year: '2nd Year',
  semester: 'Semester 3',
  label: 'B.Tech Computer Science — 2nd Year (Semester 3)'
};

const SEED_USERS: (User & { passwordHash: string })[] = [
  {
    id: 'user-student-1',
    name: 'Aarav Sharma',
    email: 'student@edumart.com',
    passwordHash: 'student123',
    role: 'student',
    createdAt: '2026-01-15T08:30:00Z',
    institution: 'Indian Institute of Technology (IIT) Delhi',
    studentId: '2024CSB1042',
    academicProfile: SEED_STUDENT_PROFILE,
    shippingAddress: {
      fullName: 'Aarav Sharma',
      phone: '+91 98765 43210',
      street: 'Room 312, Kumaon Hostel, IIT Delhi Campus, Hauz Khas',
      city: 'New Delhi',
      state: 'Delhi',
      postalCode: '110016',
      country: 'India'
    }
  },
  {
    id: 'user-seller-1',
    name: 'Scholastic & NCERT Academic Publishers',
    email: 'seller@edumart.com',
    passwordHash: 'seller123',
    role: 'seller',
    createdAt: '2025-11-20T10:00:00Z',
    sellerProfile: {
      storeName: 'Scholastic Academic Publishing & Lab Gear',
      businessType: 'Publisher',
      gstinOrTaxId: '07AAACS1429B1Z8',
      phone: '+91 11 4987 6500',
      email: 'vendor-support@scholastic-edumart.in',
      address: 'Plot 42, Educational Publishers Enclave, Okhla Phase III',
      city: 'New Delhi',
      rating: 4.9,
      totalSales: 1480,
      verified: true,
      bankAccount: {
        accountHolder: 'Scholastic Academic Distribution LLP',
        accountNumber: '918020045582910',
        ifscOrRouting: 'HDFC0001042',
        bankName: 'HDFC Bank, Okhla Branch'
      }
    }
  }
];

// Active user sessions mapping: token -> userId
const SESSIONS = new Map<string, string>();
// Pre-seed demo tokens for easy testing
SESSIONS.set('token-demo-student', 'user-student-1');
SESSIONS.set('token-demo-seller', 'user-seller-1');

// Mutable Database Collections
let DB_PRODUCTS: Product[] = [...INITIAL_PRODUCTS].map(p => ({
  ...p,
  sellerId: p.sellerId || 'user-seller-1',
  status: 'active'
}));

let DB_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'EDU-2026-9812',
    studentId: 'user-student-1',
    studentName: 'Aarav Sharma',
    studentEmail: 'student@edumart.com',
    date: '2026-08-14T14:20:00Z',
    items: [
      {
        productId: 'prod-ug-cse-1',
        productName: 'B.Tech CSE 2nd Year Complete Core Starter Bundle (Sem 3 & 4)',
        quantity: 1,
        priceUSD: 44.00,
        priceINR: 1450,
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
        category: 'Starter Kits',
        stage: 'Undergraduate',
        sellerId: 'user-seller-1'
      },
      {
        productId: 'prod-ug-calc-1',
        productName: 'Casio FX-991CW ClassWiz Non-Programmable Scientific Calculator',
        quantity: 1,
        priceUSD: 24.50,
        priceINR: 1395,
        image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=800&q=80',
        category: 'Calculators & Electronics',
        stage: 'Undergraduate',
        sellerId: 'user-seller-1'
      }
    ],
    totalUSD: 68.50,
    totalINR: 2845,
    status: 'Shipped',
    trackingNumber: 'DTDC-IND-8829104',
    deliveryEstimate: 'Tomorrow by 4:00 PM',
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    shippingAddress: {
      fullName: 'Aarav Sharma',
      phone: '+91 98765 43210',
      street: 'Room 312, Kumaon Hostel, IIT Delhi Campus, Hauz Khas',
      city: 'New Delhi',
      state: 'Delhi',
      postalCode: '110016',
      country: 'India'
    },
    sellerIds: ['user-seller-1']
  },
  {
    id: 'ord-1002',
    orderNumber: 'EDU-2026-7731',
    studentId: 'user-student-1',
    studentName: 'Aarav Sharma',
    studentEmail: 'student@edumart.com',
    date: '2026-07-28T09:15:00Z',
    items: [
      {
        productId: 'prod-stat-1',
        productName: 'Classmate Pulse A4 Spiral Bound Ruled Register Pack (Pack of 6)',
        quantity: 1,
        priceUSD: 10.50,
        priceINR: 360,
        image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80',
        category: 'Stationery',
        stage: 'All',
        sellerId: 'user-seller-1'
      }
    ],
    totalUSD: 10.50,
    totalINR: 360,
    status: 'Delivered',
    trackingNumber: 'BLUEDART-772910',
    deliveryEstimate: 'Delivered on July 30, 2026',
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    shippingAddress: {
      fullName: 'Aarav Sharma',
      phone: '+91 98765 43210',
      street: 'Room 312, Kumaon Hostel, IIT Delhi Campus, Hauz Khas',
      city: 'New Delhi',
      state: 'Delhi',
      postalCode: '110016',
      country: 'India'
    },
    sellerIds: ['user-seller-1']
  }
];

let DB_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    userId: 'user-student-1',
    role: 'student',
    title: 'Order Dispatched (EDU-2026-9812)',
    message: 'Your B.Tech Core Kit & Casio Calculator have been shipped via DTDC tracking #DTDC-IND-8829104.',
    timestamp: '2026-08-15T11:00:00Z',
    read: false,
    type: 'order',
    linkTo: 'orders'
  },
  {
    id: 'notif-2',
    userId: 'user-student-1',
    role: 'student',
    title: 'Curriculum Update for Semester 3',
    message: 'AICTE updated the reference bibliography for Operating Systems & DBMS.',
    timestamp: '2026-08-10T09:30:00Z',
    read: true,
    type: 'academic',
    linkTo: 'catalog'
  },
  {
    id: 'notif-3',
    userId: 'user-seller-1',
    role: 'seller',
    title: 'New Student Order Received (EDU-2026-9812)',
    message: 'Aarav Sharma placed an order for B.Tech Core Kit & Casio FX-991CW. Total: ₹2,845.',
    timestamp: '2026-08-14T14:21:00Z',
    read: false,
    type: 'order',
    linkTo: 'orders'
  },
  {
    id: 'notif-4',
    userId: 'user-seller-1',
    role: 'seller',
    title: 'Low Stock Alert: Casio FX-991CW',
    message: 'Stock level is down to 25 units. Consider replenishing inventory for the upcoming semester rush.',
    timestamp: '2026-08-16T16:45:00Z',
    read: false,
    type: 'stock',
    linkTo: 'products'
  }
];

// ============================================================================
// AUTHENTICATION & RBAC MIDDLEWARES
// ============================================================================

interface AuthRequest extends Request {
  currentUser?: User;
}

const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ 
      error: 'Authentication required. Please provide a valid Bearer token.',
      code: 'UNAUTHORIZED' 
    });
    return;
  }

  const token = authHeader.split(' ')[1];
  const userId = SESSIONS.get(token);
  if (!userId) {
    res.status(401).json({ 
      error: 'Invalid or expired session token.', 
      code: 'SESSION_EXPIRED' 
    });
    return;
  }

  const user = SEED_USERS.find(u => u.id === userId);
  if (!user) {
    res.status(401).json({ 
      error: 'User not found in system.', 
      code: 'USER_NOT_FOUND' 
    });
    return;
  }

  const { passwordHash, ...safeUser } = user;
  req.currentUser = safeUser;
  next();
};

/**
 * Strict Role Guard:
 * Returns 403 Forbidden with exact diagnostic error if the role does not match.
 */
const requireRole = (allowedRole: 'student' | 'seller') => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.currentUser) {
      res.status(401).json({ 
        error: 'Authentication required before verifying role.', 
        code: 'UNAUTHORIZED' 
      });
      return;
    }

    if (req.currentUser.role !== allowedRole) {
      res.status(403).json({
        error: `Access Forbidden: This endpoint is restricted strictly to ${allowedRole.toUpperCase()} accounts. Your account role is '${req.currentUser.role}'.`,
        code: 'ROLE_FORBIDDEN',
        requiredRole: allowedRole,
        currentRole: req.currentUser.role
      });
      return;
    }

    next();
  };
};

// ============================================================================
// SERVER SETUP & ROUTING
// ============================================================================

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --------------------------------------------------------------------------
  // AUTH API ENDPOINTS
  // --------------------------------------------------------------------------

  // Login
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const user = SEED_USERS.find(
      u => u.email.toLowerCase() === email.toLowerCase().trim() && u.passwordHash === password
    );

    if (!user) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    // Generate secure session token
    const token = `token-${user.role}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    SESSIONS.set(token, user.id);

    const { passwordHash, ...safeUser } = user;
    res.json({
      success: true,
      token,
      user: safeUser,
      redirectPath: user.role === 'student' ? '/student' : '/seller'
    });
  });

  // Demo Login (Instant access to tested roles)
  app.post('/api/auth/demo-login', (req: Request, res: Response) => {
    const { role } = req.body;
    const targetUser = SEED_USERS.find(u => u.role === role);

    if (!targetUser) {
      res.status(400).json({ error: 'Invalid demo role requested.' });
      return;
    }

    const token = `token-demo-${targetUser.role}-${Date.now()}`;
    SESSIONS.set(token, targetUser.id);

    const { passwordHash, ...safeUser } = targetUser;
    res.json({
      success: true,
      token,
      user: safeUser,
      redirectPath: targetUser.role === 'student' ? '/student' : '/seller'
    });
  });

  // Register
  app.post('/api/auth/register', (req: Request, res: Response) => {
    const { name, email, password, role, academicProfile, institution, sellerDetails } = req.body;

    if (!name || !email || !password || !role) {
      res.status(400).json({ error: 'Name, email, password, and role are required.' });
      return;
    }

    if (role !== 'student' && role !== 'seller') {
      res.status(400).json({ error: "Role must be either 'student' or 'seller'." });
      return;
    }

    const existingUser = SEED_USERS.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
    if (existingUser) {
      res.status(409).json({ error: 'An account with this email address already exists.' });
      return;
    }

    const newUserId = `user-${role}-${Date.now()}`;
    const newUserRecord: User & { passwordHash: string } = {
      id: newUserId,
      name,
      email: email.toLowerCase().trim(),
      passwordHash: password,
      role,
      createdAt: new Date().toISOString(),
      institution: institution || (role === 'student' ? 'Delhi University' : undefined),
      academicProfile: role === 'student' ? (academicProfile || SEED_STUDENT_PROFILE) : undefined,
      shippingAddress: role === 'student' ? {
        fullName: name,
        phone: '+91 99999 88888',
        street: 'Main Campus Road',
        city: 'New Delhi',
        state: 'Delhi',
        postalCode: '110001',
        country: 'India'
      } : undefined,
      sellerProfile: role === 'seller' ? {
        storeName: sellerDetails?.storeName || `${name}'s Book Depot`,
        businessType: sellerDetails?.businessType || 'Publisher',
        gstinOrTaxId: sellerDetails?.gstin || '07AAAAA0000A1Z5',
        phone: sellerDetails?.phone || '+91 11 2233 4455',
        email: email.toLowerCase().trim(),
        address: sellerDetails?.address || 'Book Market, Daryaganj',
        city: 'New Delhi',
        rating: 5.0,
        totalSales: 0,
        verified: true,
        bankAccount: {
          accountHolder: name,
          accountNumber: '112233445566',
          ifscOrRouting: 'SBIN0001234',
          bankName: 'State Bank of India'
        }
      } : undefined
    };

    SEED_USERS.push(newUserRecord);

    const token = `token-${role}-${Date.now()}`;
    SESSIONS.set(token, newUserId);

    const { passwordHash: _, ...safeUser } = newUserRecord;
    res.status(201).json({
      success: true,
      token,
      user: safeUser,
      redirectPath: role === 'student' ? '/student' : '/seller'
    });
  });

  // Verify Session Token (Get Me)
  app.get('/api/auth/me', authenticateToken, (req: AuthRequest, res: Response) => {
    res.json({
      success: true,
      user: req.currentUser
    });
  });

  // Logout
  app.post('/api/auth/logout', authenticateToken, (req: AuthRequest, res: Response) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      SESSIONS.delete(token);
    }
    res.json({ success: true, message: 'Logged out successfully.' });
  });

  // --------------------------------------------------------------------------
  // STUDENT PORTAL API ENDPOINTS (PROTECTED STRICTLY BY STUDENT ROLE)
  // --------------------------------------------------------------------------

  // Student Dashboard Summary
  app.get('/api/student/dashboard', authenticateToken, requireRole('student'), (req: AuthRequest, res: Response) => {
    const student = req.currentUser!;
    const studentOrders = DB_ORDERS.filter(o => o.studentId === student.id);
    const unreadNotifications = DB_NOTIFICATIONS.filter(n => n.userId === student.id && !n.read).length;

    // Filter recommended materials matching student's active profile
    const activeStage = student.academicProfile?.stage || 'Undergraduate';
    const recommended = DB_PRODUCTS.filter(p => p.stage === activeStage || p.stage === 'All').slice(0, 6);

    res.json({
      success: true,
      studentProfile: {
        name: student.name,
        email: student.email,
        institution: student.institution,
        academicProfile: student.academicProfile
      },
      stats: {
        totalOrdersPlaced: studentOrders.length,
        activeShipments: studentOrders.filter(o => o.status === 'Shipped' || o.status === 'Processing').length,
        unreadNotifications,
        enrolledStage: student.academicProfile?.stage || 'Undergraduate',
        activeClassLabel: student.academicProfile?.label || 'General Academic Studies'
      },
      recentOrders: studentOrders.slice(0, 3),
      recommendedMaterials: recommended
    });
  });

  // Get & Update Student Profile
  app.get('/api/student/profile', authenticateToken, requireRole('student'), (req: AuthRequest, res: Response) => {
    res.json({ success: true, profile: req.currentUser });
  });

  app.put('/api/student/profile', authenticateToken, requireRole('student'), (req: AuthRequest, res: Response) => {
    const student = req.currentUser!;
    const { name, institution, studentId, academicProfile, shippingAddress } = req.body;

    const userIndex = SEED_USERS.findIndex(u => u.id === student.id);
    if (userIndex !== -1) {
      if (name) SEED_USERS[userIndex].name = name;
      if (institution) SEED_USERS[userIndex].institution = institution;
      if (studentId) SEED_USERS[userIndex].studentId = studentId;
      if (academicProfile) SEED_USERS[userIndex].academicProfile = academicProfile;
      if (shippingAddress) SEED_USERS[userIndex].shippingAddress = shippingAddress;
      
      const { passwordHash, ...updated } = SEED_USERS[userIndex];
      res.json({ success: true, profile: updated, message: 'Student profile updated successfully.' });
      return;
    }

    res.status(404).json({ error: 'Student record not found.' });
  });

  // Student Orders
  app.get('/api/student/orders', authenticateToken, requireRole('student'), (req: AuthRequest, res: Response) => {
    const student = req.currentUser!;
    const orders = DB_ORDERS.filter(o => o.studentId === student.id);
    res.json({ success: true, orders });
  });

  // Place Student Order
  app.post('/api/student/orders', authenticateToken, requireRole('student'), (req: AuthRequest, res: Response) => {
    const student = req.currentUser!;
    const { items, paymentMethod, shippingAddress, totalUSD, totalINR } = req.body;

    if (!items || !items.length) {
      res.status(400).json({ error: 'Order items are required.' });
      return;
    }

    const orderId = `ord-${Date.now()}`;
    const orderNumber = `EDU-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      studentId: student.id,
      studentName: student.name,
      studentEmail: student.email,
      date: new Date().toISOString(),
      items,
      totalUSD: totalUSD || items.reduce((acc: number, it: any) => acc + (it.priceUSD * it.quantity), 0),
      totalINR: totalINR || items.reduce((acc: number, it: any) => acc + (it.priceINR * it.quantity), 0),
      status: 'Processing',
      deliveryEstimate: 'Estimated delivery in 2-3 business days',
      paymentMethod: paymentMethod || 'UPI',
      paymentStatus: 'Paid',
      shippingAddress: shippingAddress || student.shippingAddress || {
        fullName: student.name,
        phone: '+91 98765 43210',
        street: 'Campus Road',
        city: 'New Delhi',
        state: 'Delhi',
        postalCode: '110001',
        country: 'India'
      },
      sellerIds: Array.from(new Set(items.map((it: any) => it.sellerId || 'user-seller-1')))
    };

    DB_ORDERS.unshift(newOrder);

    // Notify Student
    DB_NOTIFICATIONS.unshift({
      id: `notif-${Date.now()}-1`,
      userId: student.id,
      role: 'student',
      title: `Order Placed (${orderNumber})`,
      message: `Your order for ${items.length} item(s) has been placed successfully and is being packed.`,
      timestamp: new Date().toISOString(),
      read: false,
      type: 'order',
      linkTo: 'orders'
    });

    // Notify Seller
    DB_NOTIFICATIONS.unshift({
      id: `notif-${Date.now()}-2`,
      userId: 'user-seller-1',
      role: 'seller',
      title: `New Order Received (${orderNumber})`,
      message: `${student.name} ordered ${items.length} item(s). Total: ₹${newOrder.totalINR}.`,
      timestamp: new Date().toISOString(),
      read: false,
      type: 'order',
      linkTo: 'orders'
    });

    res.status(201).json({
      success: true,
      order: newOrder,
      message: 'Order placed successfully!'
    });
  });

  // Student Notifications
  app.get('/api/student/notifications', authenticateToken, requireRole('student'), (req: AuthRequest, res: Response) => {
    const student = req.currentUser!;
    const notifs = DB_NOTIFICATIONS.filter(n => n.userId === student.id);
    res.json({ success: true, notifications: notifs });
  });

  app.patch('/api/student/notifications/:id/read', authenticateToken, requireRole('student'), (req: AuthRequest, res: Response) => {
    const notifId = req.params.id;
    const notif = DB_NOTIFICATIONS.find(n => n.id === notifId && n.userId === req.currentUser!.id);
    if (notif) {
      notif.read = true;
    }
    res.json({ success: true });
  });

  app.post('/api/student/notifications/read-all', authenticateToken, requireRole('student'), (req: AuthRequest, res: Response) => {
    DB_NOTIFICATIONS.forEach(n => {
      if (n.userId === req.currentUser!.id) {
        n.read = true;
      }
    });
    res.json({ success: true, message: 'All notifications marked as read.' });
  });

  // --------------------------------------------------------------------------
  // SELLER PORTAL API ENDPOINTS (PROTECTED STRICTLY BY SELLER ROLE)
  // --------------------------------------------------------------------------

  // Seller Dashboard Overview
  app.get('/api/seller/dashboard', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const seller = req.currentUser!;
    const sellerProducts = DB_PRODUCTS.filter(p => p.sellerId === seller.id || !p.sellerId);
    
    // Find all orders that contain seller items
    const sellerOrders = DB_ORDERS.filter(o => o.sellerIds.includes(seller.id) || !o.sellerIds.length);
    
    const totalGrossRevenueINR = sellerOrders.reduce((sum, ord) => sum + ord.totalINR, 0);
    const totalGrossRevenueUSD = sellerOrders.reduce((sum, ord) => sum + ord.totalUSD, 0);
    const pendingFulfillments = sellerOrders.filter(o => o.status === 'Pending' || o.status === 'Processing').length;
    const lowStockAlerts = sellerProducts.filter(p => p.stockQuantity < 30).length;

    res.json({
      success: true,
      sellerProfile: seller.sellerProfile,
      kpis: {
        totalRevenueINR: totalGrossRevenueINR,
        totalRevenueUSD: totalGrossRevenueUSD,
        totalOrdersCount: sellerOrders.length,
        pendingOrdersCount: pendingFulfillments,
        activeListingsCount: sellerProducts.filter(p => p.status === 'active').length,
        lowStockAlertsCount: lowStockAlerts,
        storeRating: seller.sellerProfile?.rating || 4.9
      },
      recentOrders: sellerOrders.slice(0, 5),
      lowStockProducts: sellerProducts.filter(p => p.stockQuantity < 30).slice(0, 4)
    });
  });

  // Seller Product Inventory (Get all seller listings)
  app.get('/api/seller/products', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const seller = req.currentUser!;
    const products = DB_PRODUCTS.filter(p => p.sellerId === seller.id || !p.sellerId);
    res.json({ success: true, products, total: products.length });
  });

  // Create Product Listing
  app.post('/api/seller/products', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const seller = req.currentUser!;
    const body = req.body;

    if (!body.name || !body.category || !body.priceINR) {
      res.status(400).json({ error: 'Product name, category, and price are required.' });
      return;
    }

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: body.name,
      category: body.category,
      subject: body.subject || 'General Education',
      stage: body.stage || 'Undergraduate',
      grades: body.grades && body.grades.length > 0 ? body.grades : ['All Classes'],
      stream: body.stream || 'General',
      board: body.board || 'All Boards',
      yearOrSem: body.yearOrSem || '',
      brand: body.brand || seller.sellerProfile?.storeName || 'EduMart Verified Publisher',
      sellerId: seller.id,
      isVerifiedBrand: true,
      priceUSD: Number(body.priceUSD) || Math.round((Number(body.priceINR) / 30) * 100) / 100,
      priceINR: Number(body.priceINR),
      rating: 5.0,
      reviewsCount: 1,
      formatOrType: body.formatOrType || 'Paperback',
      stockQuantity: Number(body.stockQuantity) || 50,
      inStock: (Number(body.stockQuantity) || 50) > 0,
      badge: body.badge || (body.isStarterBundle ? 'Curriculum Pick' : 'New Release'),
      image: body.image || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
      description: body.description || 'Verified academic syllabus material with comprehensive coverage.',
      highlights: body.highlights && body.highlights.length ? body.highlights : [
        'Curriculum aligned with latest academic standards',
        'Directly supplied by verified publisher'
      ],
      isbn: body.isbn,
      isStarterBundle: Boolean(body.isStarterBundle),
      status: 'active'
    };

    DB_PRODUCTS.unshift(newProduct);

    res.status(201).json({
      success: true,
      product: newProduct,
      message: 'Product listed successfully on the marketplace!'
    });
  });

  // Edit Product Listing
  app.put('/api/seller/products/:id', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const prodId = req.params.id;
    const body = req.body;

    const index = DB_PRODUCTS.findIndex(p => p.id === prodId);
    if (index === -1) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }

    DB_PRODUCTS[index] = {
      ...DB_PRODUCTS[index],
      ...body,
      priceUSD: Number(body.priceUSD) || DB_PRODUCTS[index].priceUSD,
      priceINR: Number(body.priceINR) || DB_PRODUCTS[index].priceINR,
      stockQuantity: Number(body.stockQuantity) !== undefined ? Number(body.stockQuantity) : DB_PRODUCTS[index].stockQuantity,
      inStock: (Number(body.stockQuantity) || DB_PRODUCTS[index].stockQuantity) > 0
    };

    res.json({
      success: true,
      product: DB_PRODUCTS[index],
      message: 'Product listing updated successfully.'
    });
  });

  // Delete Product Listing
  app.delete('/api/seller/products/:id', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const prodId = req.params.id;
    const initialLen = DB_PRODUCTS.length;
    DB_PRODUCTS = DB_PRODUCTS.filter(p => p.id !== prodId);

    if (DB_PRODUCTS.length === initialLen) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }

    res.json({ success: true, message: 'Product listing deleted from marketplace.' });
  });

  // Quick Stock & Price Adjust
  app.patch('/api/seller/products/:id/stock', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const prodId = req.params.id;
    const { stockQuantity, priceINR } = req.body;

    const prod = DB_PRODUCTS.find(p => p.id === prodId);
    if (!prod) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }

    if (stockQuantity !== undefined) {
      prod.stockQuantity = Number(stockQuantity);
      prod.inStock = prod.stockQuantity > 0;
    }
    if (priceINR !== undefined) {
      prod.priceINR = Number(priceINR);
      prod.priceUSD = Math.round((Number(priceINR) / 30) * 100) / 100;
    }

    res.json({ success: true, product: prod, message: 'Inventory updated.' });
  });

  // Seller Orders Management
  app.get('/api/seller/orders', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const seller = req.currentUser!;
    const orders = DB_ORDERS.filter(o => o.sellerIds.includes(seller.id) || !o.sellerIds.length);
    res.json({ success: true, orders });
  });

  // Update Order Status & Dispatch Info (Pending -> Processing -> Shipped -> Delivered)
  app.patch('/api/seller/orders/:id/status', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const orderId = req.params.id;
    const { status, trackingNumber } = req.body;

    const order = DB_ORDERS.find(o => o.id === orderId);
    if (!order) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }

    order.status = status;
    if (trackingNumber) {
      order.trackingNumber = trackingNumber;
      order.deliveryEstimate = 'Expected in 1-2 days';
    }

    // Notify the student whose order this is
    DB_NOTIFICATIONS.unshift({
      id: `notif-${Date.now()}`,
      userId: order.studentId,
      role: 'student',
      title: `Order Status Update: ${status}`,
      message: `Your order ${order.orderNumber} status changed to ${status}.${trackingNumber ? ` Tracking: ${trackingNumber}` : ''}`,
      timestamp: new Date().toISOString(),
      read: false,
      type: 'order',
      linkTo: 'orders'
    });

    res.json({
      success: true,
      order,
      message: `Order status updated to ${status}.`
    });
  });

  // Seller Sales & Analytics
  app.get('/api/seller/sales', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const seller = req.currentUser!;
    const orders = DB_ORDERS.filter(o => o.sellerIds.includes(seller.id) || !o.sellerIds.length);
    
    const stageBreakdown: Record<string, number> = {
      School: 0,
      Undergraduate: 0,
      Diploma: 0,
      Postgraduate: 0,
      Research: 0
    };

    orders.forEach(o => {
      o.items.forEach(it => {
        const stage = it.stage || 'Undergraduate';
        if (stageBreakdown[stage] !== undefined) {
          stageBreakdown[stage] += it.priceINR * it.quantity;
        } else {
          stageBreakdown['Undergraduate'] += it.priceINR * it.quantity;
        }
      });
    });

    res.json({
      success: true,
      totalGrossINR: orders.reduce((acc, o) => acc + o.totalINR, 0),
      netPayoutINR: Math.round(orders.reduce((acc, o) => acc + o.totalINR, 0) * 0.94),
      platformFeeINR: Math.round(orders.reduce((acc, o) => acc + o.totalINR, 0) * 0.06),
      stageBreakdown,
      monthlySales: [
        { month: 'May 2026', revenueINR: 42500, ordersCount: 38 },
        { month: 'Jun 2026', revenueINR: 68900, ordersCount: 54 },
        { month: 'Jul 2026', revenueINR: 112000, ordersCount: 92 },
        { month: 'Aug 2026', revenueINR: 148500, ordersCount: 124 }
      ]
    });
  });

  // Seller Profile & Settings
  app.get('/api/seller/profile', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    res.json({ success: true, profile: req.currentUser });
  });

  app.put('/api/seller/profile', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const seller = req.currentUser!;
    const { name, sellerProfile } = req.body;

    const userIndex = SEED_USERS.findIndex(u => u.id === seller.id);
    if (userIndex !== -1) {
      if (name) SEED_USERS[userIndex].name = name;
      if (sellerProfile) {
        SEED_USERS[userIndex].sellerProfile = {
          ...SEED_USERS[userIndex].sellerProfile!,
          ...sellerProfile
        };
      }

      const { passwordHash, ...updated } = SEED_USERS[userIndex];
      res.json({ success: true, profile: updated, message: 'Seller store profile updated successfully.' });
      return;
    }

    res.status(404).json({ error: 'Seller record not found.' });
  });

  // Seller Notifications
  app.get('/api/seller/notifications', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const seller = req.currentUser!;
    const notifs = DB_NOTIFICATIONS.filter(n => n.userId === seller.id || n.role === 'seller');
    res.json({ success: true, notifications: notifs });
  });

  app.patch('/api/seller/notifications/:id/read', authenticateToken, requireRole('seller'), (req: AuthRequest, res: Response) => {
    const notifId = req.params.id;
    const notif = DB_NOTIFICATIONS.find(n => n.id === notifId);
    if (notif) notif.read = true;
    res.json({ success: true });
  });

  // --------------------------------------------------------------------------
  // PUBLIC / GENERAL CATALOG API
  // --------------------------------------------------------------------------
  app.get('/api/products', (req: Request, res: Response) => {
    const { stage, query, category } = req.query;
    let results = [...DB_PRODUCTS];

    if (stage && stage !== 'All') {
      results = results.filter(p => p.stage === stage || p.stage === 'All');
    }

    if (category && category !== 'All') {
      results = results.filter(p => p.category === category);
    }

    if (query && typeof query === 'string' && query.trim()) {
      const q = query.toLowerCase().trim();
      results = results.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.subject.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.grades.some(g => g.toLowerCase().includes(q))
      );
    }

    res.json({ success: true, products: results, count: results.length });
  });

  app.get('/api/products/:id', (req: Request, res: Response) => {
    const prod = DB_PRODUCTS.find(p => p.id === req.params.id);
    if (!prod) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json({ success: true, product: prod });
  });

  // --------------------------------------------------------------------------
  // VITE DEV MIDDLEWARE / STATIC ASSETS
  // --------------------------------------------------------------------------
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EduMart full-stack server running at http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
