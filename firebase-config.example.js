/**
 * Firebase Configuration - EXAMPLE FILE
 * ORBITALY Platform
 * 
 * ⚠️ هذا ملف مثال فقط - لا تستخدمه مباشرة!
 * 
 * للاستخدام:
 * 1. انسخ هذا الملف واعمل نسخة اسمها: firebase-config.js
 * 2. استبدل القيم بمفاتيح Firebase الخاصة بك
 * 3. لا ترفع ملف firebase-config.js على GitHub أبداً!
 */

const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY_HERE",
  databaseURL: "https://your-project.firebaseio.com",
  projectId: "your-project-id",
  authDomain: "your-project.firebaseapp.com",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};

// Initialize Firebase
if (typeof firebase !== 'undefined') {
  try {
    firebase.initializeApp(FIREBASE_CONFIG);
    window.db = firebase.database();
    window.storage = firebase.storage();
    console.log('✅ Firebase initialized successfully');
  } catch (error) {
    console.error('❌ Firebase initialization error:', error);
  }
}

