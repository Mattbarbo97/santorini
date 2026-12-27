// Run only against local Firebase emulators.
import assert from "node:assert/strict";
import { initializeApp, deleteApp } from "firebase/app";
import {
  getAuth,
  connectAuthEmulator,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  setDoc,
  writeBatch,
  getDoc,
} from "firebase/firestore";
import { initial, slots, midnight, dateKey, unit, weekday } from "./model.ts";
const apps = [];
async function session() {
  const app = initializeApp(
    { projectId: "demo-agenda", apiKey: "demo-key" },
    crypto.randomUUID(),
  );
  apps.push(app);
  const auth = getAuth(app),
    db = getFirestore(app);
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  const { user } = await createUserWithEmailAndPassword(
    auth,
    crypto.randomUUID() + "@example.com",
    crypto.randomUUID(),
  );
  return { uid: user.uid, db };
}
try {
  const [owner, a, b] = await Promise.all([session(), session(), session()]);
  const shop = (u) => doc(u.db, "shops", owner.uid);
  await setDoc(shop(owner), initial);
  await assert.rejects(setDoc(shop(b), initial), { code: "permission-denied" });
  let day = dateKey(Date.now() + 48 * unit);
  if (!weekday(day)) day = dateKey(Date.now() + 96 * unit);
  const slot = midnight(day) + 18;
  const reserve = (u) => ({
    uid: u.uid,
    id: crypto.randomUUID(),
    slot,
    client: "Teste",
    phone: "11000000000",
    pro: "ana",
    member: 0,
    professional: "Ana",
    svc: 0,
    title: initial.services[0].name,
    size: 2,
    price: 95,
  });
  const ref = (u, r) => doc(shop(u), "bookings", r.id);
  function write(u, r, cancel = false) {
    const batch = writeBatch(u.db);
    if (cancel) batch.delete(ref(u, r));
    else batch.set(ref(u, r), r);
    slots(r).forEach((key, i) => {
      const lock = doc(shop(u), "busy", key);
      if (cancel) batch.delete(lock);
      else batch.set(lock, { id: r.id, slot: r.slot + i });
    });
    return batch.commit();
  }
  const ra = reserve(a),
    rb = reserve(b);
  await assert.rejects(setDoc(ref(a, ra), ra), { code: "permission-denied" });
  const results = await Promise.allSettled([write(a, ra), write(b, rb)]);
  if (results.every((r) => r.status === "rejected")) throw results[0].reason;
  assert.equal(results.filter((r) => r.status === "fulfilled").length, 1);
  const [winner, other, r] =
    results[0].status === "fulfilled" ? [a, b, ra] : [b, a, rb];
  assert.equal((await getDoc(ref(owner, r))).data().client, "Teste");
  await assert.rejects(getDoc(ref(other, r)), { code: "permission-denied" });
  await assert.rejects(write(other, r, true), { code: "permission-denied" });
  await assert.rejects(write(other, { ...reserve(other), slot: slot + 1 }), {
    code: "permission-denied",
  });
  await write(winner, r, true);
  await write(other, reserve(other));
  console.log(
    "OK: isolamento, bloqueios obrigatórios, concorrência, sobreposição, leitura, cancelamento e nova reserva.",
  );
} finally {
  await Promise.all(apps.map((a) => deleteApp(a)));
}
