import { useState } from "react";
import { BookOpen, BookMarked, Landmark, Leaf, MessageCircle, FileText, Plus, Trash2, Loader2, ArrowRight, Library, WifiOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { libraryCatalog, libraryCategories, ownBook, type LibraryBook, type LibraryCategory } from "@/lib/library";
import { readStudyFile } from "@/lib/file-reader";
import { useI18n } from "@/lib/i18n";

const categoryIcons: Record<LibraryCategory | "propios", typeof BookOpen> = {
  literatura: BookMarked,
  historia: Landmark,
  ciencias: Leaf,
  comunicacion: MessageCircle,
  propios: FileText,
};

export function LibraryView({
  myBooks,
  setMyBooks,
  studiedIds,
  onStudy,
}: {
  myBooks: LibraryBook[];
  setMyBooks: (update: (books: LibraryBook[]) => LibraryBook[]) => void;
  /** Libros que ya tienen cuaderno (se muestra «Continuar estudiando»). */
  studiedIds: string[];
  onStudy: (book: LibraryBook) => void;
}) {
  const { t: tr } = useI18n();
  const [tab, setTab] = useState<LibraryCategory | "propios">("literatura");
  const books = tab === "propios" ? myBooks : libraryCatalog.filter((b) => b.category === tab);
  const tabs = [...libraryCategories, { id: "propios" as const, label: "Mis textos", tone: "yellow" }];
  return (
    <div className="library">
      <div className="page-heading">
        <div>
          <h1>{tr("Biblioteca")}</h1>
          <p className="subtitle">{tr("Obras y temas listos para estudiar, incluso sin internet.")}</p>
        </div>
        <span className="pill mint"><WifiOff size={12} />{tr("Disponible sin conexión")}</span>
      </div>
      <div className="tab-row" role="tablist" aria-label={tr("Categorías de la biblioteca")}>
        {tabs.map((t) => {
          const Icon = categoryIcons[t.id];
          return (
            <Button key={t.id} role="tab" aria-selected={tab === t.id} variant="ghost" className={`study-tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
              <Icon />{tr(t.label)}
            </Button>
          );
        })}
      </div>
      {tab === "propios" && <OwnTextForm add={(b) => setMyBooks((rows) => [b, ...rows])} />}
      <div className="library-grid">
        {tab === "propios" && !myBooks.length && <p className="subtitle">{tr("Aún no agregaste textos propios. Pega un texto o sube un archivo y quedará guardado en este dispositivo.")}</p>}
        {books.map((b) => (
          <BookCard
            key={b.id}
            book={b}
            studied={studiedIds.includes(b.id)}
            onStudy={() => onStudy(b)}
            {...(b.category === "propios" ? { onDelete: () => setMyBooks((rows) => rows.filter((x) => x.id !== b.id)) } : {})}
          />
        ))}
      </div>
    </div>
  );
}

function BookCard({ book: b, studied, onStudy, onDelete }: { book: LibraryBook; studied: boolean; onStudy: () => void; onDelete?: () => void }) {
  const { t } = useI18n();
  const Icon = categoryIcons[b.category];
  return (
    <article className={`book-card tone-${b.tone}`}>
      <div className="book-cover">
        <span className="subject-icon"><Icon size={18} /></span>
        <div className="min-w-0">
          <h3>{b.title}</h3>
          <p className="book-author">{b.author}</p>
        </div>
        {onDelete && (
          <Button variant="ghost" size="icon" className="ml-auto shrink-0" aria-label={`Quitar ${b.title}`} title={t("Quitar de la biblioteca")} onClick={onDelete}>
            <Trash2 />
          </Button>
        )}
      </div>
      <div className="book-body">
        <p>{b.synopsis}</p>
        {!!b.themes.length && (
          <div className="book-themes">
            {b.themes.map((t) => <span key={t} className="pill lilac">{t}</span>)}
          </div>
        )}
        <Button className="mt-auto" onClick={onStudy}>
          <BookOpen />{studied ? t("Continuar estudiando") : t("Estudiar este libro")}<ArrowRight />
        </Button>
      </div>
    </article>
  );
}

function OwnTextForm({ add }: { add: (b: LibraryBook) => void }) {
  const { t } = useI18n();
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const save = (textTitle: string, body: string) => {
    if (body.trim().length < 40) { toast.error(t("El texto es muy corto para estudiarlo. Agrega un poco más.")); return; }
    add(ownBook(crypto.randomUUID(), textTitle, body));
    toast.success(t("«{title}» se guardó en tu biblioteca", { title: textTitle.trim() || t("Mi texto") }));
  };
  return (
    <form className="library-own" onSubmit={(e) => { e.preventDefault(); save(title, text); setTitle(""); setText(""); }}>
      <h2><Library size={18} />{t("Agregar un texto o archivo propio")}</h2>
      <p className="subtitle">{t("Se guarda solo en este dispositivo y funciona sin internet.")}</p>
      <input className="field" aria-label={t("Título del texto")} placeholder={t("Título (por ejemplo, La célula)")} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
      <textarea className="field min-h-28" aria-label={t("Contenido del texto")} placeholder={t("Pega aquí el texto que quieres estudiar…")} value={text} onChange={(e) => setText(e.target.value)} />
      <div className="flex gap-2 flex-wrap">
        <Button type="submit" disabled={!text.trim()}><Plus />{t("Guardar texto")}</Button>
        <label className="upload-btn">
          <input type="file" hidden accept=".pdf,.docx,.xlsx,.pptx,.txt,.md,.csv" onChange={async (e) => {
            const f = e.target.files?.[0]; if (!f) return;
            setBusy(true);
            try {
              const r = await readStudyFile(f);
              if (r.text.trim()) save(title || r.name.replace(/\.[^.]+$/, ""), r.text);
              else toast.error(r.note ?? t("No encontré texto en ese archivo"));
            } finally { setBusy(false); e.target.value = ""; }
          }} />
          {busy ? <Loader2 size={16} className="animate-spin" /> : <FileText size={16} />}{t("Subir archivo")}
        </label>
      </div>
    </form>
  );
}
