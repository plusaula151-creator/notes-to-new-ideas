import { useId, useState } from "react";
import { Lock, Coins, Check, Glasses, HardHat, Hand, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import cloudImg from "@/assets/pet-cloud.png";
import {
  accessories,
  skins,
  streakPets,
  canBuy,
  buyItem,
  equipPet,
  equipSkin,
  toggleAccessory,
  unlockPet,
  type PetCustomization,
  type StreakPetId,
  type Wallet,
} from "@/lib/aulaplus";
import { useI18n } from "@/lib/i18n";

/** Nubi sin accesorios, para tarjetas y rincones de la app. */
export function NubiAvatar({ size = 80, animated = false }: { size?: number; animated?: boolean }) {
  return <StreakPetAvatar custom={{ pet: "cloud", skin: "normal", accessories: [] }} size={size} animated={animated} />;
}

const shapePaths: Record<string, string> = {
  circle: "M50 6a44 44 0 1 1 0 88 44 44 0 0 1 0-88z",
  square: "M14 14h72v72H14z",
  triangle: "M50 8 92 88H8z",
  star: "M50 4l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 36l31-4z",
  hexagon: "M50 4 89 27v46L50 96 11 73V27z",
  diamond: "M50 4 92 50 50 96 8 50z",
  heart: "M50 88C20 66 6 48 6 32 6 16 18 6 30 6c9 0 16 5 20 12C54 11 61 6 70 6c12 0 24 10 24 26 0 16-14 34-44 56z",
};

const shapeColors: Record<string, string> = {
  circle: "#f7941e",
  square: "#43a047",
  triangle: "#e53935",
  star: "#fdd835",
  hexagon: "#3b5bdb",
  diamond: "#4dd0e1",
  heart: "#ec407a",
};
const shapeDark: Record<string, string> = {
  circle: "#d97a0e",
  square: "#357a38",
  triangle: "#b71c1c",
  star: "#d4b106",
  hexagon: "#2c4bb5",
  diamond: "#26a3b8",
  heart: "#c2185b",
};

const baseCoral = "#ff8a70";
const baseCoralDark = "#f26f55";

/** Rellenos de cada piel, en coordenadas del dibujo para que cuerpo y extremidades compartan el mismo diseño. */
function SkinDefs({ id, skin }: { id: string; skin: string }) {
  const U = { patternUnits: "userSpaceOnUse" as const };
  switch (skin) {
    case "tierra":
      return (
        <pattern id={id} {...U} x="-12" y="-6" width="124" height="118">
          <rect x="-12" y="-6" width="124" height="118" fill="#3a8fd6" />
          <path d="M10 20c10-8 24-6 28 4s-6 14-2 24-14 12-20 4S0 28 10 20z" fill="#5fae3a" />
          <path d="M58 52c8-6 22-2 26 8s-4 20-14 22-20-4-18-14 0-12 6-16z" fill="#5fae3a" />
          <path d="M62 10c6-2 14 2 12 8s-10 4-14 2-2-8 2-10z" fill="#5fae3a" />
        </pattern>
      );
    case "futbol":
      return (
        <pattern id={id} {...U} x="0" y="0" width="34" height="34">
          <rect width="34" height="34" fill="#fbfbfb" />
          <path d="M17 6l8 6-3 9h-10l-3-9z" fill="#1f1f2e" />
          <path d="M0 26l5 4-2 6M34 26l-5 4 2 6M17 6V0M25 12l9-3M9 12l-9-3M22 21l6 5M12 21l-6 5" stroke="#1f1f2e" strokeWidth="1.4" fill="none" />
        </pattern>
      );
    case "galaxia":
      return (
        <pattern id={id} {...U} x="0" y="0" width="40" height="40">
          <rect width="40" height="40" fill="#2a0f5c" />
          <circle cx="20" cy="20" r="14" fill="#5a189a" opacity=".6" />
          <circle cx="6" cy="8" r="1.4" fill="#fff" /><circle cx="30" cy="12" r="1" fill="#fff" />
          <circle cx="22" cy="30" r="1.6" fill="#ffd6ff" /><circle cx="12" cy="24" r=".8" fill="#fff" />
          <circle cx="36" cy="34" r="1.1" fill="#bde0fe" />
        </pattern>
      );
    case "dorado":
      return (
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0" stopColor="#fff1a8" /><stop offset=".35" stopColor="#ffc300" />
          <stop offset=".7" stopColor="#e09f00" /><stop offset="1" stopColor="#b07800" />
        </linearGradient>
      );
    case "arcoiris":
      return (
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="50" y1="-6" x2="50" y2="112">
          {["#ff595e", "#ff924c", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93"].flatMap((c, i, a) => [
            <stop key={c + "a"} offset={i / a.length} stopColor={c} />,
            <stop key={c + "b"} offset={(i + 1) / a.length} stopColor={c} />,
          ])}
        </linearGradient>
      );
    case "sandia":
      return (
        <pattern id={id} {...U} x="0" y="0" width="20" height="20">
          <rect width="20" height="20" fill="#ef476f" />
          <ellipse cx="6" cy="6" rx="1.4" ry="2.4" fill="#1f1f2e" transform="rotate(20 6 6)" />
          <ellipse cx="15" cy="15" rx="1.4" ry="2.4" fill="#1f1f2e" transform="rotate(-20 15 15)" />
        </pattern>
      );
    case "oceano":
      return (
        <pattern id={id} {...U} x="0" y="0" width="24" height="14">
          <rect width="24" height="14" fill="#118ab2" />
          <path d="M0 7q6-6 12 0t12 0" stroke="#7de2d1" strokeWidth="2" fill="none" />
        </pattern>
      );
    case "lava":
      return (
        <pattern id={id} {...U} x="0" y="0" width="30" height="30">
          <rect width="30" height="30" fill="#5c0a0a" />
          <path d="M0 10l8 4 6-6 8 8 8-4M4 30l6-8 8 2 4-8 8 4" stroke="#ff7b00" strokeWidth="2.4" fill="none" strokeLinejoin="round" />
        </pattern>
      );
    case "aurora":
      return (
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0" stopColor="#80ffdb" /><stop offset=".5" stopColor="#5390d9" /><stop offset="1" stopColor="#7400b8" />
        </linearGradient>
      );
    default:
      return null;
  }
}

