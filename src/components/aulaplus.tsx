import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  LayoutGrid,
  CalendarDays,
  PawPrint,
  HelpCircle,
  ChevronDown,
  Bell,
  Flame,
  Star,
  Plus,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Calculator,
  Leaf,
  MessageCircle,
  Landmark,
  GraduationCap,
  School,
  Users,
  Timer,
  Volume2,
  Shuffle,
  Megaphone,
  Check,
  Sparkles,
  X,
  Menu,
  Lightbulb,
  Trophy,
  Target,
  CheckCircle2,
  FileText,
  Layers,
  ListTodo,
  Send,
  RotateCcw,
  Play,
  Pause,
  Save,
  Cloud,
  Heart,
  ChevronLeft,
  ChevronRight,
  Network,
  ListChecks,
  WifiOff,
  Trash2,
  Library,
} from "lucide-react";
import { loadState, saveState, requestPersistentStorage, loadAllChats, mergeChats, deleteChat, stateKey, clearState, loadSyncMeta, saveSyncMeta, STATE_KEY, type StoredChat } from "@/lib/local-store";
import { chatsForNotebooks, parseExport, stateHash, syncDecision } from "@/lib/account-sync";
import { AiSummaryView, AiNotesAssist } from "./ai-study";
import { AiFlashcards } from "./ai-flashcards";
import { uploadBackup, downloadBackup, backupInfo, type BackupPayload } from "@/lib/cloud-sync";
import { CloudSyncPanel, useCloudSession } from "./cloud-sync-panel";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { NubiAvatar } from "./streak-pet";
import { ThemeSettings } from "./theme-settings";
import { ClassroomControls } from "./classroom-controls";
import { LoginScreen } from "./login-screen";
import { SourcesPanel } from "./sources-panel";
import { HelpCenter } from "./help-center";
import { LibraryView } from "./library-view";
import { notebookFromBook, type LibraryBook } from "@/lib/library";
import { StudyTools } from "./study-tools";
import { formatDate, I18nProvider, languages, monthNames, t as tr, translate, useI18n, weekdayNames } from "@/lib/i18n";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  createEmptyClassrooms,
  toneOptions,
  type UserProfile,
  createClassroom,
  updateClassWorkspace,
  evaluate,
  petLevel,
  makeGroups,
  type Workspace,
  type Notebook,
  type Role,
  type Evaluation,
  type Student,
  initialWallet,
  sessionReward,
  type Wallet,
  type SessionFeeling,
  nextReviewDays,
  streakPets,
  notebookPet,
  type StreakPetId,
} from "@/lib/aulaplus";
import { toast } from "sonner";
import { StudyChat } from "./study-chat";
import { StreakPetAvatar, Wardrobe } from "./streak-pet";

/** Mascota del cuaderno (o Nubi por defecto). */
function CompanionAvatar({ companion, size = 72, animated = false }: { companion?: string | undefined; size?: number; animated?: boolean }) {
  const pet = streakPets.some((p) => p.id === companion) ? (companion as StreakPetId) : "cloud";
  return <StreakPetAvatar custom={{ pet, skin: "normal", accessories: [] }} size={size} animated={animated} />;
}

