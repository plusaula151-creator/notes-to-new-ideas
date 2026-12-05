import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { CloudUpload, CloudDownload, LogOut, WifiOff, ShieldCheck, FileDown, FileUp } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { backupInfo, downloadBackup, type BackupPayload } from "@/lib/cloud-sync";
import { formatDate, useI18n } from "@/lib/i18n";

const GOOGLE_G = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
);

/** Hook compartido: sesión de Google para la copia en la nube. Lee la sesión guardada
 * (sin red), así la cuenta correcta se abre también sin internet. */
export function useCloudSession() {
  const [state, setState] = useState<{ user: User | null; ready: boolean }>({ user: null, ready: false });
  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) =>
      setState((prev) => (prev.ready && prev.user?.id === session?.user?.id ? prev : { user: session?.user ?? null, ready: true })));
    void supabase.auth.getSession()
      .then(({ data }) => setState((prev) => (prev.ready ? prev : { user: data.session?.user ?? null, ready: true })))
      .catch(() => setState((prev) => (prev.ready ? prev : { user: null, ready: true })));
    return () => sub.subscription.unsubscribe();
  }, []);
  return state;
}
export const useCloudUser = () => useCloudSession().user;

export function CloudSyncPanel({
  email,
  onSync,
  applyPayload,
  onExport,
  onImport,
}: {
  email?: string | undefined;
  onSync: () => Promise<string | null>;
  applyPayload: (p: BackupPayload, updatedAt?: string) => Promise<void>;
  onExport: () => void;
  onImport: (file: File) => void;
}) {
  const { t, lang } = useI18n();
  const user = useCloudUser();
  const fmt = (iso: string | null) => iso ? formatDate(new Date(iso), lang, { dateStyle: "medium", timeStyle: "short" }) : t("nunca");
  const [busy, setBusy] = useState<"" | "up" | "down" | "login">("");
  const [last, setLast] = useState<string | null>(null);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => { window.removeEventListener("online", update); window.removeEventListener("offline", update); };
  }, []);
  useEffect(() => {
    if (!user || !online) return;
    backupInfo(user.id).then(setLast).catch(() => {});
  }, [user, online]);

  async function connect() {
    if (!online) { toast.error(t("Necesitas internet para conectar tu cuenta de Gmail.")); return; }
    setBusy("login");
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
      extraParams: { prompt: "select_account", ...(email?.endsWith("@gmail.com") ? { login_hint: email } : {}) },
    });
    setBusy("");
    if (result.error) toast.error(t("No se pudo conectar con Google. Inténtalo de nuevo."));
  }

  async function upload() {
    if (!user) return;
    if (!online) { toast.error(t("Sin conexión: tus avances siguen guardados en este dispositivo.")); return; }
    setBusy("up");
    try {
      const at = await onSync();
      if (at) setLast(at);
    } catch {
      toast.error(t("No se pudo guardar en la nube. Tus avances siguen seguros en este dispositivo."));
    } finally { setBusy(""); }
  }

  async function download() {
    if (!user) return;
    if (!online) { toast.error(t("Necesitas internet para descargar tus avances.")); return; }
    setBusy("down");
    try {
      const backup = await downloadBackup(user.id);
      if (!backup) { toast.info(t("Aún no tienes una copia en la nube. Pulsa «Guardar / Sincronizar» primero.")); return; }
      if (!window.confirm(t("Esto reemplazará los cuadernos de este dispositivo por la copia del {date}. ¿Continuar?", { date: fmt(backup.updatedAt) }))) return;
      await applyPayload(backup.payload, backup.updatedAt);
      setLast(backup.updatedAt);
      toast.success(t("¡Avances descargados en este dispositivo!"));
    } catch {
      toast.error(t("No se pudo descargar la copia. Inténtalo de nuevo."));
    } finally { setBusy(""); }
  }

  return (
    <div className="cloud-sync">
      <div className="cloud-sync-head">
        <ShieldCheck size={18} />
        <div>
          <strong>{t("Copia en la nube con Gmail")}</strong>
          <p>{t("Todo se guarda primero en este dispositivo y funciona sin internet. Conecta tu Gmail para llevar tus cuadernos a otro dispositivo.")}</p>
        </div>
      </div>
      {!online && <p className="cloud-sync-offline"><WifiOff size={14} />{t("Sin conexión · tus avances se guardan aquí")}</p>}
      {user ? (
        <>
          <p className="cloud-sync-user">{t("Conectado como")} <strong>{user.email}</strong><br /><small>{t("Última copia:")} {fmt(last)}</small></p>
          <Button onClick={() => void upload()} disabled={busy !== ""}><CloudUpload />{busy === "up" ? t("Sincronizando…") : t("Guardar / Sincronizar ahora")}</Button>
          <Button variant="outline" onClick={() => void download()} disabled={busy !== ""}><CloudDownload />{busy === "down" ? t("Descargando…") : t("Descargar en este dispositivo")}</Button>
          <Button variant="ghost" size="sm" onClick={() => void supabase.auth.signOut()}><LogOut />{t("Desconectar Gmail")}</Button>
        </>
      ) : (
        <Button variant="google" onClick={() => void connect()} disabled={busy !== ""}>{GOOGLE_G}{t("Continuar con Google")}</Button>
      )}
      <p className="text-xs text-muted-foreground">{user ? t("Los datos de esta cuenta se guardan aparte en este dispositivo.") : t("Sin cuenta conectada: los datos se guardan como invitado en este dispositivo.")} {t("También puedes llevarlos en un archivo, sin internet.")}</p>
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" size="sm" onClick={onExport}><FileDown />{t("Exportar datos")}</Button>
        <Button variant="outline" size="sm" asChild>
          <label className="cursor-pointer"><FileUp />{t("Importar datos")}
            <input type="file" accept="application/json,.json" className="sr-only" aria-label={t("Importar datos")} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) onImport(f); }} />
          </label>
        </Button>
      </div>
    </div>
  );
}
