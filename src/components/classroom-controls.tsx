import { useState } from "react";
import { Plus, School, Users, Trash2, Check, Pencil, FileUp, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { type Classroom, type Student, toneOptions } from "@/lib/aulaplus";
import { readStudyFile } from "@/lib/file-reader";
import { extractStudentNames } from "@/lib/roster-import";
import { useI18n } from "@/lib/i18n";

export function ClassroomControls({ classes, active, teacher, select, create, rename, updateStudents }: {
  classes: Classroom[]; active: Classroom; teacher: boolean;
  select: (id: string) => void; create: (name: string) => void; rename: (name: string) => void;
  updateStudents: (update: (students: Student[]) => Student[]) => void;
}) {
  const { t } = useI18n();
  const [creating, setCreating] = useState(false);
  const [managing, setManaging] = useState(false);
  const [name, setName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [importing, setImporting] = useState(false);
  const [detected, setDetected] = useState<{ file: string; names: string[]; picked: boolean[]; note?: string | undefined } | null>(null);
  async function importDoc(file: File) {
    setImporting(true);
    const r = await readStudyFile(file);
    const names = extractStudentNames(r.text, active.workspace.students.map((s) => s.name));
    setDetected({ file: r.name, names, picked: names.map(() => true), note: r.note ?? (names.length ? undefined : t("No encontré nombres nuevos (nombre y apellido) en este documento.")) });
    setImporting(false);
  }
  function addDetected() {
    if (!detected) return;
    const chosen = detected.names.filter((_, i) => detected.picked[i]);
    updateStudents((rows) => [...rows, ...chosen.map((n, i): Student => ({ id: crypto.randomUUID(), name: n, points: 0, tone: toneOptions[(rows.length + i) % toneOptions.length]! }))]);
    setDetected(null);
  }
  return <>
    <div className="classroom-bar">
      <div className="classroom-picker"><label htmlFor="class-picker"><School size={16} />{t("Tus Aulas / Clases")}</label>
        <Select value={active.id} onValueChange={select}><SelectTrigger id="class-picker" aria-label={t("Tus Aulas / Clases")}><SelectValue /></SelectTrigger><SelectContent>
          {classes.map((c) => <SelectItem value={c.id} key={c.id}>{c.name}</SelectItem>)}
        </SelectContent></Select>
      </div>
      {teacher && <div className="classroom-actions">
        <Button variant="outline" onClick={() => { setName(active.name); setManaging(true); }}><Users />{t("Gestionar estudiantes")}</Button>
        <Button onClick={() => { setName(""); setCreating(true); }}><Plus />{t("Crear Nueva Clase")}</Button>
      </div>}
    </div>
    <Dialog open={creating} onOpenChange={setCreating}><DialogContent>
      <DialogHeader><DialogTitle>{t("Crear Nueva Clase")}</DialogTitle><DialogDescription>{t("Una nueva aventura en equipo.")}</DialogDescription></DialogHeader>
      <form className="modal-form" onSubmit={(e) => { e.preventDefault(); if (!name.trim()) return; create(name); setCreating(false); }}>
        <label>{t("Nombre de la clase")}<input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('Por ejemplo, 4° Secundaria "D"')} required maxLength={70} autoFocus /></label>
        <Button type="submit"><Plus />{t("Crear clase")}</Button>
      </form>
    </DialogContent></Dialog>
    <Dialog open={managing} onOpenChange={setManaging}><DialogContent className="roster-dialog">
      <DialogHeader><DialogTitle>{t("Gestionar estudiantes")}</DialogTitle><DialogDescription>{active.name} · {active.workspace.students.length} {t("Estudiantes").toLowerCase()}</DialogDescription></DialogHeader>
      <form className="roster-form" onSubmit={(e) => { e.preventDefault(); if (name.trim()) rename(name.trim()); }}>
        <label htmlFor="class-name">{t("Nombre de la clase")}</label><div className="roster-entry"><input id="class-name" className="field" value={name} onChange={(e) => setName(e.target.value)} maxLength={70} required /><Button type="submit" size="icon" aria-label={t("Guardar nombre de clase")} title={t("Guardar nombre")}><Check /></Button></div>
      </form>
      <form className="roster-form" onSubmit={(e) => { e.preventDefault(); if (!studentName.trim()) return; const s: Student = { id: crypto.randomUUID(), name: studentName.trim(), points: 0, tone: "mint" }; updateStudents((rows) => [...rows, s]); setStudentName(""); }}>
        <label htmlFor="student-name">{t("Nuevo estudiante")}</label><div className="roster-entry"><input id="student-name" className="field" placeholder={t("Nombre y apellido")} value={studentName} onChange={(e) => setStudentName(e.target.value)} maxLength={70} required /><Button type="submit" aria-label={t("Agregar estudiante")}><Plus /></Button></div>
      </form>
      <div className="roster-form">
        <span className="text-sm font-medium">{t("Agregar lista por documento")}</span>
        <label className="roster-entry cursor-pointer">
          <input type="file" hidden accept=".xlsx,.xls,.csv,.docx,.pptx,.pdf" disabled={importing} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void importDoc(f); }} />
          <span className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-dashed px-3 py-2 text-sm">{importing ? <Loader2 className="size-4 animate-spin" /> : <FileUp className="size-4" />}{importing ? t("Leyendo documento…") : "Excel, Word, PowerPoint, PDF"}</span>
        </label>
        {detected && <div className="rounded-md border p-3 text-sm">
          <p className="mb-2 font-medium">{detected.file}: {detected.names.length} {t("estudiantes detectados")}</p>
          {detected.note && <p className="text-muted-foreground">{detected.note}</p>}
          <div className="max-h-48 overflow-y-auto">{detected.names.map((n, i) => <label key={n} className="flex items-center gap-2 py-0.5">
            <input type="checkbox" checked={detected.picked[i]} onChange={() => setDetected({ ...detected, picked: detected.picked.map((p, j) => j === i ? !p : p) })} />{n}
          </label>)}</div>
          <div className="mt-2 flex gap-2">
            {detected.names.length > 0 && <Button size="sm" onClick={addDetected} disabled={!detected.picked.some(Boolean)}><Plus />{t("Agregar {count} a la clase", { count: detected.picked.filter(Boolean).length })}</Button>}
            <Button size="sm" variant="ghost" onClick={() => setDetected(null)}>{t("Cancelar")}</Button>
          </div>
        </div>}
      </div>
      <div className="roster-list">
        {active.workspace.students.length === 0 && <p className="text-muted-foreground">{t("Aún no hay estudiantes.")}</p>}
        {active.workspace.students.map((s) => <div className="roster-row" key={s.id}>
          {editing === s.id ? <form className="roster-entry" onSubmit={(e) => { e.preventDefault(); if (!editName.trim()) return; updateStudents((rows) => rows.map((row) => row.id === s.id ? { ...row, name: editName.trim() } : row)); setEditing(null); }}>
            <input aria-label={t("Editar nombre del estudiante")} className="field" value={editName} onChange={(e) => setEditName(e.target.value)} required maxLength={70} /><Button size="icon" type="submit" aria-label={t("Guardar nombre del estudiante")}><Check /></Button>
          </form> : <><span>{s.name}</span><Button variant="ghost" size="icon" aria-label={`${t("Editar a")} ${s.name}`} title={t("Editar nombre")} onClick={() => { setEditing(s.id); setEditName(s.name); }}><Pencil /></Button></>}
          <Button variant="ghost" size="icon" className="text-destructive" aria-label={`${t("Eliminar a")} ${s.name}`} title={t("Eliminar estudiante")} onClick={() => updateStudents((rows) => rows.filter((row) => row.id !== s.id))}><Trash2 /></Button>
        </div>)}
      </div>
    </DialogContent></Dialog>
  </>;
}