/** Selector de mascota para un cuaderno (las bloqueadas se ganan con puntos). */
function CompanionPicker({ value, onChange, totalPoints }: { value: string | undefined; onChange: (pet: StreakPetId) => void; totalPoints: number }) {
  const { t } = useI18n();
  const current = streakPets.some((p) => p.id === value) ? value : "cloud";
  return (
    <div className="wardrobe-pets">
      {streakPets.map((p) => {
        const locked = p.cost > 0 && totalPoints < p.cost;
        const selected = current === p.id;
        return (
          <button
            type="button"
            key={p.id}
            className={`wardrobe-item ${selected ? "equipped" : ""}`}
            disabled={locked}
            aria-label={p.name}
            aria-pressed={selected}
            onClick={() => onChange(p.id)}
          >
            <StreakPetAvatar custom={{ pet: p.id, skin: "normal", accessories: [] }} size={52} animated={false} />
            <small>{p.name}</small>
            {selected ? (
              <span className="wardrobe-tag on"><Check size={11} /> {t("Elegida")}</span>
            ) : p.cost === 0 ? (
              <span className="wardrobe-tag">{t("Gratis")}</span>
            ) : locked ? (
              <span className="wardrobe-tag lock">{p.cost} pts</span>
            ) : (
              <span className="wardrobe-tag on">{t("¡Desbloqueada!")}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

const icons = [Calculator, Leaf, MessageCircle, Landmark];
const tones = toneOptions;
export function Logo() {
  return (
    <div className="logo">
      <span className="logo-mark">
        <BookOpen size={23} strokeWidth={2.7} />
      </span>
      <span>
        Aula<span className="logo-plus">Plus</span>
        <span className="logo-plus">.</span>
      </span>
    </div>
  );
}
function Progress({ points, name }: { points: number; name: string }) {
  const { t } = useI18n();
  return (
    <div className="pet-progress">
      <div className="progress-label">
        <span>
          {name} · {t("Nivel {level}", { level: petLevel(points) })}
        </span>
        <span>{points % 10}/10 pts</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${(points % 10) * 10}%` }} />
      </div>
    </div>
  );
}
function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  const { t } = useI18n();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {description || t("Tu próxima aventura de aprendizaje empieza aquí.")}
          </DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}

type SavedState = { user?: UserProfile; classes?: ReturnType<typeof createEmptyClassrooms>; activeId?: string; role?: Role; wallet?: Wallet; library?: LibraryBook[] };

export function AulaPlus() {
  const [classes, setClasses] = useState(createEmptyClassrooms);
  const [activeId, setActiveId] = useState("class-0");
  const activeClass = classes.find((c) => c.id === activeId) ?? classes[0];
  const workspace = activeClass?.workspace;
  const setWorkspace = (update: (w: Workspace) => Workspace) =>
    setClasses((rows) => updateClassWorkspace(rows, activeId, update));
  const [role, setRole] = useState<Role>("student");
  const [roleModal, setRoleModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [nav, setNav] = useState("notebooks");
  const [mobile, setMobile] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [create, setCreate] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [todayLabel, setTodayLabel] = useState("");
  useEffect(() => {
    setTodayLabel(formatDate(new Date(), user?.lang ?? "es", { weekday: "long", day: "numeric", month: "long" }));
  }, [user?.lang]);
  const [newName, setNewName] = useState("");
  const [tone, setTone] = useState("mint");
  const [companion, setCompanion] = useState<StreakPetId>("cloud");
  const [help, setHelp] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [profileMode, setProfileMode] = useState<"account" | "settings" | "edit">("account");
  const [draftName, setDraftName] = useState("");
  const userName = user?.name ?? "";
  const lang = user?.lang ?? "es";
  const tt = (text: string, values?: Record<string, string | number>) => translate(lang, text, values);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<Student | null>(null);
  const [notifications, setNotifications] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [restored, setRestored] = useState(false);
  const [wallet, setWallet] = useState<Wallet>(initialWallet);
  const [myBooks, setMyBooks] = useState<LibraryBook[]>([]);
  const { user: cloudUser, ready: authReady } = useCloudSession();
  const accountId = cloudUser?.id ?? null;
  // Clave local de la cuenta cuyos datos están cargados ahora mismo (null mientras cambia de cuenta).
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const firstLoad = useRef(true);
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, []);
  // Aplica un estado completo; lo que falta vuelve al valor inicial para no mezclar cuentas.
  const applySaved = (saved: SavedState | null) => {
    setClasses(saved?.classes?.length ? saved.classes : createEmptyClassrooms());
    setActiveId(saved?.activeId ?? "class-0");
    const r = saved?.role ?? "student";
    setRole(r); setNav(r === "student" ? "notebooks" : "class");
    setUser(saved?.user ?? null);
    setWallet(saved?.wallet ?? initialWallet);
    setMyBooks(saved?.library ?? []);
    setSelected(null);
  };
  const currentState = (): SavedState => ({ ...(user ? { user } : {}), classes, activeId, role, wallet, library: myBooks });
  const notebookIds = (cls: SavedState["classes"]) => (cls ?? []).flatMap((c) => c.workspace.notebooks.map((n) => n.id));
  useEffect(() => {
    if (!authReady) return;
    let cancelled = false;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    setLoadedKey(null);
    void requestPersistentStorage();
    void (async () => {
      const key = stateKey(accountId);
      let saved = await loadState<SavedState>(key);
      if (!saved && accountId) {
        // Primera vez de esta cuenta en este dispositivo: trae su copia de la nube
        // o, si no tiene, adopta los datos de invitado (que pasan a ser de esta cuenta).
        const backup = navigator.onLine ? await downloadBackup(accountId).catch(() => null) : null;
        if (backup?.payload?.state) {
          saved = backup.payload.state as SavedState;
          await mergeChats((backup.payload.chats ?? {}) as Record<string, StoredChat>);
          await saveSyncMeta(accountId, { syncedAt: backup.updatedAt, syncedHash: stateHash(saved) });
        } else {
          saved = await loadState<SavedState>(STATE_KEY);
          if (saved) await clearState(STATE_KEY);
        }
        if (saved) await saveState(saved, key);
      }
      if (cancelled) return;
      applySaved(saved);
      setLoadedKey(key);
      setRestored(true);
      if (firstLoad.current) {
        firstLoad.current = false;
        timeout = setTimeout(() => { setLoading(false); if (!saved?.user) setLoginOpen(true); }, 900);
      } else if (!saved?.user) setLoginOpen(true);
    })();
    return () => { cancelled = true; if (timeout) clearTimeout(timeout); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, accountId]);
  useEffect(() => {
    if (!restored || !loadedKey) return;
    void saveState(currentState(), loadedKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restored, loadedKey, user, classes, activeId, role, wallet, myBooks]);
  const getPayload = async (): Promise<BackupPayload> => ({
    version: 1,
    state: currentState(),
    chats: chatsForNotebooks(await loadAllChats(), notebookIds(classes)),
  });
  const applyPayload = async (p: BackupPayload, updatedAt?: string) => {
    const state = (p?.state ?? null) as SavedState | null;
    await mergeChats((p?.chats ?? {}) as Record<string, StoredChat>);
    applySaved(state);
    if (state && loadedKey) await saveState(state, loadedKey);
    if (accountId && updatedAt && state) await saveSyncMeta(accountId, { syncedAt: updatedAt, syncedHash: stateHash(state) });
  };
  /** «Guardar / Sincronizar ahora»: sube o baja la copia de la cuenta activa según qué lado cambió. */
  async function syncNow(): Promise<string | null> {
    if (!accountId) return null;
    const state = currentState();
    const hash = stateHash(state);
    const [meta, cloudAt] = await Promise.all([loadSyncMeta(accountId), backupInfo(accountId)]);
    let decision = syncDecision({ localHash: hash, meta, cloudAt });
    if (decision === "conflict") {
      decision = window.confirm("Hay cambios en la nube y en este dispositivo.\n\nAceptar: usar la copia de la nube.\nCancelar: subir la copia de este dispositivo.") ? "download" : "upload";
    }
    if (decision === "download") {
      const backup = await downloadBackup(accountId);
      if (backup) { await applyPayload(backup.payload, backup.updatedAt); toast.success("Descargamos los cambios de tu cuenta en la nube."); return backup.updatedAt; }
      decision = "upload";
    }
    if (decision === "upload") {
      const at = await uploadBackup(accountId, await getPayload());
      await saveSyncMeta(accountId, { syncedAt: at, syncedHash: hash });
      toast.success("Avances guardados en este dispositivo y en la nube.");
      return at;
    }
    toast.success("Todo está al día en la nube.");
    return cloudAt;
  }
  async function exportData() {
    const payload = { app: "aulaplus", exportedAt: new Date().toISOString(), ...(await getPayload()) };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `aulaplus-${(user?.name ?? "datos").replace(/[^\p{L}\p{N}]+/gu, "-").toLowerCase()}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast.success("Datos exportados en un archivo.");
  }
  async function importData(file: File) {
    const parsed = parseExport(await file.text());
    if (!parsed) { toast.error("Ese archivo no es una copia de AulaPlus."); return; }
    if (!window.confirm("Esto reemplazará los datos de esta cuenta en este dispositivo por los del archivo. ¿Continuar?")) return;
    await applyPayload(parsed);
    toast.success("Datos importados en este dispositivo.");
  }
  async function save() {
    setSaving(true);
    try {
      if (loadedKey) await saveState(currentState(), loadedKey);
      if (cloudUser && navigator.onLine) {
        await syncNow();
      } else if (cloudUser) {
        toast.success("Sin conexión: avances guardados en este dispositivo. Sincroniza cuando tengas internet.");
      } else {
        toast.success("Avances guardados en este dispositivo.", {
          description: "Conecta tu Gmail en «Mi cuenta» para respaldarlos en la nube.",
          action: { label: "Conectar", onClick: () => { setProfileMode("account"); setProfileOpen(true); } },
        });
      }
    } catch {
      toast.error("No se pudo sincronizar con la nube. Tus avances siguen guardados en este dispositivo.");
    } finally {
      setSaving(false);
    }
  }
  const changeNav = (key: string) => {
    setNav(key);
    setSelected(null);
    setMobile(false);
  };
  const chooseRole = (value: Role) => {
    setRole(value);
    setNav(value === "student" ? "notebooks" : "class");
    setSelected(null);
    setRoleModal(false);
  };
  if (!activeClass || !workspace) return null;
  const updateNotebook = (nb: Notebook) =>
    setWorkspace((w) => ({ ...w, notebooks: w.notebooks.map((n) => (n.id === nb.id ? nb : n)) }));
  const notebook = workspace.notebooks.find((n) => n.id === selected);
  const studentNav = [
    { key: "notebooks", label: tr(lang, "notebooks"), icon: LayoutGrid },
    { key: "library", label: tr(lang, "library"), icon: Library },
    { key: "calendar", label: tr(lang, "calendar"), icon: CalendarDays },
    { key: "pets", label: tr(lang, "pets"), icon: PawPrint },
  ];
  const teacherNav = [
    { key: "class", label: tr(lang, "class"), icon: School },
    { key: "groups", label: tr(lang, "groups"), icon: Users },
    { key: "tools", label: tr(lang, "tools"), icon: Timer },
    { key: "announcements", label: tr(lang, "announcements"), icon: Megaphone },
    { key: "library", label: tr(lang, "library"), icon: Library },
    { key: "calendar", label: tr(lang, "calendar"), icon: CalendarDays },
  ];
  const navItems = role === "student" ? studentNav : teacherNav;
  const pageTitle = notebook?.name || navItems.find((n) => n.key === nav)?.label || "AulaPlus";
  function deleteNotebook(id: string) {
    const index = workspace?.notebooks.findIndex((n) => n.id === id) ?? -1;
    const nb = index >= 0 ? workspace?.notebooks[index] : undefined;
    if (!nb) return;
    // Se borra al instante; el chat del cuaderno solo se elimina si no se pulsa «Deshacer».
    setWorkspace((w) => ({ ...w, notebooks: w.notebooks.filter((n) => n.id !== id) }));
    if (selected === id) setSelected(null);
    let undone = false;
    const finalize = () => { if (!undone) void deleteChat(id); };
    toast.success(`Cuaderno «${nb.name}» eliminado`, {
      id: `delete-${id}`,
      duration: 6000,
      action: {
        label: "Deshacer",
        onClick: () => {
          undone = true;
          setWorkspace((w) => {
            if (w.notebooks.some((n) => n.id === id)) return w;
            const notebooks = [...w.notebooks];
            notebooks.splice(Math.min(index, notebooks.length), 0, nb);
            return { ...w, notebooks };
          });
          toast.success(`Cuaderno «${nb.name}» recuperado`);
        },
      },
      onAutoClose: finalize,
      onDismiss: finalize,
    });
  }
  function studyBook(book: LibraryBook) {
    const existing = workspace!.notebooks.find((n) => n.libraryId === book.id);
    if (existing) {
      setSelected(existing.id);
      toast.success(`Continúas con «${existing.name}»`);
      return;
    }
    const nb = notebookFromBook(book, crypto.randomUUID(), wallet.custom.pet);
    setWorkspace((w) => ({ ...w, notebooks: [...w.notebooks, nb] }));
    setSelected(nb.id);
    toast.success(`¡Tu cuaderno de ${nb.name} está listo!`, { description: "Usa Resúmenes, Flashcards, Mapa mental, Apuntes, Autoevaluación y Estudio+." });
  }
  function addNotebook(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    const nb: Notebook = {
      id: crypto.randomUUID(),
      name: newName.trim(),
      subject: "Una nueva aventura por comenzar",
      tone,
      companion,
      points: 0,
      streak: 0,
      notes: "",
      tasks: [],
    };
    setWorkspace((w) => ({ ...w, notebooks: [...w.notebooks, nb] }));
    setCreate(false);
    setNewName("");
    toast.success(`¡Tu cuaderno de ${nb.name} está listo!`);
  }
  return (
    <I18nProvider lang={lang}>
      <>
      {loading && (
        <div className="loading-screen">
          <Button variant="ghost" onClick={() => setLoading(false)} aria-label="Abrir AulaPlus">
            <Logo />
          </Button>
          <p>{tt("Preparando tu próxima aventura…")}</p>
        </div>
      )}
      {loginOpen && !user && <LoginScreen onDone={(name, email) => { setUser({ name, email, lang: "es" }); setLoginOpen(false); setRoleModal(true); }} />}
      <div className="app-shell">
        <div
          className={`mobile-overlay ${mobile ? "open" : ""}`}
          onClick={() => setMobile(false)}
        />
        <aside className={`sidebar ${mobile ? "open" : ""}`}>
          <Logo />
          <div className="sidebar-label">{tt("Mi espacio de aprendizaje").toUpperCase()}</div>
          <nav>
            {navItems.map((item) => (
              <Button
                variant="ghost"
                className={`nav-item ${nav === item.key ? "active" : ""}`}
                key={item.key}
                onClick={() => changeNav(item.key)}
              >
                <item.icon />
                {item.label}
              </Button>
            ))}
          </nav>
          <div className="sidebar-label">{tt("Un poco más").toUpperCase()}</div>
          <Button variant="ghost" className="nav-item" onClick={() => setHelp(true)}>
            <HelpCircle />
            {tr(lang, "help")}
          </Button>
          <div className="side-mascot">
            <NubiAvatar size={96} animated />
            <h3 className="text-sm">{tt("¡Pequeños pasos, grandes logros!")}</h3>
            <p>{tt("Tu esfuerzo te hace crecer.")}</p>
          </div>
          <div className="profile">
            <span className="avatar">{userName.slice(0, 1)}</span>
            <div>
              <strong className="text-xs">
                {userName}
              </strong>
              <br />
              <small>
                {role === "student" ? tt("Estudiante") : tt("Profesor")}
              </small>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button title={tt("Mi cuenta")} aria-label={tt("Mi cuenta")} variant="ghost" size="icon" className="ml-auto">
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" side="top">
                {([["account", tt("Cuenta")], ["settings", tt("Configuración")], ["edit", tt("Editar Perfil")]] as const).map(([m, label]) => (
                  <DropdownMenuItem key={m} onSelect={() => { setProfileMode(m); setDraftName(userName); setProfileOpen(true); }}>{label}</DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </aside>
        <div className="main-shell">
          <header className="topbar">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="menu-toggle"
                onClick={() => setMobile(true)}
                aria-label={tt("Abrir menú")}
              >
                <Menu />
              </Button>
              <span className="topbar-title">{pageTitle}</span>
            </div>
            <div className="topbar-actions">
              {!online && <span className="offline-badge" title={tt("Todo sigue funcionando y se guarda en este dispositivo")}><WifiOff size={13} />{tt("Sin conexión")}</span>}
              <ThemeSettings />
              <Button variant="outline" className="role-pill" onClick={() => setRoleModal(true)}>
                {role === "student" ? <GraduationCap /> : <School />}
                {role === "student" ? tt("Modo estudiante") : tt("Modo profesor")}
                <ChevronDown />
              </Button>
              <Button
                title={cloudUser ? tt("Guardar y sincronizar avances") : tt("Guardar avances")}
                aria-label={cloudUser ? tt("Guardar y sincronizar avances") : tt("Guardar avances")}
                variant="ghost"
                size="icon"
                disabled={saving}
                onClick={() => void save()}
              >
                <Cloud />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="notification"
                aria-label={tt("Notificaciones")}
                onClick={() => setNotifications(true)}
              >
                <Bell size={19} />
              </Button>
              <span className="avatar">{userName.slice(0, 1)}</span>
            </div>
          </header>
          <main className="page">
            {role === "teacher" && <ClassroomControls
              classes={classes} active={activeClass} teacher
              select={(id) => { setActiveId(id); setSelected(null); setFeedback(null); }}
              create={(name) => {
                const c = createClassroom(crypto.randomUUID(), name);
                setClasses((rows) => [...rows, c]); setActiveId(c.id); setSelected(null); setNav("class");
                toast.success(`¡${c.name} está lista!`);
              }}
              rename={(name) => setClasses((rows) => rows.map((c) => c.id === activeId ? { ...c, name } : c))}
              updateStudents={(update) => setWorkspace((w) => ({ ...w, students: update(w.students) }))}
            />}
            {notebook ? (
              <NotebookView
                key={notebook.id}
                notebook={notebook}
                userName={userName}
                update={updateNotebook}
                back={() => setSelected(null)}
                wallet={wallet}
                onWalletChange={setWallet}
                totalPoints={workspace.notebooks.reduce((a, nb) => a + nb.points, 0)}
              />
            ) : nav === "library" ? (
              <LibraryView
                myBooks={myBooks}
                setMyBooks={setMyBooks}
                studiedIds={workspace.notebooks.flatMap((n) => (n.libraryId ? [n.libraryId] : []))}
                onStudy={studyBook}
              />
            ) : nav === "calendar" ? (
              <CalendarView
                key={activeId}
                activities={workspace.activities}
                notebooks={workspace.notebooks}
                update={(activities) => setWorkspace((w) => ({ ...w, activities }))}
              />
            ) : nav === "pets" ? (
              <PetsView
                notebooks={workspace.notebooks}
                wallet={wallet}
                onWalletChange={setWallet}
                open={(id) => {
                  setNav("notebooks");
                  setSelected(id);
                }}
              />
            ) : nav === "class" ? (
              <>
                <div className="page-heading">
                  <div>
                    <h1>
                      {tr(lang, "hello")}, {tt("profe")} {userName}! <span className="text-primary">☀</span>
                    </h1>
                    <p className="subtitle">{tt("Tu clase está lista para una nueva aventura.")}</p>
                  </div>
                  <span className="pill mint">
                    <School size={13} />
                    {activeClass.name}
                  </span>
                </div>
                <div className="welcome-band">
                  <div className="welcome-copy">
                    <span className="pill mint">{tt("Un equipo extraordinario").toUpperCase()}</span>
                    <h2 className="mt-2">{tt("Juntos aprendemos más.")}</h2>
                    <p>{tt("Cada participación cuenta. Celebra el esfuerzo y acompaña a tu clase en cada paso.")}</p>
                    <Button onClick={() => changeNav("groups")}>
                      <Users />
                      {tt("Crear grupos")}
                      <ArrowRight />
                    </Button>
                  </div>
                  <NubiAvatar size={130} animated />
                  <Star className="welcome-star" size={27} />
                </div>
                <div className="stats">
                  <Stat icon={Users} value={workspace.students.length} label={tt("Estudiantes")} />
                  <Stat
                    icon={Star}
                    value={workspace.students.reduce((s, n) => s + n.points, 0)}
                    label={tt("Puntos de la clase")}
                  />
                  <Stat icon={Trophy} value={activeClass.name} label={tt("Mi gran equipo")} />
                </div>
                <div className="section-heading">
                  <h2>{tt("Mi clase")}</h2>
                  <span className="pill mint">{workspace.students.length} {tt("presentes")}</span>
                </div>
                <div className="students-grid">
                  {workspace.students.map((s, index) => (
                    <article className="student-tile" key={s.id}>
                      <Button
                        variant="ghost"
                        className="student-select"
                        onClick={() => setFeedback(s)}
                      >
                        <CompanionAvatar companion={streakPets[index % streakPets.length]?.id} size={48} />
                        <h3 title={s.name}>{s.name}</h3>
                        <span className="pill mint">
                          <Star size={12} />
                          {s.points} {tt("puntos")}
                        </span>
                      </Button>
                    </article>
                  ))}
                </div>
              </>
            ) : nav === "groups" ? (
              <GroupsView key={activeId} students={workspace.students} />
            ) : nav === "tools" ? (
              <ToolsView key={activeId} students={workspace.students} />
            ) : nav === "announcements" ? (
              <Announcements
                items={workspace.announcements}
                update={(announcements) => setWorkspace((w) => ({ ...w, announcements }))}
              />
            ) : (
              <>
                <div className="page-heading">
                  <div>
                    <h1>
                      {tr(lang, "hello")}, {userName}! <span className="text-primary">☀</span>
                    </h1>
                    <p className="subtitle">{tt("Un buen día para aprender algo increíble.")}</p>
                  </div>
                  <span className="date-chip">
                    <CalendarDays size={15} />
                    {todayLabel}
                  </span>
                </div>
                <div className="welcome-band">
                  <div className="welcome-copy">
                    <span className="pill mint">
                      <Star size={11} />
                      {tt("Cada día cuenta").toUpperCase()}
                    </span>
                    <h2 className="mt-2">{tt("Tu próxima aventura empieza en un cuaderno.")}</h2>
                    <p>
                      {tt("Descubre, pregunta y aprende a tu ritmo.")}
                      <br />
                      {tt("Tus mascotas crecen contigo.")}
                    </p>
                    <Button
                      onClick={() => {
                        const first = workspace.notebooks[0];
                        if (first) setSelected(first.id);
                        else setCreate(true);
                      }}
                    >
                      {tt("¡Vamos a aprender!")}
                      <ArrowRight />
                    </Button>
                  </div>
                  <StreakPetAvatar custom={wallet.custom} size={150} />
                  <Star className="welcome-star" size={27} />
                </div>
                <div className="stats">
                  <Stat
                    icon={BookOpen}
                    value={workspace.notebooks.length}
                    label={tt("Cuadernos por explorar")}
                  />
                  <Stat
                    icon={Flame}
                    value={Math.max(0, ...workspace.notebooks.map((n) => n.streak))}
                    label={tt("Días de mejor racha")}
                  />
                  <Stat
                    icon={Star}
                    value={workspace.notebooks.reduce((a, n) => a + n.points, 0)}
                    label={tt("Puntos de aprendizaje")}
                  />
                </div>
                <div className="dashboard-grid">
                  <section>
                    <div className="section-heading">
                      <div>
                        <h2>{tt("Mis cuadernos")}</h2>
                        <p>{tt("Un mundo nuevo en cada asignatura.")}</p>
                      </div>
                      <Button size="sm" onClick={() => setCreate(true)}>
                        <Plus />
                        {tt("Crear cuaderno")}
                      </Button>
                    </div>
                    <div className="notebook-grid">
                      {workspace.notebooks.map((n, i) => (
                        <NotebookCard
                          key={n.id}
                          notebook={n}
                          index={i}
                          open={() => setSelected(n.id)}
                          onDelete={() => deleteNotebook(n.id)}
                        />
                      ))}
                    </div>
                  </section>
                  <aside className="dashboard-aside">
                    <section className="side-section">
                      <div className="section-heading">
                        <h3>{tt("Lo que viene")}</h3>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={tt("Abrir calendario")}
                          onClick={() => changeNav("calendar")}
                        >
                          <ArrowUpRight />
                        </Button>
                      </div>
                      {workspace.activities.slice(0, 3).map((a) => (
                        <ActivityRow key={a.id} activity={a} />
                      ))}
                      <Button
                        variant="link"
                        className="text-xs px-0 mt-3"
                        onClick={() => changeNav("calendar")}
                      >
                        {tt("Ver mi calendario")}
                        <ArrowRight />
                      </Button>
                    </section>
                    <section className="side-section">
                      <div className="section-heading">
                        <h3>{tt("Tu pequeño equipo")}</h3>
                        <span className="pill peach">
                          <Heart size={10} />
                          {workspace.notebooks.length}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{tt("¡Tus compañeros de aventura!")}</p>
                      <div className="mini-pets">
                        {workspace.notebooks.slice(0, 3).map((n) => (
                          <div className="mini-pet" key={n.id}>
                            <CompanionAvatar companion={n.companion} size={56} />
                            <p>{n.name}</p>
                            <span className="text-[9px] text-muted-foreground">
                              {tt("Nivel {level}", { level: petLevel(n.points) })}
                            </span>
                          </div>
                        ))}
                      </div>
                      <Button
                        variant="link"
                        className="text-xs px-0"
                        onClick={() => changeNav("pets")}
                      >
                        {tt("Conocer a mis mascotas")}
                        <ArrowRight />
                      </Button>
                    </section>
                    <div className="tip">
                      <h3>
                        <Lightbulb size={16} />
                        {tt("Un consejo de {name}", { name: notebookPet(wallet.custom.pet).name })}
                      </h3>
                      <p>{tt("Estudiar un poquito cada día es mejor que hacerlo todo de una vez. ¡Tú puedes!")}</p>
                    </div>
                  </aside>
                </div>
              </>
            )}
            <footer className="page-foot">
              <Heart size={11} />
              {tt("Hecho para aprender, crecer y disfrutar.")}
            </footer>
          </main>
        </div>
      </div>
      <Modal
        open={roleModal}
        onOpenChange={setRoleModal}
        title={tt("¡Bienvenido a AulaPlus!")}
        description={tt("Un lugar para aprender y crecer juntos.")}
      >
        <div className="role-content">
          <NubiAvatar size={110} animated />
          <h1>{tt("¿Eres Profesor o Estudiante?")}</h1>
          <p className="onboarding-desc">{tt("Elige tu espacio y comienza la aventura.")}</p>
          <div className="role-options">
            <Button variant="outline" className="role-option" onClick={() => chooseRole("student")}>
              <GraduationCap />
              {tt("Soy estudiante")}<small>{tt("Mi curiosidad no tiene límites")}</small>
            </Button>
            <Button variant="outline" className="role-option" onClick={() => chooseRole("teacher")}>
              <School />
              {tt("Soy profesor")}<small>{tt("Inspiramos grandes ideas")}</small>
            </Button>
          </div>
          <p className="role-banner">{tt("Puedes cambiar de espacio cuando quieras.")}</p>
        </div>
      </Modal>
      <Modal open={create} onOpenChange={setCreate} title={tt("Un nuevo cuaderno")}>
        <form className="modal-form" onSubmit={addNotebook}>
          <label>
            {tt("Nombre de tu cuaderno")}
            <input
              autoFocus
              className="field"
              placeholder={tt("Por ejemplo, Inglés")}
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              required
              maxLength={70}
            />
          </label>
          <label>{tt("Tu compañero de aventura")}</label>
          <CompanionPicker
            value={companion}
            onChange={setCompanion}
            totalPoints={workspace.notebooks.reduce((a, nb) => a + nb.points, 0)}
          />
          <label>{tt("Elige un color")}</label>
          <div className="color-options">
            {tones.map((t) => (
              <Button
                variant="ghost"
                aria-label={`${tt("Color")} ${t}`}
                title={t}
                key={t}
                className={`color-choice tone-${t} ${tone === t ? "selected" : ""}`}
                onClick={() => setTone(t)}
                type="button"
              >
                {tone === t && <Check size={14} />}
              </Button>
            ))}
          </div>
          <Button type="submit">
            <Plus />
            {tt("Crear mi cuaderno")}
          </Button>
        </form>
      </Modal>
      <Modal
        open={help}
        onOpenChange={setHelp}
        title={tt("Estamos para acompañarte")}
        description={tt("Preguntas frecuentes, guías y respuestas rápidas")}
      >
        <HelpCenter />
      </Modal>
      <Modal
        open={notifications}
        onOpenChange={setNotifications}
        title={tt("Tu buzón de novedades")}
        description={tt("Pequeñas noticias, grandes sonrisas.")}
      >
        {workspace.announcements.map((a) => (
          <div className="announcement" key={a.id}>
            <h3>{a.title}</h3>
            <p>{a.body}</p>
          </div>
        ))}
      </Modal>
      <Modal
        open={profileOpen}
        onOpenChange={setProfileOpen}
        title={profileMode === "account" ? tt("Mi cuenta") : profileMode === "settings" ? tt("Configuración") : tt("Editar Perfil")}
        description={tt("Tus avances se guardan automáticamente en este dispositivo, incluso sin internet.")}
      >
        <div className="modal-form">
          {profileMode === "account" && <>
            <p><strong>{userName}</strong><br /><span className="text-muted-foreground">{user?.email}</span></p>
            <p className="text-sm">{tt("Rol:")} {role === "student" ? tt("Estudiante") : tt("Profesor")}</p>
            <CloudSyncPanel email={user?.email} onSync={syncNow} applyPayload={applyPayload} onExport={() => void exportData()} onImport={(f) => void importData(f)} />
          </>}
          {profileMode === "edit" && <form className="modal-form" onSubmit={(e) => { e.preventDefault(); if (!draftName.trim() || !user) return; setUser({ ...user, name: draftName.trim() }); toast.success(tt("Nombre actualizado")); setProfileOpen(false); }}>
            <label>{tt("Tu nombre")}<input className="field" value={draftName} onChange={(e) => setDraftName(e.target.value)} maxLength={40} required /></label>
            <Button type="submit"><Check />{tt("Guardar")}</Button>
          </form>}
          {profileMode === "settings" && <label>{tt("Idioma")}
            <select className="field" value={lang} onChange={(e) => { if (user) setUser({ ...user, lang: e.target.value }); document.documentElement.lang = e.target.value; }}>
              {languages.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
            <small className="text-muted-foreground">{tt("La interfaz, los botones, las vistas y los modales se muestran en el idioma elegido. Todo funciona sin conexión.")}</small>
          </label>}
        </div>
      </Modal>
      <Modal
        open={Boolean(feedback)}
        onOpenChange={(v) => {
          if (!v) setFeedback(null);
        }}
        title={feedback ? tt("¡Un paso más, {name}!", { name: feedback.name.split(" ")[0] || "" }) : tt("Evaluación")}
        description={tt("Celebra habilidades y acompaña el aprendizaje.")}
      >
        <div className="modal-form">
          {[
            { name: tt("Trabajo en equipo"), pts: 2, icon: Users },
            { name: tt("Participó en clase"), pts: 1, icon: MessageCircle },
            { name: tt("Ayudó a un compañero"), pts: 2, icon: Heart },
            { name: tt("Tarea sin hacer"), pts: -1, icon: ListTodo },
          ].map((skill) => (
            <Button
              variant="outline"
              className="justify-between h-12"
              key={skill.name}
              onClick={() => {
                if (!feedback) return;
                setWorkspace((w) => ({
                  ...w,
                  students: w.students.map((s) =>
                    s.id === feedback.id ? { ...s, points: Math.max(0, s.points + skill.pts) } : s,
                  ),
                }));
                toast.success(
                  `${skill.name}: ${skill.pts > 0 ? "+" : ""}${skill.pts} ${Math.abs(skill.pts) === 1 ? tt("punto") : tt("puntos")}`,
                );
                setFeedback(null);
              }}
            >
              <span className="flex items-center gap-3">
                <skill.icon />
                {skill.name}
              </span>
              <span className={`pill ${skill.pts > 0 ? "mint" : "peach"}`}>
                {skill.pts > 0 ? "+" : ""}
                {skill.pts}
              </span>
            </Button>
          ))}
        </div>
      </Modal>
      </>
    </I18nProvider>
  );
}
function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof BookOpen;
  value: number | string;
  label: string;
}) {
  return (
    <div className="stat">
      <div className="stat-icon">
        <Icon size={22} />
      </div>
      <div>
        <strong>{value}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
}
function NotebookCard({
  notebook: n,
  index,
  open,
  onDelete,
}: {
  notebook: Notebook;
  index: number;
  open: () => void;
  onDelete: () => void;
}) {
  const { t } = useI18n();
  const Icon = icons[index % 4] || BookOpen;
  return (
    <article className={`notebook tone-${n.tone}`}>
      <div className="notebook-cover">
        <span className="subject-icon">
          <Icon size={18} />
        </span>
        <span className={`pill ${n.tone}`}>
          <Star size={10} />
          {t("Nivel {level}", { level: petLevel(n.points) })}
        </span>
        <CompanionAvatar companion={n.companion} size={72} />
        <Button
          variant="ghost"
          size="icon"
          className="notebook-delete"
          aria-label={`${t("Eliminar cuaderno")} ${n.name}`}
          title={t("Eliminar cuaderno")}
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          <Trash2 size={16} />
        </Button>
      </div>
      <div className="notebook-body">
        <h3>{n.name}</h3>
        <p>{n.subject}</p>
        <Progress points={n.points} name={n.name} />
        <div className="notebook-footer">
          <span>
            <Flame size={13} />
            {n.streak} {t("días de racha")}
          </span>
          <div className="notebook-actions">
            <Button variant="ghost" className="open-notebook" onClick={open}>
              {t("Abrir cuaderno")}
              <ArrowUpRight size={14} />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
function ActivityRow({ activity: a }: { activity: Workspace["activities"][number] }) {
  const { t, lang } = useI18n();
  const day = Number(a.date.split("-")[2]);
  const month = Number(a.date.split("-")[1]);
  const months = monthNames(lang, "short");
  return (
    <div className="activity">
      <div className="activity-date">
        <strong>{day}</strong>
        <small>{months[month - 1]}</small>
      </div>
      <div>
        <h4>{a.title}</h4>
        <span
          className={`pill ${a.type === "Examen" ? "peach" : a.type === "Proyecto" ? "sky" : "mint"}`}
        >
          {t(a.type)}
        </span>
        <p>{a.subject}</p>
      </div>
    </div>
  );
}
function NotebookView({
  notebook: n,
  update,
  back,
  userName = "",
  wallet,
  onWalletChange,
  totalPoints = 0,
}: {
  notebook: Notebook;
  update: (n: Notebook) => void;
  back: () => void;
  userName?: string;
  wallet: Wallet;
  onWalletChange: (w: Wallet) => void;
  totalPoints?: number;
}) {
  const { t } = useI18n();
  const [petOpen, setPetOpen] = useState(false);
  const [tab, setTab] = useState(n.libraryId ? "summary" : "chat");
  const [note, setNote] = useState(n.notes);
  const [task, setTask] = useState("");
  return (
    <>
      <Button variant="ghost" className="px-0 text-muted-foreground mb-4" onClick={back}>
        <ArrowLeft />
        {t("Mis cuadernos")}
      </Button>
      <div className="page-heading">
        <div>
          <h1>{n.name}</h1>
          <p className="subtitle">{t("Una pregunta, un descubrimiento, un paso más.")}</p>
        </div>
        <span className="pill peach">
          <Flame size={14} />
          {n.streak} {t("días de racha")}
        </span>
      </div>
      <div className="tab-row">
        {[
          { id: "chat", label: t("Chat de orientación"), icon: MessageCircle },
          { id: "sources", label: t("Fuentes"), icon: FileText },
          { id: "summary", label: t("Resúmenes"), icon: FileText },
          { id: "flashcards", label: "Flashcards", icon: Layers },
          { id: "mindmap", label: t("Mapa mental"), icon: Network },
          { id: "notes", label: t("Apuntes"), icon: BookOpen },
          { id: "selftest", label: t("Autoevaluación"), icon: ListChecks },
          { id: "tasks", label: t("Tareas"), icon: ListTodo },
          { id: "studyplus", label: "Estudio+", icon: Sparkles },
        ].map((t) => (
          <Button
            variant="ghost"
            className={`study-tab ${tab === t.id ? "active" : ""}`}
            key={t.id}
            onClick={() => setTab(t.id)}
          >
            <t.icon />
            {t.label}
          </Button>
        ))}
      </div>
      <div className="study-layout">
        <section>
          {tab === "chat" ? (
            <StudyChat key={n.id} notebook={n} userName={userName} addNotes={(txt) => update({ ...n, notes: n.notes ? `${n.notes}\n\n${txt}` : txt })} />
          ) : tab === "studyplus" ? (
            <StudyTools notebook={n} update={update} wallet={wallet} onWalletChange={onWalletChange} />
          ) : tab === "mindmap" ? (
            <StudyTools key="map" notebook={n} update={update} wallet={wallet} onWalletChange={onWalletChange} only="map" />
          ) : tab === "selftest" ? (
            <StudyTools key="quiz" notebook={n} update={update} wallet={wallet} onWalletChange={onWalletChange} only="quiz" />
          ) : tab === "sources" ? (
            <SourcesPanel notebook={n} update={update} />
          ) : tab === "flashcards" ? (
            <AiFlashcards key={n.id} notebook={n} update={update} />
          ) : tab === "summary" ? (
            <div className="study-text">
              <h2>{t("Las ideas más importantes")}</h2>
              <div className="mt-5">
                <AiSummaryView notebook={n} update={update} />
              </div>
              <div className="tip mt-8">
                <h3>
                  <Lightbulb size={16} />
                  {t("Un paso más")}
                </h3>
                <p>{t("¿Puedes explicar estas ideas con tus propias palabras?")}</p>
              </div>
            </div>
          ) : tab === "notes" ? (
            <>
              <div className="section-heading">
                <h2>{t("Mis apuntes")}</h2>
                <Button
                  onClick={() => {
                    update({ ...n, notes: note });
                    toast.success(t("Apuntes actualizados"));
                  }}
                >
                  <Save />
                  {t("Guardar")}
                </Button>
              </div>
              <textarea
                className="field notes-editor study-text"
                aria-label={t("Mis apuntes")}
                placeholder={t("Escribe aquí lo que aprendiste hoy…")}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <AiNotesAssist
                notebook={n}
                update={update}
                onInsert={(txt) => {
                  const next = note.trim() ? `${note}\n\n${txt}` : txt;
                  setNote(next);
                  update({ ...n, notes: next });
                }}
              />
            </>
          ) : (
            <>
              <h2>{t("Mis tareas")}</h2>
              <form
                className="inline-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (task.trim()) {
                    update({
                      ...n,
                      tasks: [
                        ...n.tasks,
                        { id: crypto.randomUUID(), title: task.trim(), done: false },
                      ],
                    });
                    setTask("");
                  }
                }}
              >
                <input
                  aria-label={t("Nueva tarea")}
                  className="field"
                  placeholder={t("Una nueva misión…")}
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  required
                />
                <Button type="submit" size="icon" aria-label={t("Agregar tarea")}>
                  <Plus />
                </Button>
              </form>
              {n.tasks.length ? (
                n.tasks.map((t) => (
                  <div className={`task-row ${t.done ? "done" : ""}`} key={t.id}>
                    <input
                      type="checkbox"
                      aria-label={`Completar ${t.title}`}
                      checked={t.done}
                      onChange={() =>
                        update({
                          ...n,
                          tasks: n.tasks.map((v) => (v.id === t.id ? { ...v, done: !v.done } : v)),
                        })
                      }
                    />
                    <span>{t.title}</span>
                    <Button
                      className="ml-auto"
                      variant="ghost"
                      size="icon"
                      aria-label={`Eliminar ${t.title}`}
                      onClick={() => update({ ...n, tasks: n.tasks.filter((v) => v.id !== t.id) })}
                    >
                      <X />
                    </Button>
                  </div>
                ))
              ) : (
                <div className="empty">{t("¡Todo al día! Agrega tu próxima misión.")}</div>
              )}
            </>
          )}
        </section>
        <aside>
          <div className={`study-pet tone-${n.tone}`}>
            <CompanionAvatar companion={n.companion} size={110} animated />
            <div>
              <span className={`pill ${n.tone}`}>
                {petLevel(n.points) >= 4
                  ? t("Explorador estrella")
                  : petLevel(n.points) >= 2
                    ? t("Pequeño explorador")
                    : t("Nuevo compañero")}
              </span>
              <h2 className="mt-3">{n.name}</h2>
              <p className="text-xs mt-2">{notebookPet(n.companion).name} · {t("tu compañero de {name}", { name: n.name })}</p>
              <Button size="sm" variant="outline" className="mt-2" onClick={() => setPetOpen(true)}>
                <PawPrint />
                {t("Cambiar mascota")}
              </Button>
              <Progress points={n.points} name={n.name} />
              <span className={`pill ${n.tone}`}>
                <Star size={12} />
                {n.points} {t("puntos")}
              </span>
            </div>
          </div>
          <div className="grade-actions">
            <p className="text-xs text-muted-foreground text-center">
              {t("¿Cómo te fue en esta sesión?")}
            </p>
            {(["Perfecto", "Bien", "Necesita Repaso"] as Evaluation[]).map((g, i) => (
              <Button
                key={g}
                variant={i === 0 ? "default" : "outline"}
                onClick={() => {
                  update({ ...n, points: evaluate(n.points, g) });
                  toast.success(`${g}: +${i === 0 ? 2 : i === 1 ? 1 : 0} puntos para ${n.name}`);
                }}
              >
                {i === 0 ? <Star /> : i === 1 ? <CheckCircle2 /> : <RotateCcw />}
                {t(g)}
                <span className="ml-auto text-xs">+{i === 0 ? 2 : i === 1 ? 1 : 0}</span>
              </Button>
            ))}
          </div>
        </aside>
      </div>
      <Modal open={petOpen} onOpenChange={setPetOpen} title={t("Mascota del cuaderno")} description={t("Elige quién te acompaña en {name}.", { name: n.name })}>
        <CompanionPicker
          value={n.companion}
          totalPoints={totalPoints}
          onChange={(pet) => {
            update({ ...n, companion: pet });
            setPetOpen(false);
            toast.success(`${notebookPet(pet).name} ahora te acompaña en ${n.name}`);
          }}
        />
      </Modal>
    </>
  );
}
function PetsView({ notebooks, wallet, onWalletChange, open }: { notebooks: Notebook[]; wallet: Wallet; onWalletChange: (w: Wallet) => void; open: (id: string) => void }) {
  const { t } = useI18n();
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>{t("Mis compañeros de aventura")}</h1>
          <p className="subtitle">{t("Cada uno crece con lo que aprendes en su cuaderno.")}</p>
        </div>
        <PawPrint className="text-primary" size={30} />
      </div>
      <section className="wardrobe-card">
        <div className="section-heading">
          <h2>{t("Armario de mascota")}</h2>
          <p className="subtitle">{t("Gana monedas repasando y desbloquea mascotas, accesorios y pieles.")}</p>
        </div>
        <Wardrobe wallet={wallet} onChange={onWalletChange} totalPoints={notebooks.reduce((a, n) => a + n.points, 0)} />
      </section>
      <div className="notebook-grid">
        {notebooks.map((n) => (
          <article className={`student-tile tone-${n.tone}`} key={n.id}>
            <CompanionAvatar companion={n.companion} size={90} />
            <h2>{n.name}</h2>
            <p className="text-muted-foreground text-xs mt-2">{t("Nivel {level}", { level: petLevel(n.points) })}</p>
            <Progress points={n.points} name={n.name} />
            <Button variant="outline" onClick={() => open(n.id)}>
              {t("Seguir aprendiendo")}
              <ArrowRight />
            </Button>
          </article>
        ))}
      </div>
    </>
  );
}
function CalendarView({
  activities,
  notebooks,
  update,
}: {
  activities: Workspace["activities"];
  notebooks: Notebook[];
  update: (a: Workspace["activities"]) => void;
}) {
  const { t, lang } = useI18n();
  const [month, setMonth] = useState(() => new Date().getMonth());
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [date, setDate] = useState(() => {
    const t = new Date();
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
  });
  const [modal, setModal] = useState(false);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Examen");
  const [subject, setSubject] = useState(notebooks[0]?.name || "General");
  const [evTone, setEvTone] = useState<string>("mint");
  const months = monthNames(lang);
  const weekdays = weekdayNames(lang);
  const days = new Date(year, month + 1, 0).getDate();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  function move(delta: number) {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  }
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>{t("Mi calendario")}</h1>
          <p className="subtitle">{t("Un pequeño plan para grandes logros.")}</p>
        </div>
        <Button onClick={() => setModal(true)}>
          <Plus />
          {t("Nueva actividad")}
        </Button>
      </div>
      <div className="calendar-layout">
        <div className="calendar">
          <div className="section-heading">
            <h2>
              {months[month]} {year}
            </h2>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("Mes anterior")}
                onClick={() => move(-1)}
              >
                <ChevronLeft />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("Mes siguiente")}
                onClick={() => move(1)}
              >
                <ChevronRight />
              </Button>
            </div>
          </div>
          <div className="calendar-grid">
            {weekdays.map((d) => (
              <div key={d} className="weekday">
                {d}
              </div>
            ))}
            {Array.from({ length: offset }, (_, i) => (
              <div className="day" key={`empty${i}`} />
            ))}
            {Array.from({ length: days }, (_, i) => {
              const day = i + 1;
              const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              return (
                <div className={`day ${iso === date ? "selected" : ""}`} key={day}>
                  <Button
                    variant="ghost"
                    className="calendar-day-btn"
                    aria-label={`${t("Día")} ${day}`}
                    onClick={() => setDate(iso)}
                  >
                    {day}
                  </Button>
                  {activities
                    .filter((a) => a.date === iso)
                    .map((a) => (
                      <span className={`day-event tone-${a.tone ?? "mint"}`} key={a.id} title={a.title}>
                        {a.title}
                      </span>
                    ))}
                </div>
              );
            })}
          </div>
        </div>
        <section>
          <div className="section-heading">
            <h3>{t("Mis actividades")}</h3>
            <span className="pill mint">{activities.length}</span>
          </div>
          {activities
            .slice()
            .sort((a, b) => a.date.localeCompare(b.date))
            .map((a) => (
              <div className="flex items-center gap-2" key={a.id}>
                <div className="flex-1">
                  <ActivityRow activity={a} />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`${t("Eliminar actividad")} ${a.title}`}
                  onClick={() => update(activities.filter((v) => v.id !== a.id))}
                >
                  <X />
                </Button>
              </div>
            ))}
        </section>
      </div>
      <Modal
        open={modal}
        onOpenChange={setModal}
        title={t("Una nueva actividad")}
        description={t("Reserva un momento para tu aprendizaje.")}
      >
        <form
          className="modal-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim()) return;
            update([
              ...activities,
              { id: crypto.randomUUID(), title: title.trim(), date, type, subject, tone: evTone },
            ]);
            setTitle("");
            setModal(false);
            toast.success(t("Actividad agregada al calendario"));
          }}
        >
          <label>
            {t("Nombre")}
            <input
              className="field"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder={t("¿Qué tienes planeado?")}
            />
          </label>
          <label>
            {t("Fecha")}
            <input
              className="field"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label>
            {t("Tipo")}
            <select className="field" value={type} onChange={(e) => setType(e.target.value)}>
              {["Examen", "Tarea", "Proyecto", "Estudio"].map((option) => (
                <option key={option} value={option}>{t(option)}</option>
              ))}
            </select>
          </label>
          <label>
            {t("Asignatura")}
            <select className="field" value={subject} onChange={(e) => setSubject(e.target.value)}>
              <option value="General">{t("General")}</option>
              {notebooks.map((n) => (
                <option key={n.id}>{n.name}</option>
              ))}
            </select>
          </label>
          <label>{t("Color")}</label>
          <div className="color-options">
            {toneOptions.map((c) => (
              <Button type="button" variant="ghost" key={c} aria-label={`${t("Color")} ${c}`} className={`color-choice tone-${c} ${evTone === c ? "selected" : ""}`} onClick={() => setEvTone(c)}>
                {evTone === c && <Check size={14} />}
              </Button>
            ))}
          </div>
          <Button type="submit">
            <CalendarDays />
            {t("Agregar actividad")}
          </Button>
        </form>
      </Modal>
    </>
  );
}
function GroupsView({ students }: { students: Student[] }) {
  const { t } = useI18n();
  const [size, setSize] = useState(3);
  const [groups, setGroups] = useState<Student[][]>([]);
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>{t("¡Juntos somos un gran equipo!")}</h1>
          <p className="subtitle">{t("Mezcla ideas y descubre nuevas formas de aprender.")}</p>
        </div>
        <Users className="text-primary" size={30} />
      </div>
      <div className="section-heading">
        <h3>{t("Estudiantes por grupo")}</h3>
        <span className="pill mint">{students.length} {t("Estudiantes").toLowerCase()}</span>
      </div>
      <div className="flex gap-3 flex-wrap">
        {[2, 3, 4, 5, 6].map((n) => (
          <Button variant={size === n ? "default" : "outline"} key={n} onClick={() => setSize(n)}>
            {n === 6 ? "6+" : n}
          </Button>
        ))}
        {size >= 6 && (
          <input
            type="number"
            className="field max-w-24"
            min={6}
            max={students.length}
            aria-label={`${t("Estudiantes por grupo")} 6+`}
            value={size}
            onChange={(e) =>
              setSize(Math.max(6, Math.min(students.length, Number(e.target.value))))
            }
          />
        )}
        <Button
          className="ml-auto"
          onClick={() => {
            const shuffled = [...students];
            for (let i = shuffled.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              const a = shuffled[i];
              const b = shuffled[j];
              if (a && b) {
                shuffled[i] = b;
                shuffled[j] = a;
              }
            }
            setGroups(makeGroups(shuffled, size));
            toast.success(t("¡Los equipos están listos!"));
          }}
        >
          <Shuffle />
          {groups.length ? t("Mezclar de nuevo") : t("Crear grupos")}
        </Button>
      </div>
      {groups.length ? (
        <div className="group-grid">
          {groups.map((g, i) => (
            <div className="group-card" key={i}>
              <h3>
                {t("Equipo")} {i + 1}
                <span className="pill mint ml-3">{g.length}</span>
              </h3>
              {g.map((s) => (
                <p key={s.id}>{s.name}</p>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="empty mt-10">
          <NubiAvatar size={140} />
          <h3>{t("Hay grandes ideas esperando un equipo.")}</h3>
        </div>
      )}
    </>
  );
}
function ToolsView({ students }: { students: Student[] }) {
  const { t } = useI18n();
  const [seconds, setSeconds] = useState(1500);
  const [running, setRunning] = useState(false);
  const [duration, setDuration] = useState(25);
  const [random, setRandom] = useState<Student | null>(null);
  const [noise, setNoise] = useState(0);
  const [listening, setListening] = useState(false);
  const [noiseMode, setNoiseMode] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);
  const contextRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number>(0);
  useEffect(() => {
    if (!running) return;
    const interval = setInterval(
      () =>
        setSeconds((s) => {
          if (s <= 1) {
            setRunning(false);
            toast.success(t("¡Tiempo cumplido! Una pausa bien merecida."));
            return 0;
          }
          return s - 1;
        }),
      1000,
    );
    return () => clearInterval(interval);
  }, [running]);
  useEffect(
    () => () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      void contextRef.current?.close();
      cancelAnimationFrame(rafRef.current);
    },
    [],
  );
  async function listen() {
    if (listening) {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      void contextRef.current?.close();
      cancelAnimationFrame(rafRef.current);
      setListening(false);
      setNoise(0);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const context = new AudioContext();
      contextRef.current = context;
      const analyser = context.createAnalyser();
      context.createMediaStreamSource(stream).connect(analyser);
      analyser.fftSize = 256;
      const data = new Uint8Array(analyser.frequencyBinCount);
      setListening(true);
      setNoiseMode(false);
      const tick = () => {
        analyser.getByteFrequencyData(data);
        setNoise(Math.min(100, Math.round(data.reduce((a, b) => a + b, 0) / data.length / 1.3)));
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      toast.error(t("No se pudo acceder al micrófono. Puedes probar el medidor manual."));
      setNoiseMode(true);
    }
  }
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>{t("Un aula llena de posibilidades")}</h1>
          <p className="subtitle">{t("Más concentración, participación y buenos momentos.")}</p>
        </div>
      </div>
      <div className="tools-grid">
        <section className="tool-panel">
          <h2>
            <Timer className="text-primary" />
            {t("Tiempo de concentración")}
          </h2>
          <div className="tool-controls mt-5">
            {[5, 15, 25].map((m) => (
              <Button
                key={m}
                size="sm"
                variant={duration === m ? "default" : "outline"}
                onClick={() => {
                  setDuration(m);
                  setSeconds(m * 60);
                  setRunning(false);
                }}
              >
                {m} min
              </Button>
            ))}
            <input
              type="number"
              className="field max-w-20"
              aria-label={t("Minutos del temporizador")}
              min={1}
              max={180}
              value={duration}
              onChange={(e) => {
                const m = Math.max(1, Math.min(180, Number(e.target.value)));
                setDuration(m);
                setSeconds(m * 60);
                setRunning(false);
              }}
            />
          </div>
          <div className="timer-display">
            {String(Math.floor(seconds / 60)).padStart(2, "0")}:
            {String(seconds % 60).padStart(2, "0")}
          </div>
          <div className="tool-controls">
            <Button onClick={() => setRunning(!running)} disabled={seconds === 0}>
              {running ? <Pause /> : <Play />}
              {running ? t("Pausar") : t("Comenzar")}
            </Button>
            <Button
              variant="outline"
              aria-label={t("Reiniciar temporizador")}
              onClick={() => {
                setRunning(false);
                setSeconds(duration * 60);
              }}
            >
              <RotateCcw />
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setRunning(false);
                setDuration(5);
                setSeconds(300);
              }}
            >
              {t("Descanso")}
            </Button>
          </div>
        </section>
        <section className="tool-panel">
          <h2>
            <Volume2 className="text-primary" />
            {t("El volumen de nuestra clase")}
          </h2>
          <div className="noise-bars">
            {Array.from({ length: 15 }, (_, i) => (
              <div
                className="noise-bar"
                key={i}
                style={{
                  height: `${12 + (noise / 100) * 72 * (1 - Math.abs(i - 7) / 10)}px`,
                  opacity: i < noise / 7 ? 1 : 0.2,
                }}
              />
            ))}
          </div>
          <div className="text-center mb-5">
            <span className={`pill ${noise > 65 ? "peach" : "mint"}`}>
              {noise > 65
                ? t("¡Bajemos un poquito la voz!")
                : noise > 30
                  ? t("Estamos conversando")
                  : t("Un ambiente tranquilo")}
            </span>
          </div>
          <div className="tool-controls">
            <Button onClick={() => void listen()}>
              <Volume2 />
              {listening ? t("Detener micrófono") : t("Activar micrófono")}
            </Button>
            <Button variant="outline" onClick={() => setNoiseMode((v) => !v)}>
              {t("Prueba manual")}
            </Button>
          </div>
          {noiseMode && (
            <input
              type="range"
              aria-label={t("Nivel de ruido manual")}
              min={0}
              max={100}
              value={noise}
              onChange={(e) => setNoise(Number(e.target.value))}
              className="w-full mt-6"
            />
          )}
        </section>
        <section className="tool-panel">
          <h2>
            <Shuffle className="text-primary" />
            {t("¿Quién participa ahora?")}
          </h2>
          <div className="random-student">
            <NubiAvatar size={90} />
            <h2>{random?.name || t("¡Todos tienen una oportunidad!")}</h2>
          </div>
          <div className="tool-controls">
            <Button
              onClick={() => {
                const next = students[Math.floor(Math.random() * students.length)];
                if (next) setRandom(next);
              }}
            >
              <Shuffle />
              {t("Elegir estudiante")}
            </Button>
          </div>
        </section>
        <section className="tool-panel">
          <h2>
            <Target className="text-primary" />
            {t("Nuestra pequeña meta")}
          </h2>
          <div className="flex justify-center mt-5"><NubiAvatar size={130} /></div>
          <p className="text-center text-muted-foreground leading-7">
            {t("Hoy escuchamos con atención,")}
            <br />
            {t("preguntamos con curiosidad")}
            <br />{t("y aprendemos en equipo.")}
          </p>
        </section>
      </div>
    </>
  );
}
function Announcements({
  items,
  update,
}: {
  items: Workspace["announcements"];
  update: (n: Workspace["announcements"]) => void;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  return (
    <>
      <div className="page-heading">
        <div>
          <h1>{t("Noticias de nuestra clase")}</h1>
          <p className="subtitle">{t("Todo lo importante, en un solo lugar.")}</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus />
          {t("Nuevo anuncio")}
        </Button>
      </div>
      {items.map((a) => (
        <article className="announcement" key={a.id}>
          <div className="flex items-center justify-between">
            <h2>{a.title}</h2>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`${t("Eliminar anuncio")} ${a.title}`}
              onClick={() => update(items.filter((v) => v.id !== a.id))}
            >
              <X />
            </Button>
          </div>
          <p>{a.body}</p>
          <span className="pill mint mt-4">
            <Megaphone size={12} />
            {t("Para toda la clase")}
          </span>
        </article>
      ))}
      {!items.length && <div className="empty">{t("Tu tablón está listo para una buena noticia.")}</div>}
      <Modal open={open} onOpenChange={setOpen} title={t("Una noticia para compartir")}>
        <form
          className="modal-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!title.trim() || !body.trim()) return;
            update([{ id: crypto.randomUUID(), title: title.trim(), body: body.trim() }, ...items]);
            setTitle("");
            setBody("");
            setOpen(false);
            toast.success(t("¡Anuncio publicado en el tablón!"));
          }}
        >
          <label>
            {t("Título")}
            <input
              className="field"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>
          <label>
            {t("Mensaje")}
            <textarea
              className="field min-h-32"
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </label>
          <Button type="submit">
            <Send />
            {t("Publicar anuncio")}
          </Button>
        </form>
      </Modal>
    </>
  );
}
