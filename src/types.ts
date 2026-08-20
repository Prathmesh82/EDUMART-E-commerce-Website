export type UserRole = 'student' | 'seller';

export type StudentViewMode = 
  | 'student-home'
  | 'student-dashboard' 
  | 'student-catalog' 
  | 'student-product-detail' 
  | 'student-orders' 
  | 'student-wishlist'
  | 'student-profile' 
  | 'student-notifications' 
  | 'student-settings';

export type SellerViewMode = 
  | 'seller-dashboard' 
  | 'seller-products' 
  | 'seller-add-product' 
  | 'seller-orders' 
  | 'seller-sales' 
  | 'seller-profile' 
  | 'seller-notifications' 
  | 'seller-settings';

export type AppViewMode = 
  | 'auth' 
  | 'forbidden-403' 
  | StudentViewMode 
  | SellerViewMode;

export type ViewMode = AppViewMode | 'home' | 'catalog' | 'seller' | 'product-detail';

export type EducationStage = 
  | 'School' 
  | 'Diploma' 
  | 'Undergraduate' 
  | 'Postgraduate' 
  | 'Research';

export type SchoolSubStage = 'Primary (1st-5th)' | 'Secondary (6th-10th)' | 'Higher Secondary (11th-12th)';

export interface EducationLevelOption {
  id: string;
  name: string;
  stage: EducationStage;
  subStage?: string;
  availableBoards?: string[];
  streams?: string[];
  specializations?: string[];
  years?: string[];
  semesters?: string[];
  description?: string;
  iconName?: string;
}

export interface AcademicProfile {
  stage: EducationStage;
  courseOrClass: string;
  board?: string;
  streamOrSpecialization?: string;
  year?: string;
  semester?: string;
  label: string; // e.g. "B.Tech Computer Science — 2nd Year (Semester 3)" or "10th Standard — CBSE"
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface SellerProfileData {
  storeName: string;
  businessType: 'Publisher' | 'Distributor' | 'Author' | 'Bookstore' | 'Lab Supplier';
  gstinOrTaxId: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  rating: number;
  totalSales: number;
  verified: boolean;
  bankAccount: {
    accountHolder: string;
    accountNumber: string;
    ifscOrRouting: string;
    bankName: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  academicProfile?: AcademicProfile;
  institution?: string;
  studentId?: string;
  shippingAddress?: ShippingAddress;
  sellerProfile?: SellerProfileData;
}

export type ProductCategory = 
  | 'Textbooks' 
  | 'Stationery' 
  | 'Calculators & Electronics' 
  | 'Exam Prep Guides' 
  | 'Notebooks' 
  | 'Lab Essentials'
  | 'Reference Books'
  | 'Question Banks'
  | 'Starter Kits';

export interface ProductReview {
  id: string;
  productId: string;
  userId?: string;
  userName: string;
  userRole?: 'student' | 'seller';
  academicLevel?: string; // e.g. "B.Tech CSE 2nd Year" or "10th CBSE"
  rating: number; // 1 to 5
  title?: string;
  comment: string;
  helpfulCount: number;
  verifiedPurchase?: boolean;
  createdAt: string;
  recommendedUse?: string; // e.g. "Semester Exam Prep", "Class Notes", "Competitive Entrance"
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  subject: string;
  stage: EducationStage | 'All';
  grades: string[]; // e.g. ['1st Standard', '10th Standard', '12th Science', 'B.Tech', 'MBA']
  stream?: string; // e.g. 'Science', 'Commerce', 'Computer Science', 'Finance'
  board?: string; // 'CBSE', 'ICSE', 'State Board', 'All Boards'
  yearOrSem?: string; // '1st Year', '2nd Year', 'Sem 3', 'Semester 1'
  brand: string;
  sellerId?: string;
  isVerifiedBrand?: boolean;
  priceUSD: number;
  priceINR: number;
  rating: number;
  reviewsCount: number;
  reviews?: ProductReview[];
  formatOrType: string; // e.g. 'Paperback', 'Hardware', 'Stationery', 'Notebooks', 'Kit Bundle', 'Hardcover'
  stockQuantity: number;
  inStock: boolean;
  badge?: string; // 'Few Left', 'Bestseller', 'Curriculum Pick', 'Topper Choice', 'Prescribed Syllabus'
  image: string;
  description: string;
  highlights?: string[];
  isbn?: string;
  authorOrManufacturer?: string;
  recommendedFor?: string[]; // list of academic profiles
  isStarterBundle?: boolean;
  status?: 'active' | 'draft' | 'archived';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterState {
  stage?: EducationStage | 'All';
  course?: string;
  stream?: string;
  category: string;
  priceRange: [number, number];
  brand: string[];
  rating: number | null;
  availability: 'all' | 'in-stock' | 'few-left';
  searchQuery?: string;
}

export interface SellerProductForm {
  id?: string;
  name: string;
  description: string;
  category: string;
  subject: string;
  stage: EducationStage;
  grades: string[];
  stream: string;
  board?: string;
  yearOrSem?: string;
  image: string;
  priceUSD: number;
  priceINR: number;
  brand: string;
  stockQuantity: number;
  formatOrType: string;
  highlights: string[];
  isbn?: string;
  isStarterBundle?: boolean;
  status: 'active' | 'draft' | 'archived';
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  priceUSD: number;
  priceINR: number;
  image: string;
  category: string;
  stage?: string;
  sellerId?: string;
}

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  date: string;
  items: OrderItem[];
  totalUSD: number;
  totalINR: number;
  status: OrderStatus;
  shippingAddress: ShippingAddress;
  trackingNumber?: string;
  deliveryEstimate?: string;
  paymentMethod: 'UPI' | 'Credit Card' | 'Net Banking' | 'Cash on Delivery';
  paymentStatus: 'Paid' | 'Pending';
  sellerIds: string[];
}

export interface SellerOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  items: { productId: string; productName: string; quantity: number; price: number; image?: string }[];
  totalAmount: number;
  date: string;
  status: OrderStatus;
  address: string;
  trackingNumber?: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  role: UserRole;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'order' | 'system' | 'stock' | 'academic' | 'promo';
  linkTo?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface WishlistItem {
  id: string; // usually product.id
  productId: string;
  userId?: string;
  product: Product;
  addedAt: string;
  notes?: string;
}

