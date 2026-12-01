// Firebase layer: sign-in (Google, Facebook, email) and one private document per user.
// Loaded by index.html only when www/firebase-config.js defines window.FIREBASE_CONFIG.
// Web (browser) uses popups. Inside the Android app, Google/Facebook sign-in will move to the
// @capacitor-firebase/authentication plugin (see docs/FIREBASE.md); email sign-in works as is.
const V = '10.12.2';
const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
const A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
const F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);

const app = initializeApp(window.FIREBASE_CONFIG);
const auth = A.getAuth(app);
const db = F.getFirestore(app);
auth.languageCode = 'th';

const MSG = {
  'auth/invalid-credential': 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
  'auth/wrong-password': 'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
  'auth/user-not-found': 'ยังไม่มีบัญชีนี้ ลองกด "สมัคร"',
  'auth/email-already-in-use': 'อีเมลนี้มีบัญชีแล้ว ลองเข้าสู่ระบบ',
  'auth/weak-password': 'รหัสผ่านสั้นเกินไป',
  'auth/popup-closed-by-user': 'ยกเลิกการเข้าสู่ระบบ',
  'auth/account-exists-with-different-credential': 'อีเมลนี้เคยเข้าด้วยวิธีอื่น ลองเข้าด้วยวิธีเดิม',
  'auth/requires-recent-login': 'เพื่อความปลอดภัย ออกจากระบบแล้วเข้าใหม่ก่อนลบบัญชี',
  'auth/network-request-failed': 'เชื่อมต่ออินเทอร์เน็ตไม่ได้'
};
const thai = e => MSG[e && e.code] || 'มีปัญหา ลองอีกครั้ง';

const profile = u => u && {
  uid: u.uid,
  name: u.displayName || (u.email ? u.email.split('@')[0] : 'ผู้ใช้'),
  email: u.email || '',
  provider: (u.providerData[0] && u.providerData[0].providerId || 'password').replace('.com', '').replace('password', 'email')
};
const ref = uid => F.doc(db, 'users', uid);

export const FirebasePlatform = {
  // resolves with the signed-in user (or null) once Firebase has restored the session
  ready: new Promise(res => { const off = A.onAuthStateChanged(auth, u => { off(); res(profile(u)); }); }),
  current: () => profile(auth.currentUser),
  async signIn(prov, email, password, signup) {
    try {
      let cred;
      if (prov === 'google') cred = await A.signInWithPopup(auth, new A.GoogleAuthProvider());
      else if (prov === 'facebook') cred = await A.signInWithPopup(auth, new A.FacebookAuthProvider());
      else cred = signup ? await A.createUserWithEmailAndPassword(auth, email, password)
                         : await A.signInWithEmailAndPassword(auth, email, password);
      return profile(cred.user);
    } catch (e) { throw new Error(thai(e)); }
  },
  async resetPassword(email) { try { await A.sendPasswordResetEmail(auth, email); } catch (e) { throw new Error(thai(e)); } },
  async signOut() { await A.signOut(auth); },
  async deleteAccount() {
    const u = auth.currentUser; if (!u) return;
    try { await F.deleteDoc(ref(u.uid)); await A.deleteUser(u); } catch (e) { throw new Error(thai(e)); }
  },
  async load() {
    const u = auth.currentUser; if (!u) return null;
    const s = await F.getDoc(ref(u.uid));
    return s.exists() && s.data().json ? JSON.parse(s.data().json) : null;
  },
  async save(json) {
    const u = auth.currentUser; if (!u) return;
    await F.setDoc(ref(u.uid), { json, savedAt: F.serverTimestamp() });
  }
};
