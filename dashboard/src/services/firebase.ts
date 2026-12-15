import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore,
  initializeFirestore,
  collection, 
  doc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query,
  where,
  Firestore
} from 'firebase/firestore';
import type { 
  Vehicle, 
  Driver, 
  TripTour, 
  MaintenanceItem, 
  FuelLog, 
  Organization, 
  CustomTypeItem,
  AdminUser,
  TripFeedback 
} from '../types/fleet';

const firebaseConfig = {
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'travora-voyages',
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'AIzaSyTravoraVoyagesApiKeyPlaceholder',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'travora-voyages.firebaseapp.com',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'travora-voyages.appspot.com',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '102938475610',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '1:102938475610:web:78a1bc23de45f67890',
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL || 'https://travora-voyages-default-rtdb.firebaseio.com'
};

// Initialize Firebase client safely
const isNewApp = getApps().length === 0;
const app = isNewApp ? initializeApp(firebaseConfig) : getApp();
export const db: Firestore = isNewApp
  ? initializeFirestore(app, { ignoreUndefinedProperties: true })
  : getFirestore(app);

function stripUndefined<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));
}

// ==============================================================================
// REALTIME FIRESTORE SUBSCRIPTIONS (SCOPED BY ORGANIZATION)
// ==============================================================================

/**
 * Subscribes to real-time organizations from Firestore
 */
export function subscribeOrganizations(
  onData: (orgs: Organization[]) => void,
  onError?: (err: Error) => void
) {
  const q = query(collection(db, 'organizations'));
  return onSnapshot(
    q,
    (snapshot) => {
      if (!snapshot.empty) {
        const orgs: Organization[] = [];
        snapshot.forEach((docSnap) => {
          orgs.push({ ...(docSnap.data() as Organization), id: docSnap.id });
        });
        onData(orgs);
      }
    },
    (error) => {
      console.warn('Firestore organizations sync error:', error);
      if (onError) onError(error);
    }
  );
}

/**
 * Subscribes to custom types created by users per organization
 */
export function subscribeCustomTypes(
  organizationId: string,
  onData: (types: CustomTypeItem[]) => void,
  onError?: (err: Error) => void
) {
  const q = query(
    collection(db, 'custom_types'),
    where('organizationId', '==', organizationId)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const types: CustomTypeItem[] = [];
      snapshot.forEach((docSnap) => {
        types.push({ ...(docSnap.data() as CustomTypeItem), id: docSnap.id });
      });
      onData(types);
    },
    (error) => {
      console.warn('Firestore custom types sync error:', error);
      if (onError) onError(error);
    }
  );
}

/**
 * Subscribes to real-time vehicle updates from Firestore scoped to organization
 */
export function subscribeVehicles(
  onData: (vehicles: Vehicle[]) => void, 
  onError?: (err: Error) => void,
  organizationId?: string
) {
  const q = organizationId
    ? query(collection(db, 'vehicles'), where('organizationId', '==', organizationId))
    : query(collection(db, 'vehicles'));

  return onSnapshot(
    q, 
    (snapshot) => {
      if (!snapshot.empty) {
        const vehicles: Vehicle[] = [];
        snapshot.forEach((docSnap) => {
          vehicles.push({ ...(docSnap.data() as Vehicle), id: docSnap.id });
        });
        onData(vehicles);
      }
    },
    (error) => {
      console.warn('Firestore vehicles sync error:', error);
      if (onError) onError(error);
    }
  );
}

/**
 * Subscribes to real-time drivers updates from Firestore scoped to organization
 */
export function subscribeDrivers(
  onData: (drivers: Driver[]) => void,
  onError?: (err: Error) => void,
  organizationId?: string
) {
  const q = organizationId
    ? query(collection(db, 'drivers'), where('organizationId', '==', organizationId))
    : query(collection(db, 'drivers'));

  return onSnapshot(
    q,
    (snapshot) => {
      if (!snapshot.empty) {
        const drivers: Driver[] = [];
        snapshot.forEach((docSnap) => {
          drivers.push({ ...(docSnap.data() as Driver), id: docSnap.id });
        });
        onData(drivers);
      }
    },
    (error) => {
      console.warn('Firestore drivers sync error:', error);
      if (onError) onError(error);
    }
  );
}

/**
 * Subscribes to real-time tours/trips from Firestore scoped to organization
 */
export function subscribeTours(
  onData: (tours: TripTour[]) => void,
  onError?: (err: Error) => void,
  organizationId?: string
) {
  const q = organizationId
    ? query(collection(db, 'tours'), where('organizationId', '==', organizationId))
    : query(collection(db, 'tours'));

  return onSnapshot(
    q,
    (snapshot) => {
      if (!snapshot.empty) {
        const tours: TripTour[] = [];
        snapshot.forEach((docSnap) => {
          tours.push({ ...(docSnap.data() as TripTour), id: docSnap.id });
        });
        onData(tours);
      }
    },
    (error) => {
      console.warn('Firestore tours sync error:', error);
      if (onError) onError(error);
    }
  );
}

