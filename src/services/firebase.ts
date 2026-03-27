import { initializeApp } from 'firebase/app';
import {
  getDatabase,
  ref,
  set,
  get,
  remove,
  onValue,
  update
} from 'firebase/database';
import { ContentItem } from '../types';

// Firebase Configuration
const firebaseConfig = {
  apiKey: 'AIzaSyDjwupqhQHaj62a9qfeU-xI4dBM6nK50iI',
  authDomain: 'drama-play.firebaseapp.com',
  projectId: 'drama-play',
  storageBucket: 'drama-play.firebasestorage.app',
  messagingSenderId: '504494873541',
  appId: '1:504494873541:web:2bc37c77c295f7c43809ac',
  measurementId: 'G-FKW6G72MJY',
  databaseURL: 'https://drama-play-default-rtdb.asia-southeast1.firebasedatabase.app'
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Types
export interface FirebaseContentItem extends Omit<ContentItem, 'id'> {
  id: string;
  createdAt: number;
  updatedAt: number;
  createdBy?: string;
}

// ============================================
// CONTENT MANAGEMENT
// ============================================

/**
 * Remove undefined values from an object (Firebase doesn't accept undefined)
 */
function removeUndefinedValues(obj: Record<string, any>): Record<string, any> {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => value !== undefined)
  );
}

/**
 * Add new content to Firebase database
 */
export async function addContentToFirebase(
  content: Omit<ContentItem, 'id'>,
  createdBy: string = 'admin'
): Promise<string> {
  try {
    // Generate ID (timestamp + random)
    const newId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const newContent: FirebaseContentItem = {
      ...content,
      id: newId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      createdBy
    } as FirebaseContentItem;

    // Remove undefined values - Firebase doesn't accept undefined in objects
    const cleanContent = removeUndefinedValues(newContent as Record<string, any>);

    await set(ref(database, `contents/${newId}`), cleanContent);
    console.log('✅ Content added successfully:', newId);
    return newId;
  } catch (error) {
    console.error('❌ Error adding content:', error);
    throw new Error(`Failed to add content: ${(error as Error).message}`);
  }
}

/**
 * Get all content from Firebase
 */
export async function getAllContentsFromFirebase(): Promise<FirebaseContentItem[]> {
  try {
    const contentsRef = ref(database, 'contents');
    const snapshot = await get(contentsRef);

    if (!snapshot.exists()) {
      return [];
    }

    const contentsObj = snapshot.val();
    return Object.values(contentsObj) as FirebaseContentItem[];
  } catch (error) {
    console.error('❌ Error fetching contents:', error);
    throw new Error(`Failed to fetch contents: ${(error as Error).message}`);
  }
}

/**
 * Get single content by ID
 */
export async function getContentFromFirebase(
  contentId: string
): Promise<FirebaseContentItem | null> {
  try {
    const contentRef = ref(database, `contents/${contentId}`);
    const snapshot = await get(contentRef);

    if (!snapshot.exists()) {
      return null;
    }

    return snapshot.val() as FirebaseContentItem;
  } catch (error) {
    console.error('❌ Error fetching content:', error);
    throw new Error(`Failed to fetch content: ${(error as Error).message}`);
  }
}

/**
 * Update existing content
 */
export async function updateContentInFirebase(
  contentId: string,
  updates: Partial<Omit<FirebaseContentItem, 'id' | 'createdAt' | 'createdBy'>>
): Promise<void> {
  try {
    const contentRef = ref(database, `contents/${contentId}`);
    const updateData = {
      ...updates,
      updatedAt: Date.now()
    };

    // Remove undefined values - Firebase doesn't accept undefined in objects
    const cleanUpdateData = removeUndefinedValues(updateData);

    await update(contentRef, cleanUpdateData);
    console.log('✅ Content updated successfully:', contentId);
  } catch (error) {
    console.error('❌ Error updating content:', error);
    throw new Error(`Failed to update content: ${(error as Error).message}`);
  }
}

/**
 * Delete content by ID
 */