/** Borde de cáscara para la sandía; el resto usa el contorno normal. */
const skinStroke: Record<string, string> = { sandia: "#2d9c48" };

/** Manitos y pies flotantes alrededor del cuerpo. */
function Limbs({ fill, stroke, round }: { fill: string; stroke: string; round: boolean }) {
  if (round) {
    // Mascota base: dos bracitos a los lados y dos pies abajo, como en el dibujo original.
    return (
      <g style={{ fill }} stroke={stroke} strokeWidth="2" strokeLinejoin="round">
        <ellipse cx="0" cy="58" rx="6.5" ry="11" transform="rotate(20 0 58)" />
        <ellipse cx="100" cy="58" rx="6.5" ry="11" transform="rotate(-20 100 58)" />
        <ellipse cx="34" cy="102" rx="11" ry="6.5" transform="rotate(-10 34 102)" />
        <ellipse cx="66" cy="102" rx="11" ry="6.5" transform="rotate(10 66 102)" />
      </g>
    );
  }
  return (
    <g style={{ fill }} stroke={stroke} strokeWidth="2" strokeLinejoin="round">
      <ellipse cx="2" cy="52" rx="7" ry="9" transform="rotate(-18 2 52)" />
      <ellipse cx="98" cy="52" rx="7" ry="9" transform="rotate(18 98 52)" />
      <ellipse cx="36" cy="103" rx="10" ry="6.5" />
      <ellipse cx="64" cy="103" rx="10" ry="6.5" />
    </g>
  );
}

