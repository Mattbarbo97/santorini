import { useState, useEffect, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from "firebase/auth";
import { CalendarDays, Check, ChevronRight, Copy, LogOut } from "lucide-react";
import "@fontsource-variable/manrope";
import "@fontsource/lora/500.css";
import "./style.css";
import { Editor, Profile } from "./editor";
import { auth, listen, change } from "./store";
import {
  available,
  cash,
  clock,
  dateKey,
  initial,
  midnight,
  range,
  unit,
  weekday,
  type Booking,
  type Shop,
} from "./model";
const target = new URLSearchParams(location.search).get("s");
const today = () => dateKey(Date.now());
const label = (date: string) =>
  new Date(date + "T12:00:00Z").toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    timeZone: "America/Sao_Paulo",
  });
function Login() {
  const [newUser, toggle] = useState(false),
    [msg, say] = useState(""),
    [email, setEmail] = useState("");
  return (
    <form
      className="login"
      onSubmit={async (e) => {
        e.preventDefault();
        const password = String(new FormData(e.currentTarget).get("password"));
        try {
          await (
            newUser
              ? createUserWithEmailAndPassword
              : signInWithEmailAndPassword
          )(auth!, email, password);
        } catch {
          say("Confira seu e-mail e senha. Se já tem cadastro, use Entrar.");
        }
      }}
    >
      <h2>{newUser ? "Criar conta" : "Entrar"}</h2>
      <p>
        {target
          ? "Acesse sua conta para confirmar e gerenciar reservas."
          : "Acesse o painel do seu estabelecimento."}
      </p>
      <label>
        E-mail
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value.trim())}
          required
        />
      </label>
      <label>
        Senha
        <input
          name="password"
          type="password"
          minLength={8}
          placeholder="Pelo menos 8 caracteres"
          required
        />
      </label>
      <button className="primary">{newUser ? "Cadastrar" : "Entrar"}</button>
      <button
        type="button"
        onClick={() => {
          toggle(!newUser);
          say("");
        }}
      >
        {newUser ? "Já tenho conta" : "Criar conta"}
      </button>
      {!newUser && (
        <button
          type="button"
          onClick={async () => {
            try {
              await sendPasswordResetEmail(auth!, email);
              say("Se houver cadastro, confira seu e-mail.");
            } catch {
              say("Confira o e-mail e tente novamente.");
            }
          }}
        >
          Esqueci a senha
        </button>
      )}
      <p role="status">{msg}</p>
    </form>
  );
}
function App() {
  const [uid, user] = useState(auth ? "" : "local"),
    [ready, setReady] = useState(!auth);
  useEffect(() => {
    if (auth)
      return onAuthStateChanged(auth, (u) => {
        user(u?.uid || "");
        setReady(true);
      });
  }, []);
  const id = target || uid;
  if (!ready) return <p>Carregando…</p>;
  if (!id)
    return (
      <section className="narrow">
        <Login />
      </section>
    );
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(id)) return <p>Link inválido.</p>;
  return <Agenda id={id} uid={uid} key={id} />;
}
function Agenda({ id, uid }: { id: string; uid: string }) {
  const [shop, load] = useState<Shop | null | undefined>(),
    [busy, block] = useState<string[]>([]),
    [list, book] = useState<Booking[]>([]);
  const [day, pick] = useState(() => dateKey(Date.now() + 48 * unit)),
    [view, open] = useState(target ? "Reservar" : "Personalizar"),
    [msg, say] = useState(""),
    [failed, fail] = useState(false);
  const [index, select] = useState(0),
    [member, choose] = useState(0),
    [slot, set] = useState(0),
    [pending, wait] = useState(false);
  const owner = !target;
  useEffect(() => {
    if (day) return listen(id, uid, day, load, block, book, () => fail(true));
  }, [id, uid, day]);
  function go(v: string, m = "") {
    open(v);
    say(m);
    window.scrollTo(0, 0);
  }
  if (failed)
    return (
      <p>Não foi possível abrir a agenda. Confira a conexão e recarregue.</p>
    );
  if (shop === undefined) return <p>Carregando agenda…</p>;
  if (!owner && (!shop?.team?.length || !shop.services?.length || !shop.days?.length))
    return <p>Este estabelecimento não está disponível para reservas.</p>;
  const s = shop || initial,
    v = s.services[index] || s.services[0],
    p = s.team[member] || s.team[0];
  const times = available(s, day, p.id, v.size, busy);
  const url = location.href.split("?")[0] + "?s=" + id;
  const visits = list
    .filter((b) => owner || b.uid === uid)
    .sort((a, b) => a.slot - b.slot);
  const days = range(31)
    .map((i) => dateKey((midnight(today()) + 48 * i) * unit))
    .filter((d) => s.days.includes(weekday(d)));
  const rgb = s.color
    .slice(1)
    .match(/../g)!
    .map((x) => parseInt(x, 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  const ink =
    rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722 > 0.18
      ? "#111"
      : "white";
  return (
    <main style={{ "--brand": s.color, "--ink": ink } as CSSProperties}>
      {!auth && (
        <div className="warning">
          Demonstração local · Use dados fictícios. Tudo fica neste navegador.
        </div>
      )}
      <nav>
        <b>
          <CalendarDays />
          Santorini <span>Agenda</span>
        </b>
        {shop && (
          <div>
            {(owner
              ? ["Personalizar", "Agenda", "Reservar"]
              : ["Reservar", "Minhas reservas"]
            ).map((a) => (
              <button key={a} aria-pressed={view === a} onClick={() => go(a)}>
                {a}
              </button>
            ))}
          </div>
        )}
        {auth && uid && (
          <button
            onClick={async () => {
              book([]);
              await signOut(auth!);
              location.reload();
            }}
          >
            <LogOut />
            Sair
          </button>
        )}
        {!auth && owner && <a href="../connect/">Connect ↗</a>}
      </nav>
      {msg && (
        <div className="notice" role="status">
          {msg}
        </div>
      )}
      {view === "Personalizar" ? (
        <>
          <div className="title">
            <h1>Personalizar página</h1>
            {shop && (
              <a href={url}>
                Ver página <ChevronRight />
              </a>
            )}
          </div>
          {!shop && auth && (
            <p>Os dados abaixo são exemplos. Revise a equipe, os serviços, os preços e os horários antes de salvar. Depois, use “Copiar link” na Agenda para receber reservas.</p>
          )}
          <Editor
            id={id}
            value={s}
            done={(x) => {
              load(x);
              select(0);
              choose(0);
              set(0);
              go("Agenda", "Alterações salvas.");
            }}
          />
        </>
      ) : view === "Reservar" ? (
        <div className="narrow">
          <Profile s={s} />
          <section>
            <small>01 / Serviço</small>
            <h2>O que vamos fazer?</h2>
            {s.services.map((item, i) => (
              <button
                className="item"
                key={i}
                aria-pressed={item === v}
                onClick={() => {
                  select(i);
                  set(0);
                }}
              >
                <span>
                  {item.name}
                  <em>{item.size * 30} min</em>
                </span>
                <b>
                  {cash(item.price)} {item === v && <Check />}
                </b>
              </button>
            ))}
            <h3>Profissional</h3>
            {s.team.map((person, i) => (
              <button
                key={person.id}
                aria-pressed={person === p}
                onClick={() => {
                  choose(i);
                  set(0);
                }}
              >
                {person.name}
              </button>
            ))}
          </section>
          <section>
            <small>02 / Data e hora</small>
            <h2>Escolha o horário</h2>
            <label>
              Data de atendimento
              <select
                value={day}
                onChange={(e) => {
                  pick(e.target.value);
                  set(0);
                }}
              >
                {!days.includes(day) && (
                  <option value={day}>{label(day)} • Fechado</option>
                )}
                {days.map((d) => (
                  <option key={d} value={d}>
                    {label(d)}
                  </option>
                ))}
              </select>
            </label>
            <div className="times">
              {times.map((t) => (
                <button
                  key={t}
                  aria-pressed={slot === t}
                  onClick={() => set(t)}
                >
                  {clock(t - midnight(day))}
                </button>
              ))}
            </div>
            {!times.length && (
              <p>
                {s.days.includes(weekday(day))
                  ? "Sem horários disponíveis."
                  : "Fechado neste dia."}{" "}
                Escolha outra data.
              </p>
            )}
            <em>Horário de Brasília</em>
          </section>
          <section>
            {!uid ? (
              <Login />
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!times.includes(slot) || pending) return;
                  const data = new FormData(e.currentTarget),
                    client = String(data.get("client")).trim();
                  if (client.length < 2) return say("Informe seu nome.");
                  wait(true);
                  try {
                    await change(id, {
                      id: crypto.randomUUID(),
                      uid,
                      client,
                      phone: String(data.get("phone")),
                      pro: p.id,
                      member: s.team.indexOf(p),
                      professional: p.name,
                      svc: s.services.indexOf(v),
                      title: v.name,
                      price: v.price,
                      size: v.size,
                      slot,
                    });
                    set(0);
                    go(
                      owner ? "Agenda" : "Minhas reservas",
                      auth
                        ? "Reserva confirmada."
                        : "Reserva de teste salva neste navegador.",
                    );
                  } catch {
                    go(
                      "Reservar",
                      "Não foi possível confirmar. Confira se o horário ainda está livre e tente novamente.",
                    );
                  } finally {
                    wait(false);
                  }
                }}
              >
                <small>03 / Seus dados</small>
            {auth && <p>O estabelecimento receberá seu nome e WhatsApp para administrar esta reserva.</p>}
                <h2>Confirmar reserva</h2>
                <label>
                  Nome
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    name="client"
                    autoComplete="name"
                  />
                </label>
                <label>
                  WhatsApp com DDD
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10,11}"
                    placeholder="11999999999"
                    name="phone"
                    autoComplete="tel-national"
                  />
                </label>
                {times.includes(slot) && (
                  <p>
                    {v.name} com {p.name} · {label(day)} às{" "}
                    {clock(slot - midnight(day))} · {cash(v.price)}
                  </p>
                )}
                <button
                  className="primary"
                  disabled={!times.includes(slot) || pending}
                >
                  Confirmar horário
                </button>
              </form>
            )}
          </section>
        </div>
      ) : (
        <div className="narrow">
          {!uid ? (
            <section>
              <Login />
            </section>
          ) : (
            <>
              <h1>{view}</h1>
              {owner && (
                <section>
                  <h2>{s.name}</h2>
                  <a href={url}>
                    Abrir página do cliente <ChevronRight />
                  </a>
                  {auth && (
                    <button
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(url);
                          say("Link copiado.");
                        } catch {
                          say(url);
                        }
                      }}
                    >
                      <Copy />
                      Copiar link
                    </button>
                  )}
                </section>
              )}
              <section>
                <h2>Próximos atendimentos</h2>
                {!visits.some((b) => (b.slot + b.size) * unit > Date.now()) && (
                  <p>Nenhuma reserva futura.</p>
                )}
                {visits
                  .filter((b) => (b.slot + b.size) * unit > Date.now())
                  .map((b) => {
                    const d = dateKey(b.slot * unit);
                    return (
                      <article key={b.id}>
                        <b>
                          {label(d)} · {clock(b.slot - midnight(d))} ·{" "}
                          {b.size * 30} min
                        </b>
                        <h3>
                          {b.title} com {b.professional}
                        </h3>
                        <p>
                          {b.client} · {cash(b.price)}
                        </p>
                        {owner && (auth || !b.uid.startsWith("connect-")) && (
                          <a href={"https://wa.me/55" + b.phone}>{b.phone}</a>
                        )}
                        <button
                          disabled={pending}
                          onClick={async () => {
                            if (
                              confirm(
                                "Cancelar esta reserva e liberar o horário?",
                              )
                            ) {
                              wait(true);
                              try {
                                await change(id, b, true);
                                say("Reserva cancelada.");
                              } catch {
                                say("Não foi possível cancelar.");
                              } finally {
                                wait(false);
                              }
                            }
                          }}
                        >
                          Cancelar reserva
                        </button>
                      </article>
                    );
                  })}
                <button className="primary" onClick={() => go("Reservar")}>
                  Novo agendamento
                </button>
              </section>
            </>
          )}
        </div>
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
