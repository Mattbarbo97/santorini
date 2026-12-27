export const initial = {
  name: "Ateliê Aurora",
  bio: "Cortes, cor e cuidados para seus cabelos.",
  address: "Jacareí, SP",
  phone: "",
  instagram: "",
  logo: "",
  cover: "",
  color: "#713e54",
  start: 18,
  end: 36,
  days: [1, 2, 3, 4, 5, 6],
  team: [
    { id: "ana", name: "Ana" },
    { id: "bia", name: "Beatriz" },
  ],
  services: [
    { name: "Corte e finalização", price: 95, size: 2 },
    { name: "Escova", price: 60, size: 1 },
    { name: "Hidratação profunda", price: 120, size: 3 },
  ],
};
export type Shop = typeof initial;
export type Booking = {
  member: number;
  id: string;
  uid: string;
  client: string;
  phone: string;
  pro: string;
  professional: string;
  svc: number;
  title: string;
  price: number;
  size: number;
  slot: number;
};
export const unit = 1800000;
export const clock = (n: number) =>
  String(Math.floor(n / 2)).padStart(2, "0") + (n % 2 ? ":30" : ":00");
export const dateKey = (ms: number) =>
  new Date(ms - 6 * unit).toISOString().slice(0, 10);
export const midnight = (date: string) =>
  Date.parse(date + "T00:00:00-03:00") / unit;
export const weekday = (date: string) =>
  new Date(midnight(date) * unit).getUTCDay();
export const range = (n: number) =>
  Array.from({ length: Math.max(0, n) }, (_, i) => i);
export const slots = (b: Booking) =>
  range(b.size).map((i) => b.pro + "_" + (b.slot + i));
export const cash = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export function available(
  s: Shop,
  date: string,
  pro: string,
  size: number,
  busy: string[],
) {
  if (!s.days.includes(weekday(date))) return [];
  return range(s.end - s.start - size + 1)
    .map((i) => midnight(date) + i + s.start)
    .filter(
      (t) =>
        t * unit > Date.now() &&
        range(size).every((i) => !busy.includes(pro + "_" + (t + i))),
    );
}
