import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import {
  collection,
  connectFirestoreEmulator,
  doc,
  getFirestore,
  onSnapshot,
  query,
  setDoc,
  where,
  writeBatch,
} from "firebase/firestore";
import { initial, slots, midnight, type Shop, type Booking } from "./model";
const env = import.meta.env;
const test = env.DEV && env.VITE_EMULATOR === "true";
const config = test
  ? { apiKey: "demo-key", projectId: "demo-agenda" }
  : env.VITE_AGENDA_FIREBASE
    ? JSON.parse(env.VITE_AGENDA_FIREBASE)
    : null;
const app = config && initializeApp(config);
export const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;
if (test && auth && db) {
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
}
const key = "santorini-agenda-preview-1";
const local = (): { shop: Shop; bookings: Booking[] } =>
  JSON.parse(localStorage.getItem(key) || "null") || {
    shop: initial,
    bookings: [],
  };
function persist(state: ReturnType<typeof local>) {
  localStorage.setItem(key, JSON.stringify(state));
  window.dispatchEvent(new Event("agenda"));
}
export async function save(id: string, shop: Shop) {
  if (db) await setDoc(doc(db, "shops", id), shop);
  else persist({ ...local(), shop });
}
export function listen(
  id: string,
  uid: string,
  date: string,
  shop: (s: Shop | null) => void,
  busy: (list: string[]) => void,
  book: (list: Booking[]) => void,
  error: () => void,
) {
  if (!db) {
    const refresh = () => {
      const data = local();
      shop(data.shop);
      busy(data.bookings.flatMap(slots));
      book(data.bookings);
    };
    refresh();
    window.addEventListener("agenda", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("agenda", refresh);
      window.removeEventListener("storage", refresh);
    };
  }
  const ref = doc(db, "shops", id),
    start = midnight(date);
  const stop = [
    onSnapshot(ref, (s) => shop(s.exists() ? (s.data() as Shop) : null), error),
    onSnapshot(
      query(
        collection(ref, "busy"),
        where("slot", ">=", start),
        where("slot", "<", start + 48),
      ),
      (s) => busy(s.docs.map((d) => d.id)),
      error,
    ),
  ];
  if (uid) {
    const all = collection(ref, "bookings");
    stop.push(
      onSnapshot(
        uid === id ? all : query(all, where("uid", "==", uid)),
        (s) => book(s.docs.map((d) => d.data() as Booking)),
        error,
      ),
    );
  }
  return () => stop.forEach((f) => f());
}
export async function change(id: string, b: Booking, cancel = false) {
  if (!db) {
    await navigator.locks.request(key, () => {
      const state = local();
      if (
        !cancel &&
        state.bookings.flatMap(slots).some((s) => slots(b).includes(s))
      )
        throw Error();
      persist({
        ...state,
        bookings: cancel
          ? state.bookings.filter((x) => x.id !== b.id)
          : [...state.bookings, b],
      });
    });
    return;
  }
  const batch = writeBatch(db),
    ref = doc(db, "shops", id),
    booking = doc(ref, "bookings", b.id);
  if (cancel) batch.delete(booking);
  else batch.set(booking, b);
  slots(b).forEach((k, i) => {
    const lock = doc(ref, "busy", k);
    if (cancel) batch.delete(lock);
    else batch.set(lock, { id: b.id, slot: b.slot + i });
  });
  await batch.commit();
}