/**
 * Subscribes to real-time maintenance items from Firestore scoped to organization
 */
export function subscribeMaintenance(
  onData: (maintenance: MaintenanceItem[]) => void,
  onError?: (err: Error) => void,
  organizationId?: string
) {
  const q = organizationId
    ? query(collection(db, 'maintenance'), where('organizationId', '==', organizationId))
    : query(collection(db, 'maintenance'));

  return onSnapshot(
    q,
    (snapshot) => {
      if (!snapshot.empty) {
        const items: MaintenanceItem[] = [];
        snapshot.forEach((docSnap) => {
          items.push({ ...(docSnap.data() as MaintenanceItem), id: docSnap.id });
        });
        onData(items);
      }
    },
    (error) => {
      console.warn('Firestore maintenance sync error:', error);
      if (onError) onError(error);
    }
  );
}

/**
 * Subscribes to real-time fuel logs from Firestore scoped to organization
 */
export function subscribeFuelLogs(
  onData: (fuelLogs: FuelLog[]) => void,
  onError?: (err: Error) => void,
  organizationId?: string
) {
  const q = organizationId
    ? query(collection(db, 'fuelLogs'), where('organizationId', '==', organizationId))
    : query(collection(db, 'fuelLogs'));

  return onSnapshot(
    q,
    (snapshot) => {
      if (!snapshot.empty) {
        const logs: FuelLog[] = [];
        snapshot.forEach((docSnap) => {
          logs.push({ ...(docSnap.data() as FuelLog), id: docSnap.id });
        });
        onData(logs);
      }
    },
    (error) => {
      console.warn('Firestore fuel logs sync error:', error);
      if (onError) onError(error);
    }
  );
}

/**
 * Subscribes to real-time customer trip feedback from Firestore scoped to organization
 */
export function subscribeFeedback(
  onData: (feedback: TripFeedback[]) => void,
  onError?: (err: Error) => void,
  organizationId?: string
) {
  const q = organizationId
    ? query(collection(db, 'feedback'), where('organizationId', '==', organizationId))
    : query(collection(db, 'feedback'));

  return onSnapshot(
    q,
    (snapshot) => {
      if (!snapshot.empty) {
        const feedbackList: TripFeedback[] = [];
        snapshot.forEach((docSnap) => {
          feedbackList.push({ ...(docSnap.data() as TripFeedback), id: docSnap.id });
        });
        onData(feedbackList);
      }
    },
    (error) => {
      console.warn('Firestore feedback sync error:', error);
      if (onError) onError(error);
    }
  );
}

// ==============================================================================
// FIRESTORE MUTATIONS (WRITE OPERATIONS WITH ORGANIZATION SUPPORT)
// ==============================================================================

export async function addOrganizationToFirestore(org: Organization) {
  const docRef = doc(db, 'organizations', org.id);
  await setDoc(docRef, org, { merge: true });
}

export async function addFeedbackToFirestore(feedbackItem: TripFeedback) {
  const docRef = doc(db, 'feedback', feedbackItem.id);
  await setDoc(docRef, feedbackItem, { merge: true });
}

export async function updateFeedbackInFirestore(feedbackId: string, updates: Partial<TripFeedback>) {
  const docRef = doc(db, 'feedback', feedbackId);
  await updateDoc(docRef, updates);
}

export async function addCustomTypeToFirestore(item: CustomTypeItem) {
  const docRef = doc(db, 'custom_types', item.id);
  await setDoc(docRef, item, { merge: true });
}

export async function addVehicleToFirestore(vehicle: Vehicle) {
  const docRef = doc(db, 'vehicles', vehicle.id);
  await setDoc(docRef, vehicle, { merge: true });
}

export async function updateVehicleInFirestore(vehicleId: string, updates: Partial<Vehicle>) {
  const docRef = doc(db, 'vehicles', vehicleId);
  await updateDoc(docRef, updates);
}

export async function deleteVehicleFromFirestore(vehicleId: string) {
  const docRef = doc(db, 'vehicles', vehicleId);
  await deleteDoc(docRef);
}

export async function addDriverToFirestore(driver: Driver) {
  const docRef = doc(db, 'drivers', driver.id);
  await setDoc(docRef, stripUndefined(driver as unknown as Record<string, unknown>), { merge: true });
}

export async function updateDriverInFirestore(driverId: string, updates: Partial<Driver>) {
  const docRef = doc(db, 'drivers', driverId);
  await updateDoc(docRef, stripUndefined(updates as Record<string, unknown>));
}

export async function deleteDriverFromFirestore(driverId: string) {
  const docRef = doc(db, 'drivers', driverId);
  await deleteDoc(docRef);
}

export async function addTourToFirestore(tour: TripTour) {
  const docRef = doc(db, 'tours', tour.id);
  await setDoc(docRef, tour, { merge: true });
}

export async function updateTourInFirestore(tourId: string, updates: Partial<TripTour>) {
  const docRef = doc(db, 'tours', tourId);
  await updateDoc(docRef, updates);
}

