import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Cable,
  CalendarDays,
  MessagesSquare,
  Instagram,
  MessageCircle,
  KeyRound,
  ArrowUpRight,
  Send,
  CheckCheck,
  Check,
  Clock3,
  Unplug,
  CalendarCheck2,
  Copy,
  Trash2,
  Radio,
  ArrowRight,
  Bell,
  RefreshCw,
  ChevronRight,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "./style.css";
import { local, localChange, storage } from "../agenda/local";
import {
  cash,
  available,
  dateKey,
  midnight,
  clock,
  range,
  unit,
  slots,
  weekday,
  type Booking,
} from "../agenda/model";

const channels = ["WhatsApp", "Instagram"];
const people = ["Marina Costa", "Luiza Martins"];
const demoKey = "connect-demo-v1";
const today = dateKey(Date.now());
const dates = range(31).map((n) => dateKey((midnight(today) + n * 48) * unit));
const dateLabel = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    timeZone: "America/Sao_Paulo",
  });
const hour = (t: number) => clock(t - midnight(dateKey(t * unit)));
const when = (t: number) => dateLabel(dateKey(t * unit)) + " às " + hour(t);
const standalone =
  location.protocol === "file:" ||
  Boolean(import.meta.env.VITE_AGENDA_FIREBASE);
