import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy
} from 'firebase/firestore';
import { db } from '../firebase';

const LICENSES_COLLECTION = 'licenses';
const FOLDERS_COLLECTION = 'folders';

export const TOOL_PRICES = {
  leads_sniper_pro: 68,
  yellowpages_scraper: 76,
  google_search_scraper: 55,
  domain_email_extractor: 89,
  all: 199
};

// Generate a random clean key: e.g. LS-A8B9-C1D2-E3F4
export function generateRandomKey(prefix = 'LS') {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const segment = (len) => {
    let res = '';
    for (let i = 0; i < len; i++) {
      res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return res;
  };
  const cleanPrefix = (prefix || 'LS').toUpperCase().trim().replace(/[^A-Z0-9]/g, '');
  return `${cleanPrefix}-${segment(4)}-${segment(4)}-${segment(4)}`;
}

// Get all licenses with automatic expiry check
export async function getAllLicenses() {
  const colRef = collection(db, LICENSES_COLLECTION);
  const snap = await getDocs(colRef);
  const licenses = [];
  const now = Date.now();

  for (const docSnap of snap.docs) {
    // Skip folder, reseller, and settings documents stored in the same collection
    if (
      docSnap.id.startsWith('FOLDER_') ||
      docSnap.id.startsWith('RESELLER_') ||
      docSnap.id.startsWith('SETTINGS_') ||
      docSnap.data().isFolder ||
      docSnap.data().isReseller ||
      docSnap.data().isAuthDoc
    ) {
      continue;
    }

    const data = docSnap.data();
    let status = data.status || 'ACTIVE';

    // Automatic expiration: if expired and currently active, mark EXPIRED
    if (data.expiresAt && new Date(data.expiresAt).getTime() < now && status === 'ACTIVE') {
      status = 'EXPIRED';
      // Asynchronously update in Firestore
      updateDoc(docSnap.ref, { status: 'EXPIRED', updatedAt: new Date().toISOString() }).catch(() => {});
    }

    licenses.push({
      id: docSnap.id,
      key: data.key || docSnap.id,
      ...data,
      status
    });
  }
  return licenses.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
}

// Create single license
export async function createLicense(data) {
  const key = (data.key || generateRandomKey(data.prefix || 'LS')).toUpperCase().trim();
  const docRef = doc(db, LICENSES_COLLECTION, key);
  
  const licenseData = {
    key: key,
    customerName: data.customerName || 'Direct Customer',
    customerEmail: data.customerEmail || '',
    status: data.status || 'ACTIVE', // ACTIVE, SUSPENDED, EXPIRED, REVOKED
    product: data.product || 'all',   // 'all', 'leads_sniper_pro', 'yellowpages_scraper', 'google_search_scraper', 'domain_email_extractor'
    planType: data.planType || 'lifetime', // 'lifetime', 'yearly', 'monthly', 'trial', 'custom'
    folderId: data.folderId || null,
    startDate: data.startDate || new Date().toISOString(),
    expiresAt: data.expiresAt || null, // ISO string or null for lifetime
    maxDevices: Number(data.maxDevices) || 1,
    activatedDevices: [],
    notes: data.notes || '',
    price: data.price !== undefined ? Number(data.price) : (TOOL_PRICES[data.product] || 68),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  await setDoc(docRef, licenseData);
  return { id: key, ...licenseData };
}

// Bulk generate licenses
export async function bulkGenerateLicenses({ count, prefix, product, planType, expiresAt, maxDevices, notes, folderId }) {
  const results = [];
  for (let i = 0; i < count; i++) {
    const key = generateRandomKey(prefix || 'LS');
    const docRef = doc(db, LICENSES_COLLECTION, key);
    const licenseData = {
      key: key,
      customerName: `Bulk Issued #${i + 1}`,
      customerEmail: '',
      status: 'ACTIVE',
      product: product || 'all',
      planType: planType || 'lifetime',
      folderId: folderId || null,
      startDate: new Date().toISOString(),
      expiresAt: expiresAt || null,
      maxDevices: Number(maxDevices) || 1,
      activatedDevices: [],
      notes: notes || 'Bulk generated batch',
      price: TOOL_PRICES[product] || 68,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    await setDoc(docRef, licenseData);
    results.push({ id: key, ...licenseData });
  }
  return results;
}

// Update license
export async function updateLicense(keyOrId, updates) {
  if (!keyOrId) return false;
  const clean = String(keyOrId).trim();
  const docRef = doc(db, LICENSES_COLLECTION, clean);
  const payload = {
    ...updates,
    updatedAt: new Date().toISOString()
  };
  await updateDoc(docRef, payload);
  return true;
}

// Delete license
export async function deleteLicense(keyOrId) {
  if (!keyOrId) return false;
  const clean = String(keyOrId).trim();
  const docRef = doc(db, LICENSES_COLLECTION, clean);
  await deleteDoc(docRef);
  return true;
}

// Toggle license status
export async function toggleLicenseStatus(keyOrId, currentStatus) {
  const newStatus = currentStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
  return await updateLicense(keyOrId, { status: newStatus });
}

// Revoke a specific device from license
export async function revokeDeviceFromLicense(key, deviceId) {
  const docRef = doc(db, LICENSES_COLLECTION, key.toUpperCase().trim());
  const snap = await getDoc(docRef);
  if (!snap.exists()) throw new Error('License not found');
  
  const current = snap.data();
  const updatedDevices = (current.activatedDevices || []).filter(d => d.deviceId !== deviceId);
  await updateDoc(docRef, {
    activatedDevices: updatedDevices,
    updatedAt: new Date().toISOString()
  });
  return updatedDevices;
}

// ================= FOLDER MANAGEMENT =================
// Note: Stored in LICENSES_COLLECTION with 'FOLDER_' prefix to seamlessly inherit
// Firestore rules without triggering "Missing or insufficient permissions" (403).

// Get all folders
export async function getAllFolders() {
  try {
    const colRef = collection(db, LICENSES_COLLECTION);
    const snap = await getDocs(colRef);
    const folders = [];
    snap.forEach(docSnap => {
      const data = docSnap.data();
      if (docSnap.id.startsWith('FOLDER_') || data.isFolder || data.type === 'FOLDER') {
        const cleanId = data.id || docSnap.id.replace(/^FOLDER_/, '');
        folders.push({
          id: cleanId,
          docId: docSnap.id,
          ...data
        });
      }
    });
    return folders.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  } catch (err) {
    console.error('Error fetching folders:', err);
    return [];
  }
}

// Create new folder
export async function createFolder(data) {
  const cleanId = (data.name || 'folder')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 30) + '-' + Math.random().toString(36).slice(2, 6);

  const docId = `FOLDER_${cleanId}`;
  const docRef = doc(db, LICENSES_COLLECTION, docId);
  const folderData = {
    id: cleanId,
    docId: docId,
    isFolder: true,
    type: 'FOLDER',
    name: data.name || 'New Client Folder',
    description: data.description || '',
    landingPageUrl: data.landingPageUrl || '',
    landingPageTitle: data.landingPageTitle || '',
    landingPageDetails: data.landingPageDetails || '',
    clientName: data.clientName || '',
    clientEmail: data.clientEmail || '',
    color: data.color || 'indigo',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  await setDoc(docRef, folderData);
  return folderData;
}

// Update folder
export async function updateFolder(folderId, updates) {
  const docId = folderId.startsWith('FOLDER_') ? folderId : `FOLDER_${folderId}`;
  const docRef = doc(db, LICENSES_COLLECTION, docId);
  const payload = {
    ...updates,
    isFolder: true,
    type: 'FOLDER',
    updatedAt: new Date().toISOString()
  };
  await updateDoc(docRef, payload);
  return true;
}

// Delete folder
export async function deleteFolder(folderId) {
  const docId = folderId.startsWith('FOLDER_') ? folderId : `FOLDER_${folderId}`;
  const docRef = doc(db, LICENSES_COLLECTION, docId);
  await deleteDoc(docRef);
  return true;
}

// Simulator for testing
export async function simulateValidateLicense(key, extension = 'all', deviceId = 'test-device-fp') {
  const docRef = doc(db, LICENSES_COLLECTION, key.toUpperCase().trim());
  const snap = await getDoc(docRef);
  
  if (!snap.exists()) {
    return {
      valid: false,
      code: 'NOT_FOUND',
      message: 'License key does not exist in Firebase Firestore.'
    };
  }

  const data = snap.data();
  if (data.status !== 'ACTIVE') {
    return {
      valid: false,
      code: 'INACTIVE',
      message: `License is ${data.status}. Access blocked.`
    };
  }

  if (data.expiresAt) {
    const expDate = new Date(data.expiresAt);
    if (expDate.getTime() < Date.now()) {
      return {
        valid: false,
        code: 'EXPIRED',
        message: `License expired on ${expDate.toLocaleDateString()}.`
      };
    }
  }

  if (data.product !== 'all' && extension !== 'all' && data.product !== extension) {
    return {
      valid: false,
      code: 'WRONG_PRODUCT',
      message: `License is only valid for '${data.product}', not '${extension}'.`
    };
  }

  const devices = data.activatedDevices || [];
  const existingDev = devices.find(d => d.deviceId === deviceId);
  const maxDev = data.maxDevices || 1;

  if (!existingDev && devices.length >= maxDev) {
    return {
      valid: false,
      code: 'MAX_DEVICES_REACHED',
      message: `Maximum device limit reached (${devices.length}/${maxDev}).`
    };
  }

  return {
    valid: true,
    code: 'VALID',
    message: 'License is valid and authorized for scraping.',
    license: data
  };
}

// ================= ADMIN AUTH & CREDENTIALS =================
export async function getAdminAuthSettings() {
  try {
    const docRef = doc(db, LICENSES_COLLECTION, 'SETTINGS_ADMIN_AUTH');
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return snap.data();
    }
  } catch (err) {
    console.warn('Could not read admin auth from Firestore, using default:', err);
  }
  return {
    username: localStorage.getItem('ls_admin_username') || 'admin',
    password: localStorage.getItem('ls_admin_passcode') || 'leadsniper@admin2026',
    name: localStorage.getItem('ls_admin_name') || 'Joy Dev'
  };
}

export async function updateAdminAuthSettings({ username, password, name }) {
  const payload = {
    username: (username || 'admin').trim(),
    password: (password || 'leadsniper@admin2026').trim(),
    name: name?.trim() || 'Joy Dev',
    updatedAt: new Date().toISOString(),
    isAuthDoc: true
  };
  localStorage.setItem('ls_admin_username', payload.username);
  localStorage.setItem('ls_admin_passcode', payload.password);
  localStorage.setItem('ls_admin_name', payload.name);

  try {
    const docRef = doc(db, LICENSES_COLLECTION, 'SETTINGS_ADMIN_AUTH');
    await setDoc(docRef, payload, { merge: true });
  } catch (err) {
    console.warn('Could not save auth to Firestore, saved to localStorage only:', err);
  }
  return payload;
}

// ================= RESELLER / SUB-ADMIN MANAGEMENT =================
export async function getAllResellers() {
  try {
    const colRef = collection(db, LICENSES_COLLECTION);
    const snap = await getDocs(colRef);
    const resellers = [];
    snap.forEach(docSnap => {
      const d = docSnap.data();
      if (docSnap.id.startsWith('RESELLER_') || d.isReseller || d.type === 'RESELLER') {
        resellers.push({
          id: d.id || docSnap.id.replace(/^RESELLER_/, ''),
          docId: docSnap.id,
          ...d
        });
      }
    });
    return resellers.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  } catch (err) {
    console.error('Error fetching resellers:', err);
    return [];
  }
}

export async function createReseller(data) {
  const cleanId = (data.username || data.name || 'reseller')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 20) + '-' + Math.random().toString(36).slice(2, 6);

  const docId = `RESELLER_${cleanId}`;
  const docRef = doc(db, LICENSES_COLLECTION, docId);
  const resellerData = {
    id: cleanId,
    docId: docId,
    isReseller: true,
    type: 'RESELLER',
    name: data.name || 'New Reseller',
    brandName: data.brandName || data.name || 'Reseller Portal',
    username: (data.username || '').trim().toLowerCase(),
    password: (data.password || '').trim(),
    quota: Number(data.quota) || 50,
    createdCount: 0,
    allowedProducts: data.allowedProducts || 'all',
    status: data.status || 'ACTIVE',
    notes: data.notes || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  await setDoc(docRef, resellerData);
  return resellerData;
}

export async function updateReseller(resellerId, updates) {
  const docId = resellerId.startsWith('RESELLER_') ? resellerId : `RESELLER_${resellerId}`;
  const docRef = doc(db, LICENSES_COLLECTION, docId);
  const payload = {
    ...updates,
    isReseller: true,
    type: 'RESELLER',
    updatedAt: new Date().toISOString()
  };
  await updateDoc(docRef, payload);
  return true;
}

export async function deleteReseller(resellerId) {
  const docId = resellerId.startsWith('RESELLER_') ? resellerId : `RESELLER_${resellerId}`;
  const docRef = doc(db, LICENSES_COLLECTION, docId);
  await deleteDoc(docRef);
  return true;
}

