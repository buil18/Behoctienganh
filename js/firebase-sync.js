/* =========================================================
   ĐĂNG NHẬP GOOGLE (Firebase Authentication + Firestore)
   Chỉ chạy khi bạn đã điền mã Firebase vào js/config.js.
   Chưa điền thì trang vẫn chạy bình thường, tiến độ lưu trên máy.
   ========================================================= */
const V = "10.12.2";
const cfg = window.FIREBASE_CONFIG;
const ready = !!(cfg && cfg.apiKey && cfg.projectId && !/^DIEN/.test(cfg.apiKey));

if (!ready) {
  window.Cloud = { ready: false, user: null };
  window.dispatchEvent(new Event("cloud-ready"));
} else {
  try {
    const [appM, authM, fsM] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`)
    ]);
    const app = appM.initializeApp(cfg);
    const auth = authM.getAuth(app);
    const db = fsM.getFirestore(app);
    const provider = new authM.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    window.Cloud = {
      ready: true,
      user: null,
      async signIn() {
        try { await authM.signInWithPopup(auth, provider); }
        catch (e) {
          if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) {
            await authM.signInWithRedirect(auth, provider);
          } else if (e && e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") {
            throw e;
          }
        }
      },
      async signOut() { await authM.signOut(auth); },
      async load() {
        if (!window.Cloud.user) return null;
        const snap = await fsM.getDoc(fsM.doc(db, "users", window.Cloud.user.uid));
        return snap.exists() ? snap.data().data : null;
      },
      async save(text) {
        if (!window.Cloud.user) return;
        await fsM.setDoc(fsM.doc(db, "users", window.Cloud.user.uid), { data: text, updated: Date.now() });
      }
    };
    authM.onAuthStateChanged(auth, (u) => {
      window.Cloud.user = u || null;
      window.dispatchEvent(new CustomEvent("cloud-user", { detail: u || null }));
    });
    window.dispatchEvent(new Event("cloud-ready"));
  } catch (e) {
    console.warn("Firebase không tải được:", e);
    window.Cloud = { ready: false, user: null, error: true };
    window.dispatchEvent(new Event("cloud-ready"));
  }
}
