// Detecta nombres de estudiantes en el texto de un documento (Excel, Word, PowerPoint, PDF) sin servicios externos.
const HEADER = /^(n[°ºo.]?|nro|num|número|numero|nombres?|apellidos?|estudiantes?|alumnos?|alumnas?|lista|grado|secci[oó]n|curso|docente|profesor[a]?|aula|clase|fecha|nota|dni|código|codigo|edad|total|hoja|diapositiva|colegio|institución|institucion)$/i;
const WORD = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ'’.-]*$/;
const PARTICLES = new Set(["de", "del", "la", "las", "los", "y", "da", "van", "von"]);

export const normName = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

function titleCase(s: string) {
  return s.split(" ").map((w, i) => {
    const l = w.toLocaleLowerCase("es");
    return i > 0 && PARTICLES.has(l) ? l : l.charAt(0).toLocaleUpperCase("es") + l.slice(1);
  }).join(" ");
}

function nameLike(cell: string): string | null {
  const c = cell.replace(/^\s*\d{1,3}\s*[.)°º-]?\s*/, "").replace(/\s+/g, " ").trim();
  if (!c || c.length > 70) return null;
  const words = c.split(" ");
  if (words.length > 6 || !words.every((w) => WORD.test(w))) return null;
  if (words.every((w) => HEADER.test(w.replace(/[.:]$/, "")) || PARTICLES.has(w.toLowerCase()))) return null;
  const caps = words.filter((w) => !PARTICLES.has(w.toLowerCase()));
  if (!caps.every((w) => w[0] === w[0]!.toLocaleUpperCase("es"))) return null;
  return c;
}

/** Devuelve nombres nuevos (sin duplicados ni repetidos de `existing`) en orden de aparición. */
export function extractStudentNames(text: string, existing: string[] = []): string[] {
  const seen = new Set(existing.map(normName));
  const out: string[] = [];
  const lines = text.split(/\r?\n/)
    .map((l) => l.replace(/^(Hoja [^:]*|Diapositiva \d+):\s*/i, ""))
    .flatMap((l) => l.split(/\s+(?=\d{1,3}\s*[.)-]\s+\p{L})/u));
  for (const line of lines) {
    const cells = line.split(/[,;\t|]/).map((c) => c.trim()).filter(Boolean);
    const names = cells.map(nameLike).filter((c): c is string => !!c);
    if (!names.length) continue;
    // Columnas separadas "Apellidos | Nombres": se unen en un solo nombre.
    const joined = names.length === 2 && names.join(" ").split(" ").length <= 6 ? [names.join(" ")] : names;
    for (const n of joined) {
      if (n.split(" ").length < 2) continue;
      const nice = n === n.toLocaleUpperCase("es") ? titleCase(n) : n;
      const key = normName(nice);
      if (seen.has(key)) continue;
      seen.add(key); out.push(nice);
    }
  }
  return out;
}
