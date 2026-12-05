// Flashcards generadas por IA a partir del cuaderno; si la IA no está disponible, las crea el motor interno.
import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Shimmer } from "@/components/ai-elements/shimmer";
import type { Notebook } from "@/lib/aulaplus";
import { FLASHCARD_LABELS } from "@/lib/study-ai";
import { miloFlashcards } from "@/lib/milo/engine";
import { AiStatus, useStudyAi } from "./ai-study";
import { useI18n } from "@/lib/i18n";

export function AiFlashcards({ notebook: n, update }: { notebook: Notebook; update: (n: Notebook) => void }) {
  const { t } = useI18n();
  const ai = useStudyAi(n, update, "flashcards", true);
  const [flipped, setFlipped] = useState(false);
  const [hintFor, setHintFor] = useState<number | null>(null);
  const ready = Boolean(ai.aiValue?.length);
  const cards = ready ? ai.aiValue! : miloFlashcards(n.name, ai.material);

  if (ai.loading && !ready) return <div className="ai-loading"><Shimmer>{t("{pet} está creando tus flashcards…", { pet: ai.pet })}</Shimmer></div>;
  if (!cards.length)
    return (
      <div className="tools-empty">
        <h3>{t("Aún no hay tarjetas")}</h3>
        <p className="text-muted-foreground">{t("Añade apuntes o fuentes al cuaderno y {pet} creará tus tarjetas.", { pet: ai.pet })}</p>
        <Button onClick={() => void ai.generate()}><Sparkles />{t("Crear flashcards")}</Button>
      </div>
    );

  const card = n.studio?.card ?? 0;
  const cur = card % cards.length;
  const known = (n.studio?.known ?? []).filter((i) => i < cards.length);
  const review = (n.studio?.review ?? []).filter((i) => i < cards.length);
  const c = cards[cur]!;
  const goCard = (i: number) => { setFlipped(false); setHintFor(null); update({ ...n, studio: { ...n.studio, card: (i + cards.length) % cards.length } }); };
  const mark = (kind: "known" | "review") => {
    const k = known.filter((x) => x !== cur), r = review.filter((x) => x !== cur);
    (kind === "known" ? k : r).push(cur);
    setFlipped(false);
    setHintFor(null);
    update({ ...n, studio: { ...n.studio, known: k, review: r, card: (cur + 1) % cards.length } });
    toast.success(kind === "known" ? t("¡Genial! Tarjeta dominada 💚") : t("La repasaremos pronto 📌"));
  };
  const reviewNext = () => {
    const next = review.find((i) => i > cur) ?? review[0];
    if (next !== undefined) goCard(next);
  };

  return (
    <div className="flash-studio">
      <AiStatus engine={ai.engine} ready={ready} fresh={ai.fresh} loading={ai.loading} onGenerate={() => void ai.generate()} label="Crear mazo" regenerateLabel="Nuevo mazo" by={ai.pet} />
      <div className="flash-meta">
        <span className="pill lilac">{t("Tarjeta {current} de {total}", { current: cur + 1, total: cards.length })}</span>
        <span className="pill mint"><Check size={14} />{t("Lo sé:")} {known.length}</span>
        <span className="pill peach">{t("Repasar:")} {review.length}</span>
      </div>
      <div className="flash-progress" aria-label={t("Progreso")}><span style={{ width: `${Math.round(((known.length + review.length) / cards.length) * 100)}%` }} /></div>
      <button type="button" className={`flip-card ${flipped ? "flipped" : ""}`} onClick={() => setFlipped((v) => !v)} aria-label={t("Voltear tarjeta")}>
        <span className="flip-inner">
          <span className="flip-face front">
            <span className="flash-type">{t(FLASHCARD_LABELS[c.type])}</span>
            <small>{t("PREGUNTA")}</small>
            <strong>{c.question}</strong>
            {hintFor === cur && c.hint && <span className="flash-hint"><Lightbulb size={14} />{c.hint}</span>}
            <em><RotateCcw size={14} /> {t("Toca para voltear")}</em>
          </span>
          <span className="flip-face back">
            <span className="flash-type">{t(FLASHCARD_LABELS[c.type])}</span>
            <small>{t("RESPUESTA")}</small>
            <strong className="flash-answer">{c.answer}</strong>
            <em><RotateCcw size={14} /> {t("Toca para volver")}</em>
          </span>
        </span>
      </button>
      {c.hint && !flipped && hintFor !== cur && (
        <Button variant="ghost" size="sm" className="justify-self-center" onClick={() => setHintFor(cur)}><Lightbulb />{t("Ver pista")}</Button>
      )}
      <div className="flash-nav">
        <Button variant="outline" size="icon" aria-label={t("Tarjeta anterior")} onClick={() => goCard(cur - 1)}><ChevronLeft /></Button>
        <Button variant="outline" className="flash-review" onClick={() => mark("review")}>{t("Necesita Repaso")}</Button>
        <Button className="flash-known" onClick={() => mark("known")}><Check />{t("Lo sé")}</Button>
        <Button variant="outline" size="icon" aria-label={t("Siguiente tarjeta")} onClick={() => goCard(cur + 1)}><ChevronRight /></Button>
      </div>
      {known.length + review.length > 0 && (
        <div className="flex justify-center gap-2 flex-wrap">
          {review.length > 0 && <Button variant="outline" size="sm" onClick={reviewNext}><RotateCcw />{t("Ir a una tarjeta por repasar")}</Button>}
          <Button variant="ghost" size="sm" onClick={() => update({ ...n, studio: { ...n.studio, known: [], review: [], card: 0 } })}><RotateCcw />{t("Reiniciar mazo")}</Button>
        </div>
      )}
    </div>
  );
}
