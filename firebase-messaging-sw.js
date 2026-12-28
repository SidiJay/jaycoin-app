importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDMvvjkcaT3jKHplRGhxnDBt8RbHXITQsw",
  authDomain: "jay-coin.firebaseapp.com",
  projectId: "jay-coin",
  storageBucket: "jay-coin.firebasestorage.app",
  messagingSenderId: "765148208857",
  appId: "1:765148208857:web:57c7ce579e14a8d93328c8"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(
    payload.notification.title,
    { body: payload.notification.body, icon: '/icon-192.png' }
  );
});
