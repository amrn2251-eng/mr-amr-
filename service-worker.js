/**
 * Service Worker for ORBITALY Platform
 * Enables offline functionality and caching
 */

// ⚠️ تم تحديث رقم الإصدار لحذف الـ Cache القديم
const CACHE_VERSION = 'orbitaly-v2.1.0'; // 👈 غيّر الرقم كل مرة تحدّث الموقع
const CACHE_NAME = `orbitaly-cache-${CACHE_VERSION}`;

// Files to cache immediately
const STATIC_CACHE = [
  '/',
  '/dashboard.html',
  '/index.html',
  '/student-app.html',
  '/ai-assistant.html',
  '/style.css',
  '/manifest.json',
  '/js/utils.js',
  '/config/constants.js',
  '/config/firebase-config.js'
];

// Install event - cache static resources
self.addEventListener('install', event => {
  console.log('🪐 Service Worker: Installing v2.1.0...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('📦 Service Worker: Caching files');
        return cache.addAll(STATIC_CACHE);
      })
      .then(() => {
        console.log('✅ Service Worker: Installed successfully');
        // 👇 إجبار التحديث الفوري
        return self.skipWaiting();
      })
      .catch(err => {
        console.error('❌ Service Worker: Installation failed', err);
      })
  );
});

// Activate event - clean old caches
self.addEventListener('activate', event => {
  console.log('🪐 Service Worker: Activating...');
  
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (cacheName !== CACHE_NAME) {
              console.log('🗑️ Service Worker: Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('✅ Service Worker: Activated');
        return self.clients.claim();
      })
  );
});

// Fetch event - Network First Strategy (يجيب من النت الأول، لو مافيش نت يجيب من الـ Cache)
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip Firebase requests
  if (url.hostname.includes('firebase')) {
    return;
  }
  
  // Skip Chrome extensions
  if (url.protocol === 'chrome-extension:') {
    return;
  }
  
  // 🌐 استراتيجية جديدة: Network First (يجيب من النت الأول)
  event.respondWith(
    fetch(request)
      .then(networkResponse => {
        // لو النت شغال، احفظ في الـ Cache وارجع الملف الجديد
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(request, responseClone);
          });
        }
        return networkResponse;
      })
      .catch(error => {
        // لو مافيش نت، جيب من الـ Cache
        console.log('📦 Serving from cache (offline):', request.url);
        return caches.match(request).then(cachedResponse => {
          if (cachedResponse) {
            return cachedResponse;
          }
          
          // لو مش موجود في الـ Cache، ارجع صفحة offline
          if (request.mode === 'navigate') {
            return caches.match('/offline.html');
          }
          
          throw error;
        });
      })
  );
});

// Background sync for offline actions
self.addEventListener('sync', event => {
  console.log('🔄 Service Worker: Background sync');
  
  if (event.tag === 'sync-data') {
    event.waitUntil(syncData());
  }
});

async function syncData() {
  try {
    // Sync logic here
    console.log('📡 Syncing data...');
    return Promise.resolve();
  } catch (error) {
    console.error('❌ Sync failed:', error);
    return Promise.reject(error);
  }
}

// Push notifications
self.addEventListener('push', event => {
  console.log('🔔 Push notification received');
  
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'منصة الأوربيتالي';
  const options = {
    body: data.body || 'لديك إشعار جديد',
    icon: '/assets/icons/icon-192x192.png',
    badge: '/assets/icons/icon-96x96.png',
    data: data.url || '/',
    vibrate: [200, 100, 200],
    tag: data.tag || 'default',
    requireInteraction: data.requireInteraction || false
  };
  
  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Notification click
self.addEventListener('notificationclick', event => {
  console.log('🔔 Notification clicked');
  
  event.notification.close();
  
  event.waitUntil(
    clients.openWindow(event.notification.data || '/')
  );
});

// Message from client
self.addEventListener('message', event => {
  console.log('💬 Message from client:', event.data);
  
  if (event.data.action === 'skipWaiting') {
    self.skipWaiting();
  }
  
  if (event.data.action === 'clearCache') {
    event.waitUntil(
      caches.keys().then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => caches.delete(cacheName))
        );
      })
    );
  }
});
