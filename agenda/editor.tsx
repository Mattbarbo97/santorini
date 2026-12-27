import { useState } from "react";
import { clock, range, type Shop } from "./model";
import { save } from "./store";
import { MapPin, Instagram, MessageCircle, Plus, Trash2 } from "lucide-react";
export function Profile({ s }: { s: Shop }) {
  return (
    <header style={{ backgroundColor: s.color }}>
      {s.cover && /^data:image\/(webp|png|jpeg);base64,/.test(s.cover) && (
        <img className="cover" src={s.cover} alt="" />
      )}
      <div className="logo">
        {s.logo && /^data:image\/(webp|png|jpeg);base64,/.test(s.logo) ? (
          <img src={s.logo} alt="Logo" />
        ) : (
          s.name.trim()[0]
        )}
      </div>
      <h1>{s.name}</h1>
      <p>{s.bio}</p>
      <div className="links">
        {s.address && (
          <a
            rel="noreferrer"
            target="_blank"
            href={"https://maps.google.com/?q=" + encodeURIComponent(s.address)}
          >
            <MapPin />
            {s.address}
          </a>
        )}
        {s.instagram && (
          <a
            rel="noreferrer"
            target="_blank"
            href={
              "https://instagram.com/" +
              encodeURIComponent(s.instagram.replace(/^@/, ""))
            }
          >
            <Instagram />
            Instagram
          </a>
        )}
        {s.phone && (
          <a href={"https://wa.me/55" + s.phone.replace(/\D/g, "")}>
            <MessageCircle />
            WhatsApp
          </a>
        )}
      </div>
    </header>
  );
}
export function Editor({
  id,
  value,
  done,
}: {
  id: string;
  value: Shop;
  done: (s: Shop) => void;
}) {
  const [s, set] = useState(value),
    [msg, say] = useState(""),
    [pending, wait] = useState(false);
  function patch(v: Partial<Shop>) {
    set((old) => ({ ...old, ...v }));
    say("");
  }
  async function photo(file: File, k: "cover" | "logo") {
    try {
      const img = await createImageBitmap(file),
        scale = Math.min(
          1,
          (k === "cover" ? 1100 : 240) / Math.max(img.width, img.height),
        );
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas
        .getContext("2d")!
        .drawImage(img, 0, 0, canvas.width, canvas.height);
      img.close();
      const data = canvas.toDataURL("image/webp", 0.76);
      if (data.length > 450000) throw Error();
      patch({ [k]: data });
    } catch {
      say("Use uma imagem menor em JPG ou PNG.");
    }
  }
  return (
    <form
      className="layout"
      onSubmit={async (e) => {
        e.preventDefault();
        if (
          !s.days.length ||
          s.end <= s.start ||
          s.services.some((x) => x.size > s.end - s.start || !x.name.trim()) ||
          !s.name.trim() ||
          s.team.some((p) => !p.name.trim()) ||
          new Set(s.team.map((p) => p.name.trim().toLowerCase())).size !==
            s.team.length
        )
          return say(
            "Confira os nomes, dias e horários. Cada profissional precisa de um nome distinto e os serviços devem caber no expediente.",
          );
        wait(true);
        try {
          await save(id, s);
          done(s);
        } catch {
          say("Não foi possível salvar. Confira a conexão e as imagens.");
        } finally {
          wait(false);
        }
      }}
    >
      <div>
        <section>
          <small>01 / Identidade</small>
          <h2>Seu espaço</h2>
          <label>
            Nome do estabelecimento
            <input
              required
              maxLength={55}
              value={s.name}
              onChange={(e) => patch({ name: e.target.value })}
            />
          </label>
          <label>
            Apresentação
            <textarea
              maxLength={180}
              value={s.bio}
              onChange={(e) => patch({ bio: e.target.value })}
            />
          </label>
          <div className="row">
            {(["logo", "cover"] as const).map((k) => (
              <label key={k}>
                {k === "logo" ? "Logo" : "Foto de capa"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) photo(f, k);
                  }}
                />
                {s[k] && (
                  <button type="button" onClick={() => patch({ [k]: "" })}>
                    Remover
                  </button>
                )}
              </label>
            ))}
          </div>
          <label>Cor principal</label>
          <div className="swatches">
            {["#713e54", "#174e46", "#202431", "#824323", "#463e79"].map(
              (c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={c}
                  style={{ background: c }}
                  onClick={() => patch({ color: c })}
                >
                  {c === s.color ? "✓" : ""}
                </button>
              ),
            )}
            <input
              type="color"
              aria-label="Outra cor"
              value={s.color}
              onChange={(e) => patch({ color: e.target.value })}
            />
          </div>
          <label>
            Endereço
            <input
              maxLength={150}
              value={s.address}
              onChange={(e) => patch({ address: e.target.value })}
            />
          </label>
          <div className="row">
            <label>
              WhatsApp com DDD
              <input
                type="tel"
                pattern="[0-9]{10,11}"
                placeholder="11999999999"
                value={s.phone}
                onChange={(e) =>
                  patch({ phone: e.target.value.replace(/\D/g, "") })
                }
              />
            </label>
            <label>
              Instagram
              <input
                pattern="@?[a-zA-Z0-9_.]{1,30}"
                placeholder="@seusalao"
                value={s.instagram}
                onChange={(e) => patch({ instagram: e.target.value })}
              />
            </label>
          </div>
        </section>
        <section>
          <small>02 / Catálogo</small>
          <h2>Serviços</h2>
          {s.services.map((v, i) => {
            const update = (p: Partial<typeof v>) =>
              patch({
                services: s.services.map((x, j) =>
                  j === i ? { ...x, ...p } : x,
                ),
              });
            return (
              <div className="service" key={i}>
                <label>
                  Serviço
                  <input
                    required
                    maxLength={60}
                    value={v.name}
                    onChange={(e) => update({ name: e.target.value })}
                  />
                </label>
                <label>
                  R$
                  <input
                    required
                    type="number"
                    min={0}
                    max={99999}
                    step=".01"
                    value={v.price}
                    onChange={(e) => update({ price: +e.target.value })}
                  />
                </label>
                <label>
                  Duração
                  <select
                    value={v.size}
                    onChange={(e) => update({ size: +e.target.value })}
                  >
                    {range(4).map((n) => (
                      <option key={n} value={n + 1}>
                        {(n + 1) * 30} min
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  aria-label="Excluir serviço"
                  disabled={s.services.length === 1}
                  onClick={() =>
                    patch({ services: s.services.filter((x) => x !== v) })
                  }
                >
                  <Trash2 />
                </button>
              </div>
            );
          })}
          <button
            type="button"
            onClick={() =>
              patch({
                services: [...s.services, { name: "", price: 0, size: 1 }],
              })
            }
          >
            <Plus />
            Adicionar serviço
          </button>
        </section>
        <section>
          <small>03 / Atendimento</small>
          <h2>Equipe e horários</h2>
          {s.team.map((p) => (
            <div className="row" key={p.id}>
              <input
                aria-label="Nome do profissional"
                maxLength={45}
                required
                value={p.name}
                onChange={(e) =>
                  patch({
                    team: s.team.map((x) =>
                      x === p ? { ...p, name: e.target.value } : x,
                    ),
                  })
                }
              />
              <button
                type="button"
                aria-label="Excluir profissional"
                disabled={s.team.length === 1}
                onClick={() => patch({ team: s.team.filter((x) => x !== p) })}
              >
                <Trash2 />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              patch({
                team: [...s.team, { id: crypto.randomUUID(), name: "" }],
              })
            }
          >
            <Plus />
            Adicionar profissional
          </button>
          <p>Dias de atendimento da equipe</p>
          <div className="days">
            {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((d, i) => (
              <button
                type="button"
                aria-pressed={s.days.includes(i)}
                key={d}
                onClick={() =>
                  patch({
                    days: s.days.includes(i)
                      ? s.days.filter((x) => x !== i)
                      : [...s.days, i],
                  })
                }
              >
                {d}
              </button>
            ))}
          </div>
          <div className="row">
            {(["start", "end"] as const).map((k) => (
              <label key={k}>
                {k === "start" ? "Abre às" : "Fecha às"}
                <select
                  value={s[k]}
                  onChange={(e) => patch({ [k]: +e.target.value })}
                >
                  {range(49).map((n) => (
                    <option value={n} key={n}>
                      {clock(n)}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <p>Horário de Brasília. Reservas existentes são mantidas.</p>
        </section>
        <footer>
          <strong role="status">{msg}</strong>
          <button className="primary" disabled={pending}>
            Salvar alterações
          </button>
        </footer>
      </div>
      <aside>
        <small>Prévia do cliente</small>
        <Profile s={s} />
        <section>
          <h2>Serviços</h2>
          {s.services.map((v, i) => (
            <p className="item" key={i}>
              <span>
                {v.name}
                <em>{v.size * 30} min</em>
              </span>
              <b>
                {v.price.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </b>
            </p>
          ))}
        </section>
      </aside>
    </form>
  );
}