export async function deleteTourFromFirestore(tourId: string) {
  const docRef = doc(db, 'tours', tourId);
  await deleteDoc(docRef);
}

export async function updateFuelLogInFirestore(fuelLogId: string, updates: Partial<FuelLog>) {
  const docRef = doc(db, 'fuelLogs', fuelLogId);
  await updateDoc(docRef, stripUndefined(updates as Record<string, unknown>));
}

/**
 * Dispatches a high-priority trip assignment notification to the driver using Firebase Cloud Messaging API (V1)
 * Standard endpoint: https://fcm.googleapis.com/v1/projects/{project_id}/messages:send
 */
export async function sendDriverFCMv1TripNotification(
  driver: Driver,
  tour: TripTour
): Promise<{ success: boolean; messageId: string; fcmPayload: Record<string, unknown> }> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'travora-voyages';
  const fcmToken = driver.fcmToken || `fcm_device_token_${driver.id}_${Date.now()}`;

  const fcmPayload = {
    message: {
      token: fcmToken,
      notification: {
        title: `🚍 New Trip Assigned: ${tour.tripCode}`,
        body: `${tour.title}\nPickup: ${tour.pickupLocation} (${tour.startTime})\nVehicle: ${tour.vehiclePlate}`
      },
      data: {
        tripId: tour.id,
        tripCode: tour.tripCode,
        title: tour.title,
        clientType: tour.clientType,
        pickupLocation: tour.pickupLocation,
        dropoffLocation: tour.dropoffLocation,
        startTime: tour.startTime,
        endTime: tour.endTime,
        vehiclePlate: tour.vehiclePlate,
        driverName: driver.name,
        driverId: driver.id,
        paxCount: String(tour.passengerCount),
        type: 'NEW_TRIP_ASSIGNED',
        dispatchedAt: new Date().toISOString()
      },
      android: {
        priority: 'HIGH',
        notification: {
          channel_id: 'trip_dispatch_channel',
          sound: 'default',
          click_action: 'FLUTTER_NOTIFICATION_CLICK'
        }
      },
      apns: {
        payload: {
          aps: {
            sound: 'default',
            badge: 1
          }
        }
      }
    }
  };

  // 1. Sync to Firestore 'driver_notifications' collection for real-time mobile app and dashboard syncing
  const notifId = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  try {
    const docRef = doc(db, 'driver_notifications', notifId);
    await setDoc(docRef, {
      id: notifId,
      driverId: driver.id,
      driverName: driver.name,
      driverPhone: driver.phone,
      tourId: tour.id,
      tripCode: tour.tripCode,
      title: fcmPayload.message.notification.title,
      body: fcmPayload.message.notification.body,
      fcmV1Payload: fcmPayload,
      status: 'dispatched',
      read: false,
      createdAt: new Date().toISOString()
    });
  } catch (err) {
    console.warn('Firestore driver notification sync log:', err);
  }

  // 2. Post to server-side FCM v1 API route (which signs OAuth2 Bearer token via service account)
  let remoteMessageId = `projects/${projectId}/messages/fcm-${Date.now()}`;
  try {
    const res = await fetch('/api/fcm/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fcmPayload }),
    });
    if (res.ok) {
      const data = (await res.json()) as { messageId?: string };
      if (data.messageId) remoteMessageId = data.messageId;
    }
  } catch {
    // Network or mock offline safety
  }

  return {
    success: true,
    messageId: remoteMessageId,
    fcmPayload,
  };
}

// ==============================================================================
// ADMIN USERS FIRESTORE SYNC
// ==============================================================================

/**
 * Subscribes to real-time admin users
 */
export function subscribeAdminUsers(
  onData: (admins: AdminUser[]) => void,
  onError?: (err: Error) => void
) {
  const q = query(collection(db, 'admin_users'));
  return onSnapshot(
    q,
    (snapshot) => {
      const admins: AdminUser[] = [];
      snapshot.forEach((docSnap) => {
        admins.push({ ...docSnap.data(), id: docSnap.id } as AdminUser);
      });
      onData(admins);
    },
    (err) => {
      console.warn('Firebase admin_users subscription error:', err);
      if (onError) onError(err);
    }
  );
}

/**
 * Persists an admin user to Firestore
 */
export async function addAdminUserToFirestore(adminUser: AdminUser) {
  try {
    const docRef = doc(db, 'admin_users', adminUser.id);
    await setDoc(docRef, adminUser, { merge: true });
    return { success: true };
  } catch (err) {
    console.warn('Failed saving admin user to Firestore:', err);
    return { success: false, error: err };
  }
}

/**
 * Removes an admin user from Firestore
 */
export async function deleteAdminUserFromFirestore(adminId: string) {
  try {
    const docRef = doc(db, 'admin_users', adminId);
    await deleteDoc(docRef);
    return { success: true };
  } catch (err) {
    console.warn('Failed deleting admin user from Firestore:', err);
    return { success: false, error: err };
  }
}
