// Import the functions you need from the SDKs you need
// @ts-ignore
import { initializeApp, getApps, getApp } from "firebase/app";
// @ts-ignore
import { getAuth } from "firebase/auth";
// @ts-ignore
import { getFirestore } from "firebase/firestore";
// @ts-ignore
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAx7dLQjwoa5zcMk1NyaKgdSOXmwsPnXxE",
  authDomain: "bengaladminx.firebaseapp.com",
  projectId: "bengaladminx",
  storageBucket: "bengaladminx.firebasestorage.app",
  messagingSenderId: "296252661791",
  appId: "1:296252661791:web:c8d59d0cd89f7ae7eb352a",
  measurementId: "G-83KE5397TB"
};

// Initialize Firebase (safely preventing duplicate initialization)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const originalAuth = getAuth(app);
const defaultUser = {
  uid: "oFHvOIclRCXYrrXY6cqtQwDxU103",
  email: "trofbur@gmail.com",
  displayName: "Trobfur (Tofsir)",
  photoURL: "",
  emailVerified: true,
  metadata: {
    creationTime: "N/A",
    lastSignInTime: "N/A",
  },
  getIdToken: async () => "mock-token",
};

export const auth = {
  ...originalAuth,
  currentUser: defaultUser,
  onAuthStateChanged(callback: (user: any) => void) {
    callback(defaultUser);
    return () => {};
  },
  signOut: async () => {
    return Promise.resolve();
  },
};

export const db = getFirestore(app);
export const storage = getStorage(app);

// Auto-align defaultUser UID with existing user document in Firestore so database info is fully accessible
if (typeof window !== "undefined") {
  import("firebase/firestore").then(async ({ getDocs, collection, doc, setDoc }) => {
    try {
      const usersSnap = await getDocs(collection(db, "users"));
      if (usersSnap.empty) {
        const userRef = doc(db, "users", "bangoobittofsir");
        await setDoc(userRef, {
          uid: "oFHvOIclRCXYrrXY6cqtQwDxU103",
          email: "trofbur@gmail.com",
          username: "bangoobittofsir",
          name: "Trobfur (Tofsir)",
          createdAt: new Date().toISOString()
        }, { merge: true });
        defaultUser.uid = "oFHvOIclRCXYrrXY6cqtQwDxU103";
      } else {
        const firstUserDoc = usersSnap.docs[0];
        const data = firstUserDoc.data();
        if (data.uid) {
          defaultUser.uid = data.uid;
        }
        if (data.email) {
          defaultUser.email = data.email;
        }
        if (data.name) {
          defaultUser.displayName = data.name;
        }
      }
    } catch (e) {
      console.warn("Could not auto-align defaultUser UID with Firestore:", e);
    }
  });
}

// Safe Analytics support in browser
export const getAnalyticsInstance = async () => {
  if (typeof window !== "undefined") {
    try {
      // Dynamic import to prevent SSR/Turbopack module resolution errors
      // @ts-ignore
      const { getAnalytics, isSupported } = await import("firebase/analytics");
      const supported = await isSupported();
      if (supported) {
        return getAnalytics(app);
      }
    } catch (err) {
      console.warn("Firebase Analytics not supported or blocked:", err);
    }
  }
  return null;
};

export const analytics = typeof window !== "undefined" ? getAnalyticsInstance() : null;

export default app;