function Face({ base }: { base: boolean }) {
  if (base) {
    // Ojos alargados y boquita en "v", mirando al frente.
    return (
      <g className="streak-face" fill="#1f1f2e">
        <path d="M33 34c3-1 6 1 6 6l-1 14c0 3-3 4-5 3-2-2-3-6-3-10 0-6 1-12 3-13z" />
        <path d="M63 36c3-1 5 2 5 6l-1 13c-1 3-4 4-6 2-2-3-2-7-2-11 0-5 1-9 4-10z" />
        <path d="M46 68l4 4 4-4" stroke="#1f1f2e" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }
  return (
    <g className="streak-face">
      <ellipse cx="40" cy="46" rx="3.4" ry="7" fill="#1f1f2e" />
      <ellipse cx="60" cy="46" rx="3.4" ry="7" fill="#1f1f2e" />
      <path d="M45 62q5 4 10 0" stroke="#1f1f2e" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function StreakPetAvatar({
  custom,
  size = 120,
  animated = true,
}: {
  custom: PetCustomization;
  size?: number;
  animated?: boolean;
}) {
  const { t } = useI18n();
  const uid = useId().replace(/:/g, "");
  const worn = accessories.filter((a) => custom.accessories.includes(a.id));
  const lentes = worn.find((a) => a.category === "lentes");
  const gorro = worn.find((a) => a.category === "gorros");
  const manos = worn.find((a) => a.category === "manos");
  const base = custom.pet === "circle";
  const cloud = custom.pet === "cloud";
  const skinned = custom.skin !== "normal";
  const paintId = `skin-${uid}`;
  const bodyFill = skinned ? `url(#${paintId})` : base ? baseCoral : (shapeColors[custom.pet] ?? "#ffd166");
  const limbFill = skinned
    ? custom.skin === "sandia" ? "#2d9c48" : `url(#${paintId})`
    : base ? baseCoralDark : (shapeDark[custom.pet] ?? "#888");
  const outline = base && !skinned ? "none" : "#1f1f2e";
  return (
    <div
      className={`streak-pet skin-${custom.skin} ${animated ? "floating" : ""}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={t("Tu mascota de racha")}
    >
      {cloud ? (
        <svg viewBox="0 0 100 100" width={size} height={size} className="streak-base" aria-hidden>
          <defs>
            <SkinDefs id={paintId} skin={custom.skin} />
            <mask id={`m-${uid}`} style={{ maskType: "alpha" }}>
              <image href={cloudImg} x="0" y="0" width="100" height="100" />
            </mask>
          </defs>
          <image href={cloudImg} x="0" y="0" width="100" height="100" />
          {skinned && (
            <rect x="-12" y="-6" width="124" height="118" fill={`url(#${paintId})`} mask={`url(#m-${uid})`} />
          )}
          {skinned && (
            <image href={cloudImg} x="0" y="0" width="100" height="100" style={{ mixBlendMode: "luminosity", opacity: 0.5 }} />
          )}
        </svg>
      ) : (
      <svg viewBox="-12 -6 124 118" width={size} height={size} className="streak-base streak-shape" aria-hidden>
          <defs>
            <SkinDefs id={paintId} skin={custom.skin} />
          </defs>
          <Limbs fill={limbFill} stroke={outline} round={base} />
          <path
            d={base ? shapePaths["circle"] : shapePaths[custom.pet]}
            className="streak-fill"
            style={{
              fill: bodyFill,
              stroke: skinStroke[custom.skin] ?? (base && !skinned ? "none" : "#2b2b3d"),
              strokeWidth: skinStroke[custom.skin] ? 5 : 2.5,
            }}
          />
          <g style={["galaxia", "lava"].includes(custom.skin) ? { filter: "invert(1)" } : undefined}><Face base={base} /></g>
        </svg>
      )}
      {gorro && <span className="acc acc-gorro" style={{ fontSize: size * 0.34 }}>{gorro.emoji}</span>}
      {lentes && <span className="acc acc-lentes" style={{ fontSize: size * 0.3 }}>{lentes.emoji}</span>}
      {manos && <span className="acc acc-manos" style={{ fontSize: size * 0.28 }}>{manos.emoji}</span>}
    </div>
  );
}

const wardrobeTabs = [
  { id: "lentes", label: "Lentes", icon: Glasses },
  { id: "gorros", label: "Gorros", icon: HardHat },
  { id: "manos", label: "Manos", icon: Hand },
  { id: "pieles", label: "Pieles", icon: Palette },
] as const;

export function Wardrobe({ wallet, onChange, totalPoints = 0 }: { wallet: Wallet; onChange: (w: Wallet) => void; totalPoints?: number }) {
  const { t } = useI18n();
  const [tab, setTab] = useState<(typeof wardrobeTabs)[number]["id"]>("lentes");
  const pet = streakPets.find((p) => p.id === wallet.custom.pet)!;

  const buy = (id: string) => {
    const next = buyItem(wallet, id);
    if (next !== wallet) onChange(next);
  };

  return (
    <div className="wardrobe">
      <div className="wardrobe-preview">
        <StreakPetAvatar custom={wallet.custom} size={160} />
        <h3>{pet.name}</h3>
        <span className="pill yellow">
          <Coins size={14} /> {wallet.coins} {t("monedas")}
        </span>
      </div>

      <div className="wardrobe-section">
        <h4>{t("Elige tu mascota")}</h4>
        <p className="text-muted-foreground text-sm" style={{ marginTop: -6 }}>
          {t("Nubi, Círculo, Cuadrado y Triángulo te acompañan desde el nivel 1. Estrella, Hexágono, Rombo y Corazón se desbloquean acumulando puntos de aprendizaje (50, 60, 70 y 80). ¡Sin dinero real, solo tu esfuerzo!")}
        </p>
        <div className="wardrobe-pets">
          {streakPets.map((p) => {
            const owned = wallet.owned.includes(p.id);
            const active = wallet.custom.pet === p.id;
            const unlockable = !owned && p.cost > 0 && totalPoints >= p.cost;
            return (
              <button
                key={p.id}
                type="button"
                className={`wardrobe-item ${active ? "equipped" : ""}`}
                disabled={!owned && !unlockable}
                onClick={() => {
                  if (owned) return onChange(equipPet(wallet, p.id as StreakPetId));
                  const next = unlockPet(wallet, p.id as StreakPetId, totalPoints);
                  if (next !== wallet) onChange(equipPet(next, p.id as StreakPetId));
                }}
              >
                <StreakPetAvatar custom={{ pet: p.id, skin: "normal", accessories: [] }} size={56} animated={false} />
                <small>{p.name}</small>
                {active ? (
                  <span className="wardrobe-tag on"><Check size={11} /> {t("Equipada")}</span>
                ) : owned ? (
                  <span className="wardrobe-tag">{t("Usar")}</span>
                ) : unlockable ? (
                  <span className="wardrobe-tag on">{t("¡Desbloquear!")}</span>
                ) : (
                  <span className="wardrobe-tag lock"><Lock size={11} /> {p.cost} pts</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="wardrobe-section">
        <div className="tab-row">
          {wardrobeTabs.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={`study-tab ${tab === item.id ? "active" : ""}`}
              onClick={() => setTab(item.id)}
            >
              <item.icon /> {t(item.label)}
            </Button>
          ))}
        </div>
        <div className="wardrobe-grid">
          {tab === "pieles"
            ? skins.map((s) => {
                const owned = wallet.owned.includes(s.id);
                const active = wallet.custom.skin === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={`wardrobe-item ${active ? "equipped" : ""}`}
                    onClick={() => (owned ? onChange(equipSkin(wallet, s.id)) : buy(s.id))}
                  >
                    <span className={`skin-dot skin-${s.id}`} />
                    <small>{s.name}</small>
                    {active ? (
                      <span className="wardrobe-tag on"><Check size={11} /> {t("Puesta")}</span>
                    ) : owned ? (
                      <span className="wardrobe-tag">{t("Usar")}</span>
                    ) : (
                      <span className="wardrobe-tag lock"><Lock size={11} /> {s.cost}</span>
                    )}
                  </button>
                );
              })
            : accessories
                .filter((a) => a.category === tab)
                .map((a) => {
                  const owned = wallet.owned.includes(a.id);
                  const active = wallet.custom.accessories.includes(a.id);
                  const affordable = canBuy(wallet, a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      className={`wardrobe-item ${active ? "equipped" : ""}`}
                      disabled={!owned && !affordable}
                      onClick={() => (owned ? onChange(toggleAccessory(wallet, a.id)) : buy(a.id))}
                    >
                      <span className="wardrobe-emoji">{a.emoji}</span>
                      <small>{a.name}</small>
                      {active ? (
                        <span className="wardrobe-tag on"><Check size={11} /> {t("Quitar")}</span>
                      ) : owned ? (
                        <span className="wardrobe-tag">{t("Equipar")}</span>
                      ) : (
                        <span className="wardrobe-tag lock"><Lock size={11} /> {a.cost}</span>
                      )}
                    </button>
                  );
                })}
        </div>
      </div>
    </div>
  );
}