type Line = { client: boolean; text: string };
type Options = {
  online: boolean[];
  key: string;
  reminder: boolean;
  history: Line[][];
};
const defaults: Options = {
  online: [true, true],
  key: "",
  reminder: true,
  history: [[], []],
};
function Channel({ i }: { i: number }) {
  return i === 0 ? (
    <MessageCircle className="wa" />
  ) : (
    <Instagram className="ig" />
  );
}
function App() {
  const [data, reload] = useState(local);
  const [opts, update] = useState<Options>(
    () => JSON.parse(storage.getItem(demoKey) || "null") || defaults,
  );
  const [page, go] = useState(0),
    [contact, setContact] = useState(0),
    [notice, setNotice] = useState(""),
    [token, input] = useState(""),
    [result, output] = useState("");
  function save(patch: Partial<Options>) {
    const next = { ...opts, ...patch };
    storage.setItem(demoKey, JSON.stringify(next));
    update(next);
  }
  useEffect(() => {
    const refresh = () => {
      reload(local());
      update(JSON.parse(storage.getItem(demoKey) || "null") || defaults);
    };
    window.addEventListener("storage", refresh);
    window.addEventListener("agenda", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("agenda", refresh);
    };
  }, []);
  const visits = data.bookings
    .filter((b) => (b.slot + b.size) * unit > Date.now())
    .sort((a, b) => a.slot - b.slot);
  function navigate(i: number) {
    go(i);
    setNotice("");
    window.scrollTo(0, 0);
  }
  function open(i: number) {
    setContact(i);
    navigate(0);
  }
  function keyChange(key: string) {
    save({ key });
    input("");
    output("");
    setNotice(key ? "Chave de teste gerada." : "Chave revogada.");
  }
  return (
    <>
      <header>
        <div className="wrap top">
          <div className="brand">
            <Cable />
            Santorini <span>Connect</span>
          </div>
          <div className="shop">
            <b>{data.shop.name}</b>
            <small>Ambiente de demonstração</small>
          </div>
        </div>
      </header>
      <main className="wrap">
        <nav>
          {["Conversas", "Agenda", "Integrações", "API Key"].map((s, i) => {
            const Icon = [MessagesSquare, CalendarDays, Radio, KeyRound][i];
            return (
              <button
                key={s}
                aria-pressed={page === i}
                onClick={() => navigate(i)}
              >
                <Icon />
                {s}
              </button>
            );
          })}
        </nav>
        <div className="heading">
          <h1>
            {
              [
                "Central de conversas",
                "Agenda do salão",
                "Integrações",
                "Chave de API",
              ][page]
            }
          </h1>
          <span className="badge">Simulação local</span>
        </div>
        <p className="intro">
          {
            [
              "Responda como cliente para testar uma reserva. Use apenas dados fictícios.",
              "As reservas dos dois canais aparecem aqui. Horários de Brasília.",
              "Ative ou pause cada canal para testar a experiência do cliente.",
              "Experimente gerar, testar e revogar uma chave fictícia.",
            ][page]
          }
        </p>
        {notice && (
          <p className="notice" role="status">
            {notice}
          </p>
        )}
        {page === 0 && (
          <div className="grid">
            <aside>
              <h3>Atendimentos</h3>
              {people.map((person, i) => (
                <button
                  className="person"
                  key={i}
                  aria-pressed={i === contact}
                  onClick={() => open(i)}
                >
                  <span className={"avatar a" + i}>
                    {person
                      .split(" ")
                      .map((x) => x[0])
                      .join("")}
                  </span>
                  <span>
                    {person}
                    <small>
                      <Channel i={i} />
                      {opts.online[i] ? channels[i] : "Pausado"}
                    </small>
                  </span>
                  <ChevronRight />
                </button>
              ))}
              <div className="summary">
                <CalendarCheck2 />
                <b>
                  {visits.length}{" "}
                  {visits.length === 1 ? "reserva futura" : "reservas futuras"}
                </b>
                <button onClick={() => navigate(1)}>
                  Ver agenda <ArrowRight />
                </button>
              </div>
            </aside>
            {opts.online[contact] ? (
              <Chat
                key={contact}
                i={contact}
                data={data}
                opts={opts}
                save={save}
                navigate={navigate}
              />
            ) : (
              <section className="pad">
                <Unplug />
                <h2>Canal pausado</h2>
                <button className="primary" onClick={() => navigate(2)}>
                  Configurar canais
                </button>
              </section>
            )}
          </div>
        )}
        {page === 1 && (
          <section className="pad">
            {!standalone && (
              <a href="../agenda/">
                Personalizar estabelecimento <ArrowUpRight />
              </a>
            )}
            {!visits.length && (
              <>
                <h2>A agenda está livre</h2>
                <p>Escolha uma conversa para marcar o primeiro horário.</p>
              </>
            )}
            {visits.map((b) => {
              const i = channels.findIndex((_, i) => b.uid === "connect-" + i);
              return (
                <article key={b.id}>
                  <div>
                    <b>{when(b.slot)}</b>
                    <small>
                      {b.size * 30} min · {cash(b.price)}
                    </small>
                  </div>
                  <div>
                    <b>{b.client}</b>
                    <small>
                      {b.title} · {b.professional}
                    </small>
                  </div>
                  {i >= 0 ? (
                    <button onClick={() => open(i)}>
                      <Channel i={i} />
                      {channels[i]} <ChevronRight />
                    </button>
                  ) : (
                    <small>Agenda local</small>
                  )}
                </article>
              );
            })}
            <button className="primary" onClick={() => navigate(0)}>
              Abrir conversas
            </button>
          </section>
        )}
        {page === 2 && (
          <section className="pad">
            {channels.map((name, i) => (
              <article key={name}>
                <div>
                  <b>
                    <Channel i={i} />
                    {name}
                  </b>
                  <small>
                    {opts.online[i] ? "Conexão simulada ativa" : "Desconectado"}
                  </small>
                </div>
                <button
                  onClick={() =>
                    save({
                      online: opts.online.map((v, j) => (j === i ? !v : v)),
                    })
                  }
                >
                  {opts.online[i] ? "Desconectar" : "Simular conexão"}
                </button>
              </article>
            ))}
            <article>
              <div>
                <b>
                  <Bell />
                  Lembretes
                </b>
                <small>
                  Exibir a opção de simular um lembrete após a reserva.
                </small>
              </div>
              <button
                aria-pressed={opts.reminder}
                onClick={() => save({ reminder: !opts.reminder })}
              >
                {opts.reminder ? "Ativados" : "Desativados"}
              </button>
            </article>
            <p>
              Nenhuma conta da Meta é acessada. As respostas seguem regras
              locais e nenhum aviso é enviado.
            </p>
          </section>
        )}
        {page === 3 && (
          <section className="pad">
            <h2>API de disponibilidade</h2>
            <p>
              Esta chave funciona apenas neste simulador. Não cole credenciais
              reais.
            </p>
            {opts.key ? (
              <>
                <code>{opts.key}</code>
                <div className="actions">
                  <button
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(opts.key);
                        setNotice("Chave copiada.");
                      } catch {
                        setNotice("Selecione a chave e copie manualmente.");
                      }
                    }}
                  >
                    <Copy />
                    Copiar
                  </button>
                  <button
                    onClick={() => {
                      input(opts.key);
                      output("");
                    }}
                  >
                    Usar no teste
                  </button>
                  <button onClick={() => keyChange("")}>
                    <Trash2 />
                    Revogar
                  </button>
                </div>
              </>
            ) : (
              <button
                className="primary"
                onClick={() => keyChange("st_demo_" + crypto.randomUUID())}
              >
                <KeyRound />
                Gerar chave de teste
              </button>
            )}
            <hr />
            <h3>Consultar horários</h3>
            <p>
              {data.shop.team[0].name} · {data.shop.services[0].name} · Próximo
              dia disponível
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!opts.key || token !== opts.key)
                  return output("401 · Chave ausente, inválida ou revogada.");
                const times = dates
                  .map((d) =>
                    available(
                      data.shop,
                      d,
                      data.shop.team[0].id,
                      data.shop.services[0].size,
                      data.bookings.flatMap(slots),
                    ),
                  )
                  .find((a) => a.length);
                output(
                  "200 · " +
                    (times
                      ? dateLabel(dateKey(times[0] * unit)) +
                        " · " +
                        times.map(hour).join(", ")
                      : "Sem vagas nos próximos 31 dias."),
                );
              }}
            >
              <input
                aria-label="Chave de teste"
                placeholder="st_demo_…"
                value={token}
                onChange={(e) => {
                  input(e.target.value);
                  output("");
                }}
              />
              <button className="primary">Testar chave</button>
            </form>
            {result && <code role="status">{result}</code>}
          </section>
        )}
        <footer>Somente neste navegador · Sem envio de mensagens reais</footer>
      </main>
    </>
  );
}
type ChatProps = {
  i: number;
  data: ReturnType<typeof local>;
  opts: Options;
  save: (p: Partial<Options>) => void;
  navigate: (n: number) => void;
};
function Chat({ i, data, opts, save, navigate }: ChatProps) {
  const { shop: s, bookings } = data,
    uid = "connect-" + i;
  const active = bookings.find(
    (b) => b.uid === uid && (b.slot + b.size) * unit > Date.now(),
  );
  const [svc, service] = useState(0),
    [member, professional] = useState(0),
    [date, pick] = useState(""),
    [slot, select] = useState(0),
    [draft, write] = useState(""),
    [mode, view] = useState(""),
    [pending, wait] = useState(false);
  const v = s.services[svc] || s.services[0],
    p = s.team[member] || s.team[0];
  const busy = bookings.filter((b) => b !== active).flatMap(slots);
  const free = (d: string) => available(s, d, p.id, v.size, busy);
  const days = dates.filter((d) => s.days.includes(weekday(d)));
  const day = days.includes(date)
    ? date
    : days.filter((d) => d !== today).find((d) => free(d).length) ||
      days.find((d) => free(d).length) ||
      days[0];
  const times = free(day);
  const request =
    "Oi! Tem horário para " + s.services[0].name.toLowerCase() + "?";
  const lines = opts.history[i].length
    ? opts.history[i]
    : [
        { client: true, text: request },
        {
          client: false,
          text:
            "Oi, " +
            people[i].split(" ")[0] +
            "! Temos estes horários com " +
            s.team[0].name +
            ". Qual você prefere?",
        },
      ];
  const history = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (history.current)
      history.current.scrollTop = history.current.scrollHeight;
  }, [lines.length, mode, slot]);
  function say(client: string, text: string) {
    const added = client
      ? [
          { client: true, text: client },
          { client: false, text },
        ]
      : [{ client: false, text }];
    save({
      history: opts.history.map((h, j) =>
        i === j ? [...lines, ...added].slice(-40) : h,
      ),
    });
  }
  function reset() {
    select(0);
    view("");
  }
  async function confirm(cancel = false) {
    if (pending || (!cancel && !times.includes(slot))) return;
    wait(true);
    try {
      if (cancel && active) {
        await localChange(active, true);
        say(
          "Cancelar meu horário",
          "Reserva cancelada. O horário foi liberado.",
        );
      } else {
        const b: Booking = {
          id: crypto.randomUUID(),
          uid,
          client: people[i],
          phone: "11000000000",
          member: s.team.indexOf(p),
          pro: p.id,
          professional: p.name,
          svc: s.services.indexOf(v),
          title: v.name,
          price: v.price,
          size: v.size,
          slot,
        };
        await localChange(b, false, active);
        say(
          "Confirmar " + when(slot),
          (active ? "Horário alterado! " : "Reserva confirmada! ") +
            v.name +
            " com " +
            p.name +
            " em " +
            when(slot) +
            ".",
        );
      }
    } catch {
      say("", "A agenda mudou. Confira os horários e tente novamente.");
    } finally {
      reset();
      wait(false);
    }
  }
  function reply() {
    const msg = draft.trim();
    if (!msg) return;
    write("");
    const text = msg
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
    if (/preco|valor|quanto|servico/.test(text))
      say(
        msg,
        s.services.map((x) => x.name + " · " + cash(x.price)).join("\n"),
      );
    else if (/endereco|onde/.test(text))
      say(msg, s.address || "Endereço ainda não informado.");
    else if (active && /cancel/.test(text)) {
      view("cancel");
      say(msg, "Confirma o cancelamento?");
    } else if (active && /remarc|reagend|mudar|trocar/.test(text)) {
      view("edit");
      select(0);
      say(msg, "Escolha um novo horário abaixo.");
    } else if (active && mode !== "edit")
      say(
        msg,
        "Sua reserva é " +
          when(active.slot) +
          ". Você pode remarcar ou cancelar abaixo.",
      );
    else {
      const match = text.match(/\b(\d{1,2})(?:h|:)(\d{2})?\b/);
      const wanted = match
        ? times.find(
            (t) =>
              hour(t) === match[1].padStart(2, "0") + ":" + (match[2] || "00"),
          )
        : 0;
      select(wanted || 0);
      say(
        msg,
        wanted
          ? "Confira os detalhes e confirme a reserva."
          : match
            ? "Esse horário está indisponível. Escolha uma das opções abaixo."
            : "Escolha o serviço e toque em um horário livre. Também posso informar preços e endereço.",
      );
    }
  }
  return (
    <section className="chat">
      <div className="chathead">
        <Channel i={i} />
        <div>
          <b>{people[i]}</b>
          <small>{channels[i]} · Atendimento automático simulado</small>
        </div>
      </div>
      <div className="messages" ref={history} aria-live="polite">
        {lines.map((l, n) => (
          <div key={n} className={l.client ? "bubble client" : "bubble"}>
            {l.text}
            {!l.client && <CheckCheck />}
          </div>
        ))}
      </div>
      <div className="panel">
        {active && mode !== "edit" ? (
          <>
            <b>
              <CalendarCheck2 />
              {when(active.slot)}
            </b>
            <p>
              {active.title} · {active.professional} · {cash(active.price)}
            </p>
            {mode === "cancel" ? (
              <div className="actions">
                <button disabled={pending} onClick={() => confirm(true)}>
                  Confirmar cancelamento
                </button>
                <button onClick={reset}>Manter reserva</button>
              </div>
            ) : (
              <div className="actions">
                <button className="primary" onClick={() => navigate(1)}>
                  Ver agenda
                </button>
                <button onClick={() => view("edit")}>
                  <RefreshCw />
                  Remarcar
                </button>
                <button onClick={() => view("cancel")}>Cancelar</button>
                {opts.reminder && (
                  <button
                    onClick={() =>
                      say(
                        "",
                        "Lembrete de teste · " +
                          active.title +
                          " com " +
                          active.professional +
                          " em " +
                          when(active.slot) +
                          ".",
                      )
                    }
                  >
                    <Bell />
                    Simular lembrete
                  </button>
                )}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="fields">
              <label>
                Serviço
                <select
                  value={s.services.indexOf(v)}
                  onChange={(e) => {
                    service(+e.target.value);
                    select(0);
                  }}
                >
                  {s.services.map((x, j) => (
                    <option key={j} value={j}>
                      {x.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Profissional
                <select
                  value={s.team.indexOf(p)}
                  onChange={(e) => {
                    professional(+e.target.value);
                    select(0);
                  }}
                >
                  {s.team.map((x, j) => (
                    <option key={x.id} value={j}>
                      {x.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Data
                <select
                  value={day}
                  onChange={(e) => {
                    pick(e.target.value);
                    select(0);
                  }}
                >
                  {days.map((d) => (
                    <option key={d} value={d}>
                      {dateLabel(d)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="details">
              <Clock3 />
              {v.size * 30} min · {cash(v.price)} · Horário de Brasília
            </div>
            <div className="times">
              {times.map((t) => (
                <button
                  key={t}
                  aria-pressed={slot === t}
                  onClick={() => select(t)}
                >
                  {hour(t)}
                </button>
              ))}
            </div>
            {!times.length && <p>Sem horários livres. Escolha outra data.</p>}
            <div className="actions">
              {times.includes(slot) && (
                <button
                  className="primary"
                  disabled={pending}
                  onClick={() => confirm()}
                >
                  <Check />
                  {active ? "Confirmar alteração" : "Confirmar"} · {hour(slot)}
                </button>
              )}
              {active && <button onClick={reset}>Manter reserva</button>}
            </div>
          </>
        )}
      </div>
      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          reply();
        }}
      >
        <input
          aria-label="Mensagem do cliente"
          value={draft}
          maxLength={240}
          onChange={(e) => write(e.target.value)}
          placeholder="Pergunte o preço ou digite 14h…"
        />
        <button
          className="primary"
          aria-label="Enviar na simulação"
          disabled={pending}
        >
          <Send />
        </button>
      </form>
    </section>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
