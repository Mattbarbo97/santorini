import { initial, slots, unit, type Booking, type Shop } from "./model";
const memory = new Map<string, string>();
export const storage = (() => {
  try {
    const probe = "connect-demo-probe";
    localStorage.setItem(probe, "1");
    localStorage.removeItem(probe);
    return localStorage;
  } catch {
    return {
      getItem: (k: string) => memory.get(k) ?? null,
      setItem: (k: string, v: string) => memory.set(k, v),
    };
  }
})();
const key = "santorini-agenda-preview-1";
export const local = (): { shop: Shop; bookings: Booking[] } =>
  JSON.parse(storage.getItem(key) || "null") || {
    shop: initial,
    bookings: [],
  };
export function persist(state: ReturnType<typeof local>) {
  storage.setItem(key, JSON.stringify(state));
  window.dispatchEvent(new Event("agenda"));
}

export async function localChange(
  b: Booking,
  cancel = false,
  previous?: Booking,
) {
  const commit = () => {
    const state = local();
    if (
      (previous || cancel) &&
      !state.bookings.some((x) => x.id === (previous || b).id)
    )
      throw Error("Reserva alterada");
    const others = state.bookings.filter((x) => x.id !== previous?.id);
    if (
      !cancel &&
      b.uid.startsWith("connect-") &&
      others.some(
        (x) => x.uid === b.uid && (x.slot + x.size) * unit > Date.now(),
      )
    )
      throw Error("Reserva existente");
    if (!cancel && others.flatMap(slots).some((k) => slots(b).includes(k)))
      throw Error("Horário ocupado");
    persist({
      ...state,
      bookings: cancel ? others.filter((x) => x.id !== b.id) : [...others, b],
    });
  };
  if (navigator.locks) await navigator.locks.request(key, commit);
  else commit();
}
