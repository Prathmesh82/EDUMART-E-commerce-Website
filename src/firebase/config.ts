import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  getDoc,
  setDoc, 
  updateDoc, 
  deleteDoc, 
  collection, 
  getDocs, 
  query, 
  where,
  getDocFromServer
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { Product, WishlistItem, Order, ProductReview, User } from '../types';

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// CRITICAL: The app will break without this line
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Connection Validation on Boot as mandated by Firebase Skill
export async function validateFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log('Firebase Firestore connection verified.');
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Please check your Firebase configuration or network connectivity.');
    } else {
      console.log('Firestore connection initialized.');
    }
    return false;
  }
}

// -------------------------------------------------------------
// FIRESTORE SERVICES: WISHLIST / SAVED ITEMS
// -------------------------------------------------------------
const WISHLIST_LOCAL_KEY = 'edumart_student_wishlist_v1';

export async function getStudentWishlist(userId?: string): Promise<WishlistItem[]> {
  if (!userId) {
    try {
      const local = localStorage.getItem(WISHLIST_LOCAL_KEY);
      return local ? JSON.parse(local) : [];
    } catch {
      return [];
    }
  }

  const path = `users/${userId}/wishlist`;
  try {
    const snap = await getDocs(collection(db, 'users', userId, 'wishlist'));
    const items: WishlistItem[] = [];
    snap.forEach((d) => {
      items.push(d.data() as WishlistItem);
    });
    // Sync to local storage for instant offline / cache access
    localStorage.setItem(WISHLIST_LOCAL_KEY, JSON.stringify(items));
    return items;
  } catch (error) {
    console.warn('Fetching wishlist from local cache fallback:', error);
    try {
      const local = localStorage.getItem(WISHLIST_LOCAL_KEY);
      return local ? JSON.parse(local) : [];
    } catch {
      return [];
    }
  }
}

export async function saveStudentWishlistItem(userId: string | undefined, item: WishlistItem): Promise<void> {
  // Always update local cache first for instant UI response
  try {
    const local = localStorage.getItem(WISHLIST_LOCAL_KEY);
    const list: WishlistItem[] = local ? JSON.parse(local) : [];
    const exists = list.some((i) => i.productId === item.productId);
    const updated = exists ? list.map((i) => (i.productId === item.productId ? item : i)) : [item, ...list];
    localStorage.setItem(WISHLIST_LOCAL_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Local wishlist save error', e);
  }

  if (userId) {
    const path = `users/${userId}/wishlist/${item.productId}`;
    try {
      await setDoc(doc(db, 'users', userId, 'wishlist', item.productId), {
        id: item.productId,
        productId: item.productId,
        userId,
        product: item.product,
        addedAt: item.addedAt,
        notes: item.notes || ''
      });
    } catch (error) {
      console.warn('Could not sync wishlist to Firestore, kept in local storage:', error);
    }
  }
}

export async function removeStudentWishlistItem(userId: string | undefined, productId: string): Promise<void> {
  // Update local cache
  try {
    const local = localStorage.getItem(WISHLIST_LOCAL_KEY);
    if (local) {
      const list: WishlistItem[] = JSON.parse(local);
      const filtered = list.filter((i) => i.productId !== productId);
      localStorage.setItem(WISHLIST_LOCAL_KEY, JSON.stringify(filtered));
    }
  } catch (e) {
    console.error('Local wishlist remove error', e);
  }

  if (userId) {
    try {
      await deleteDoc(doc(db, 'users', userId, 'wishlist', productId));
    } catch (error) {
      console.warn('Could not delete from Firestore, removed from local storage:', error);
    }
  }
}

// -------------------------------------------------------------
// FIRESTORE SERVICES: USER PROFILE
// -------------------------------------------------------------
export async function syncUserProfileToFirestore(user: User): Promise<void> {
  const path = `users/${user.id}`;
  try {
    await setDoc(doc(db, 'users', user.id), {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      institution: user.institution || '',
      studentId: user.studentId || '',
      academicProfile: user.academicProfile || null,
      updatedAt: new Date().toISOString()
    }, { merge: true });
  } catch (error) {
    console.warn('Could not sync user profile to Firestore:', error);
  }
}

// Trigger initial connection check
validateFirestoreConnection();
