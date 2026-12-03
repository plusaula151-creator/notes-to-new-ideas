// Reglas puras de sincronización por cuenta (sin dependencias del navegador, con pruebas).

export type SyncMeta = { syncedAt?: string; syncedHash?: string };
export type SyncDecision = "upload" | "download" | "conflict" | "none";

/** Huella estable del estado para saber si cambió desde la última sincronización. */
export function stateHash(state: unknown): string {
  const s = JSON.stringify(state ?? null);
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return `${s.length}:${(h >>> 0).toString(36)}`;
}

/** Decide qué hacer al pulsar «Sincronizar ahora». */
export function syncDecision(input: { localHash: string; meta: SyncMeta; cloudAt: string | null }): SyncDecision {
  const { localHash, meta, cloudAt } = input;
  if (!cloudAt) return "upload";
  const localChanged = localHash !== meta.syncedHash;
  const cloudNewer = !meta.syncedAt || new Date(cloudAt).getTime() > new Date(meta.syncedAt).getTime();
  if (cloudNewer && localChanged) return "conflict";
  if (cloudNewer) return "download";
  if (localChanged) return "upload";
  return "none";
}

/** Solo las conversaciones de los cuadernos de esta cuenta viajan en su copia. */
export function chatsForNotebooks<T>(chats: Record<string, T>, notebookIds: Iterable<string>): Record<string, T> {
  const ids = new Set(notebookIds);
  return Object.fromEntries(Object.entries(chats).filter(([id]) => ids.has(id)));
}

/** Valida un archivo exportado de AulaPlus. */
export function parseExport(text: string): { version: 1; state: Record<string, unknown>; chats: Record<string, unknown> } | null {
  try {
    const p = JSON.parse(text) as { version?: unknown; state?: unknown; chats?: unknown };
    if (p.version !== 1 || !p.state || typeof p.state !== "object" || Array.isArray(p.state)) return null;
    const chats = p.chats && typeof p.chats === "object" && !Array.isArray(p.chats) ? (p.chats as Record<string, unknown>) : {};
    return { version: 1, state: p.state as Record<string, unknown>, chats };
  } catch {
    return null;
  }
}
