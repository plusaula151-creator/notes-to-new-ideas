import { useState } from "react";
import { BookOpen, BookMarked, Landmark, Leaf, MessageCircle, FileText, Plus, Trash2, Loader2, ArrowRight, Library, WifiOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { libraryCatalog, libraryCategories, ownBook, type LibraryBook, type LibraryCategory } from "@/lib/library";
import { readStudyFile } from "@/lib/file-reader";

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
  const [tab, setTab] = useState<LibraryCategory | "propios">("literatura");
  const books = tab === "propios" ? myBooks : libraryCatalog.filter((b) => b.category === tab);
  const tabs = [...libraryCategories, { id: "propios" as const, label: "Mis textos", tone: "yellow" }];
  return (
    <div className="library">
      <div className="page-heading">
        <div>
          <h1>Biblioteca</h1>
          <p className="subtitle">Obras y temas listos para estudiar, incluso sin internet.</p>
        </div>
        <span className="pill mint"><WifiOff size={12} />Disponible sin conexión</span>
      </div>
      <div className="tab-row" role="tablist" aria-label="Categorías de la biblioteca">
        {tabs.map((t) => {
          const Icon = categoryIcons[t.id];
          return (
            <Button key={t.id} role="tab" aria-selected={tab === t.id} variant="ghost" className={`study-tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
              <Icon />{t.label}
            </Button>
          );
        })}
      </div>
      {tab === "propios" && <OwnTextForm add={(b) => setMyBooks((rows) => [b, ...rows])} />}
      <div className="library-grid">
        {tab === "propios" && !myBooks.length && <p className="subtitle">Aún no agregaste textos propios. Pega un texto o sube un archivo y quedará guardado en este dispositivo.</p>}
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
          <Button variant="ghost" size="icon" className="ml-auto shrink-0" aria-label={`Quitar ${b.title}`} title="Quitar de la biblioteca" onClick={onDelete}>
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
          <BookOpen />{studied ? "Continuar estudiando" : "Estudiar este libro"}<ArrowRight />
        </Button>
      </div>
    </article>
  );
}

function OwnTextForm({ add }: { add: (b: LibraryBook) => void }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const save = (t: string, body: string) => {
    if (body.trim().length < 40) { toast.error("El texto es muy corto para estudiarlo. Agrega un poco más."); return; }
    add(ownBook(crypto.randomUUID(), t, body));
    toast.success(`«${t.trim() || "Mi texto"}» se guardó en tu biblioteca`);
  };
  return (
    <form className="library-own" onSubmit={(e) => { e.preventDefault(); save(title, text); setTitle(""); setText(""); }}>
      <h2><Library size={18} />Agregar un texto o archivo propio</h2>
      <p className="subtitle">Se guarda solo en este dispositivo y funciona sin internet.</p>
      <input className="field" aria-label="Título del texto" placeholder="Título (por ejemplo, La célula)" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
      <textarea className="field min-h-28" aria-label="Contenido del texto" placeholder="Pega aquí el texto que quieres estudiar…" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="flex gap-2 flex-wrap">
        <Button type="submit" disabled={!text.trim()}><Plus />Guardar texto</Button>
        <label className="upload-btn">
          <input type="file" hidden accept=".pdf,.docx,.xlsx,.pptx,.txt,.md,.csv" onChange={async (e) => {
            const f = e.target.files?.[0]; if (!f) return;
            setBusy(true);
            try {
              const r = await readStudyFile(f);
              if (r.text.trim()) save(title || r.name.replace(/\.[^.]+$/, ""), r.text);
              else toast.error(r.note ?? "No encontré texto en ese archivo");
            } finally { setBusy(false); e.target.value = ""; }
          }} />
          {busy ? <Loader2 size={16} className="animate-spin" /> : <FileText size={16} />}Subir archivo
        </label>
      </div>
    </form>
  );
}