export async function deleteContentFromFirebase(contentId: string): Promise<void> {
  try {
    const contentRef = ref(database, `contents/${contentId}`);
    await remove(contentRef);
    console.log('✅ Content deleted successfully:', contentId);
  } catch (error) {
    console.error('❌ Error deleting content:', error);
    throw new Error(`Failed to delete content: ${(error as Error).message}`);
  }
}

/**
 * Listen for real-time updates to all contents
 */
export function listenToContents(
  callback: (contents: FirebaseContentItem[]) => void,
  onError?: (error: Error) => void
): () => void {
  try {
    const contentsRef = ref(database, 'contents');

    const unsubscribe = onValue(
      contentsRef,
      (snapshot) => {
        if (!snapshot.exists()) {
          callback([]);
          return;
        }

        const contentsObj = snapshot.val();
        const contents = Object.values(contentsObj) as FirebaseContentItem[];
        callback(contents);
      },
      (error) => {
        console.error('❌ Error listening to contents:', error);
        onError?.(new Error(`Failed to listen to contents: ${error.message}`));
      }
    );

    return unsubscribe;
  } catch (error) {
    console.error('❌ Error setting up listener:', error);
    throw new Error(`Failed to set up listener: ${(error as Error).message}`);
  }
}

// ============================================
// AD PLACEMENTS MANAGEMENT
// ============================================

export interface AdPlacementFirebase {
  id: string;
  name: string;
  provider: 'adsterra' | 'custom' | 'starlink';
  scriptCode: string;
  location:
    | 'homepage-top'
    | 'homepage-between'
    | 'player-pre'
    | 'player-sidebar'
    | 'footer'
    | 'sidebar';
  isActive: boolean;
  impressions: number;
  clicks: number;
  createdAt: number;
  updatedAt: number;
}

/**
 * Add new ad placement
 */
