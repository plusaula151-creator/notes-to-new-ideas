import { useEffect, useRef, useState } from "react";
import {
  Network,
  ListChecks,
  Table2,
  Volume2,
  Pause,
  Play,
  Check,
  X,
  RotateCcw,
  Gauge,
  Shuffle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Notebook, Wallet, SessionFeeling } from "@/lib/aulaplus";
import { sessionReward, nextReviewDays, notebookPet } from "@/lib/aulaplus";
import { studyMaterial } from "@/lib/study-ai";
import { miloAudioLines, miloQuiz, miloTable, toolsMaterial } from "@/lib/milo/engine";
import { Coins, Smile, Meh, Frown } from "lucide-react";
import { toast } from "sonner";
import { AiMindMapView } from "./ai-study";
import { StreakPetAvatar } from "./streak-pet";
import { useI18n } from "@/lib/i18n";

type Tool = "map" | "quiz" | "table" | "audio";

function AudioPlayer({ title, lines, companion }: { title: string; lines: string[]; companion?: string | undefined }) {
  const { t } = useI18n();
  const pet = notebookPet(companion);
  const script = `${t("Resumen de {title}", { title })}. ${lines.join(" ")}`;
  const total = Math.max(8, Math.round(script.split(/\s+/).length / 2.6));
  const [pos, setPos] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const timer = useRef<number | null>(null);
  const stop = () => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
  };
  useEffect(
    () => () => {
      stop();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    },
    [],
  );
  function play(from = pos) {
    const words = script.split(/\s+/);
    const start = Math.floor((from / total) * words.length);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(words.slice(start).join(" "));
      u.lang = "es-ES";
      u.rate = rate;
      u.onend = () => {
        stop();
        setPlaying(false);
        setPos(total);
      };
      window.speechSynthesis.speak(u);
    }
    setPlaying(true);
    stop();
    timer.current = window.setInterval(
      () =>
        setPos((p) => {
          if (p + rate >= total) {
            stop();
            setPlaying(false);
            return total;
          }
          return p + rate;
        }),
      1000,
    );
  }
  function pause() {
    stop();
    setPlaying(false);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const current = Math.min(lines.length - 1, Math.floor((pos / total) * lines.length));
  return (
    <div className="audio-player">
      <div className="audio-top">
        <span className={playing ? "audio-pet talking" : "audio-pet"}>
          <StreakPetAvatar custom={{ pet: pet.id, skin: "normal", accessories: [] }} size={64} animated={false} />
        </span>
        <div className="flex-1 min-w-0">
          <small className="subtitle">{t("Resumen en audio")} · {pet.name}</small>
          <h3 className="truncate">{title}</h3>
        </div>
        <div className={`audio-wave ${playing ? "on" : ""}`} aria-hidden>
          {Array.from({ length: 14 }, (_, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.07}s` }} />
          ))}
        </div>
      </div>
      <input
        type="range"
        className="audio-range"
        min={0}
        max={total}
        step={1}
        value={pos}
        aria-label={t("Progreso del audio")}
        onChange={(e) => {
          const v = Number(e.target.value);
          setPos(v);
          if (playing) play(v);
        }}
      />
      <div className="flex justify-between text-xs font-bold text-muted-foreground">
        <span>{fmt(pos)}</span>
        <span>{fmt(total)}</span>
      </div>
      <div className="audio-controls">
        <Button
          variant="outline"
          size="icon"
          aria-label={t("Reiniciar")}
          onClick={() => {
            pause();
            setPos(0);
          }}
        >
          <RotateCcw />
        </Button>
        {playing ? (
          <Button size="lg" className="rounded-full" aria-label={t("Pausar")} onClick={pause}>
            <Pause />
          </Button>
        ) : (
          <Button
            size="lg"
            className="rounded-full"
            aria-label={t("Reproducir")}
            onClick={() => play(pos >= total ? 0 : pos)}
          >
            <Play />
          </Button>
        )}
        <Button
          variant="outline"
          size="sm"
          aria-label={t("Velocidad")}
          onClick={() => setRate((r) => (r >= 1.5 ? 0.75 : r + 0.25))}
        >
          <Gauge />
          {rate}x
        </Button>
      </div>
      <ol className="audio-transcript">
        {lines.map((s, i) => (
          <li key={s} className={i === current && pos > 0 ? "on" : ""}>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

const tabs: { id: Tool; label: string; icon: typeof Network }[] = [
  { id: "audio", label: "Resumen en audio", icon: Volume2 },
  { id: "map", label: "Mapa mental", icon: Network },
  { id: "quiz", label: "Cuestionario", icon: ListChecks },
  { id: "table", label: "Tabla de datos", icon: Table2 },
];

function ToolSwitch({ tool, setTool }: { tool: Tool; setTool: (t: Tool) => void }) {
  const { t } = useI18n();
  return (
    <div className="tool-switch">
      {tabs.map((item) => (
        <Button
          key={item.id}
          variant={tool === item.id ? "default" : "outline"}
          size="sm"
          onClick={() => setTool(item.id)}
        >
          <item.icon />
          {t(item.label)}
        </Button>
      ))}
    </div>
  );
}

export function StudyTools({
  notebook,
  update,
  wallet,
  onWalletChange,
  only,
}: {
  notebook: Notebook;
  update?: (n: Notebook) => void;
  wallet?: Wallet;
  onWalletChange?: (w: Wallet) => void;
  /** Muestra una sola herramienta como pestaña propia del cuaderno. */ only?: Tool;
}) {
  const { t } = useI18n();
  const studio = notebook.studio ?? {};
  const [toolState, setToolState] = useState<Tool>((studio.tool as Tool) ?? "map");
  const tool = only ?? toolState;
  const [picked, setPicked] = useState<Record<string, string>>(studio.quiz ?? {});
  const save = (patch: Partial<NonNullable<Notebook["studio"]>>) =>
    update?.({ ...notebook, studio: { ...studio, ...patch } });
  const setTool = (t: Tool) => {
    setToolState(t);
    save({ tool: t });
  };
  // Fuentes y apuntes primero; el resumen ya generado y la biblioteca del tema solo completan cuadernos con poco material.
  const text = studyMaterial(notebook);
  const generated = toolsMaterial("", [studio.ai?.summary?.markdown, studio.ai?.notes?.markdown]);
  if (tool === "map")
    return (
      <div className="study-tools">
        {!only && <ToolSwitch tool={tool} setTool={setTool} />}
        <AiMindMapView notebook={notebook} update={update} />
      </div>
    );
  const quizSeed = typeof studio.quizSeed === "number" ? studio.quizSeed : 7;
  const quiz = miloQuiz(notebook.name, text, 6, generated, quizSeed);
  const table = miloTable(notebook.name, text, generated);
  const summary = miloAudioLines(notebook.name, text, generated);
  const pick = (i: number, o: string) => {
    const next = { ...picked, [i]: o };
    setPicked(next);
    save({ quiz: next });
  };
  const score = quiz.filter((q, i) => picked[i] === q.answer).length;
  return (
    <div className="study-tools">
      {!only && <ToolSwitch tool={tool} setTool={setTool} />}
      {tool === "audio" && <AudioPlayer title={notebook.name} lines={summary} companion={notebook.companion} />}
      {tool === "quiz" && (
        <div className="quiz">
          {quiz.length === 0 && (
            <p className="text-muted-foreground">
              {t("Necesito fuentes un poco más largas para crear preguntas.")}
            </p>
          )}
          {quiz.length > 0 && (
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="pill mint">
                {t("Aciertos:")} {score} / {quiz.length}
              </span>
              <div className="flex gap-2 flex-wrap">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setPicked({});
                  save({ quiz: {}, rewarded: false });
                }}
              >
                <RotateCcw />
                {t("Reintentar")}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setPicked({});
                  save({ quiz: {}, rewarded: false, quizSeed: quizSeed + 1 });
                }}
              >
                <Shuffle />
                {t("Otras preguntas")}
              </Button>
              </div>
            </div>
          )}
          {quiz.length > 0 &&
            Object.keys(picked).length === quiz.length &&
            wallet &&
            onWalletChange && (
              <SessionResult
                score={score}
                total={quiz.length}
                streak={notebook.streak}
                rewarded={studio.rewarded === true}
                feeling={studio.feeling as SessionFeeling | undefined}
                onReward={(coins) => {
                  onWalletChange({ ...wallet, coins: wallet.coins + coins });
                  save({ rewarded: true });
                  toast.success(t("¡Ganaste {coins} monedas de estudio! 🪙", { coins }));
                }}
                onFeeling={(f) => {
                  const days = nextReviewDays(f);
                  const when = new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
                  save({ feeling: f, nextReview: when });
                  toast.success(t("Próximo repaso en {days} {unit} 📅", { days, unit: days === 1 ? t("día") : t("días") }));
                }}
              />
            )}
          {quiz.map((q, i) => (
            <div className="quiz-item" key={i}>
              <p>
                <strong>{i + 1}.</strong> {q.question}
              </p>
              <div className="quiz-options">
                {q.options.map((o) => {
                  const chosen = picked[i] === o;
                  const done = picked[i] !== undefined;
                  return (
                    <Button
                      key={o}
                      size="sm"
                      variant="outline"
                      disabled={done}
                      className={done && o === q.answer ? "quiz-right" : chosen ? "quiz-wrong" : ""}
                      onClick={() => pick(i, o)}
                    >
                      {done && o === q.answer && <Check />}
                      {chosen && o !== q.answer && <X />}
                      {o}
                    </Button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
      {tool === "table" && (
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>{t("Concepto")}</th>
                <th>{t("Veces")}</th>
                <th>{t("Contexto")}</th>
              </tr>
            </thead>
            <tbody>
              {table.map((r) => (
                <tr key={r.term}>
                  <td>
                    <strong>{r.term}</strong>
                  </td>
                  <td>{r.count}</td>
                  <td>{r.context}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function SessionResult({
  score,
  total,
  streak,
  rewarded,
  feeling,
  onReward,
  onFeeling,
}: {
  score: number;
  total: number;
  streak: number;
  rewarded: boolean;
  feeling?: SessionFeeling | undefined;
  onReward: (coins: number) => void;
  onFeeling: (f: SessionFeeling) => void;
}) {
  const { t } = useI18n();
  const coins = sessionReward(total ? score / total : 0, streak);
  const feelings: { id: SessionFeeling; label: string; icon: typeof Smile }[] = [
    { id: "facil", label: t("Fácil"), icon: Smile },
    { id: "regular", label: t("Regular"), icon: Meh },
    { id: "dificil", label: t("Difícil"), icon: Frown },
  ];
  return (
    <div className="session-result">
      <h3>{t("¡Sesión de repaso completada!")}</h3>
      <p className="text-muted-foreground">
        {t("Precisión:")} {Math.round((score / total) * 100)}% · {t("Racha:")} {streak}{" "}
        {streak === 1 ? t("día") : t("días")}
      </p>
      {rewarded ? (
        <span className="pill yellow">
          <Coins size={14} /> +{coins} {t("monedas recogidas")}
        </span>
      ) : (
        <Button onClick={() => onReward(coins)}>
          <Coins /> {t("Recoger {coins} monedas", { coins })}
        </Button>
      )}
      <div className="feeling-picker">
        <p>
          <strong>{t("¿Cómo sentiste la sesión?")}</strong>
        </p>
        <div className="feeling-options">
          {feelings.map((f) => (
            <Button
              key={f.id}
              variant={feeling === f.id ? "default" : "outline"}
              size="sm"
              onClick={() => onFeeling(f.id)}
            >
              <f.icon /> {f.label}
            </Button>
          ))}
        </div>
        {feeling && (
          <small className="text-muted-foreground">
            {t("Ajustaremos tu próximo repaso: en {days} {unit}.", { days: nextReviewDays(feeling), unit: nextReviewDays(feeling) === 1 ? t("día") : t("días") })}
          </small>
        )}
      </div>
    </div>
  );
}