export async function addAdPlacementToFirebase(
  placement: Omit<AdPlacementFirebase, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  try {
    const placementId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const newPlacement: AdPlacementFirebase = {
      ...placement,
      id: placementId,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    await set(ref(database, `adPlacements/${placementId}`), newPlacement);
    console.log('✅ Ad placement added successfully:', placementId);
    return placementId;
  } catch (error) {
    console.error('❌ Error adding ad placement:', error);
    throw new Error(`Failed to add ad placement: ${(error as Error).message}`);
  }
}

/**
 * Get all ad placements
 */
export async function getAllAdPlacementsFromFirebase(): Promise<AdPlacementFirebase[]> {
  try {
    const placementsRef = ref(database, 'adPlacements');
    const snapshot = await get(placementsRef);

    if (!snapshot.exists()) {
      return [];
    }

    const placementsObj = snapshot.val();
    return Object.values(placementsObj) as AdPlacementFirebase[];
  } catch (error) {
    console.error('❌ Error fetching ad placements:', error);
    throw new Error(`Failed to fetch ad placements: ${(error as Error).message}`);
  }
}

/**
 * Update ad placement
 */
export async function updateAdPlacementInFirebase(
  placementId: string,
  updates: Partial<Omit<AdPlacementFirebase, 'id' | 'createdAt'>>
): Promise<void> {
  try {
    const updateData = {
      ...updates,
      updatedAt: Date.now()
    };

    await update(ref(database, `adPlacements/${placementId}`), updateData);
    console.log('✅ Ad placement updated successfully:', placementId);
  } catch (error) {
    console.error('❌ Error updating ad placement:', error);
    throw new Error(`Failed to update ad placement: ${(error as Error).message}`);
  }
}

/**
 * Delete ad placement
 */
export async function deleteAdPlacementFromFirebase(placementId: string): Promise<void> {
  try {
    await remove(ref(database, `adPlacements/${placementId}`));
    console.log('✅ Ad placement deleted successfully:', placementId);
  } catch (error) {
    console.error('❌ Error deleting ad placement:', error);
    throw new Error(`Failed to delete ad placement: ${(error as Error).message}`);
  }
}

/**
 * Listen for real-time updates to ad placements
 */
export function listenToAdPlacements(
  callback: (placements: AdPlacementFirebase[]) => void,
  onError?: (error: Error) => void
): () => void {
  try {
    const placementsRef = ref(database, 'adPlacements');

    const unsubscribe = onValue(
      placementsRef,
      (snapshot) => {
        if (!snapshot.exists()) {
          callback([]);
          return;
        }

        const placementsObj = snapshot.val();
        const placements = Object.values(placementsObj) as AdPlacementFirebase[];
        callback(placements);
      },
      (error) => {
        console.error('❌ Error listening to ad placements:', error);
        onError?.(new Error(`Failed to listen to ad placements: ${error.message}`));
      }
    );

    return unsubscribe;
  } catch (error) {
    console.error('❌ Error setting up ad placements listener:', error);
    throw new Error(
      `Failed to set up ad placements listener: ${(error as Error).message}`
    );
  }
}

// ============================================
// ADMIN USERS MANAGEMENT
// ============================================

export interface AdminUserFirebase {
  email: string;
  addedAt: number;
  addedBy: string;
  role: 'admin' | 'super_admin';
}

/**
 * Add admin user
 */
export async function addAdminUserToFirebase(
  email: string,
  addedBy: string,
  role: 'admin' | 'super_admin' = 'admin'
): Promise<void> {
  try {
    const adminUser: AdminUserFirebase = {
      email,
      addedAt: Date.now(),
      addedBy,
      role
    };

    await set(ref(database, `admins/${email.replace(/\./g, '_')}`), adminUser);
    console.log('✅ Admin user added successfully:', email);
  } catch (error) {
    console.error('❌ Error adding admin user:', error);
    throw new Error(`Failed to add admin user: ${(error as Error).message}`);
  }
}

/**
 * Get all admin users
 */
export async function getAllAdminUsersFromFirebase(): Promise<AdminUserFirebase[]> {
  try {
    const adminsRef = ref(database, 'admins');
    const snapshot = await get(adminsRef);

    if (!snapshot.exists()) {
      return [];
    }

    const adminsObj = snapshot.val();
    return Object.values(adminsObj) as AdminUserFirebase[];
  } catch (error) {
    console.error('❌ Error fetching admin users:', error);
    throw new Error(`Failed to fetch admin users: ${(error as Error).message}`);
  }
}

/**
 * Remove admin user
 */
export async function removeAdminUserFromFirebase(email: string): Promise<void> {
  try {
    await remove(ref(database, `admins/${email.replace(/\./g, '_')}`));
    console.log('✅ Admin user removed successfully:', email);
  } catch (error) {
    console.error('❌ Error removing admin user:', error);
    throw new Error(`Failed to remove admin user: ${(error as Error).message}`);
  }
}

/**
 * Listen for real-time updates to admin users
 */
export function listenToAdminUsers(
  callback: (admins: AdminUserFirebase[]) => void,
  onError?: (error: Error) => void
): () => void {
  try {
    const adminsRef = ref(database, 'admins');

    const unsubscribe = onValue(
      adminsRef,
      (snapshot) => {
        if (!snapshot.exists()) {
          callback([]);
          return;
        }

        const adminsObj = snapshot.val();
        const admins = Object.values(adminsObj) as AdminUserFirebase[];
        callback(admins);
      },
      (error) => {
        console.error('❌ Error listening to admin users:', error);
        onError?.(new Error(`Failed to listen to admin users: ${error.message}`));
      }
    );

    return unsubscribe;
  } catch (error) {
    console.error('❌ Error setting up admin users listener:', error);
    throw new Error(
      `Failed to set up admin users listener: ${(error as Error).message}`
    );
  }
}

// ============================================
// HEALTH CHECK
// ============================================

/**
 * Check Firebase connection status
 */
export async function checkFirebaseConnection(): Promise<boolean> {
  try {
    const healthRef = ref(database, '.info/connected');
    const snapshot = await get(healthRef);
    return snapshot.val() === true;
  } catch (error) {
    console.error('❌ Firebase connection check failed:', error);
    return false;
  }
}

export default database;
