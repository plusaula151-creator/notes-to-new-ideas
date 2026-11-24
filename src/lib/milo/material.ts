// Análisis del material del cuaderno (Fuentes + Apuntes): es la base principal de resúmenes, flashcards,
// esquema de llaves, autoevaluación y audio. El nombre del cuaderno es solo una etiqueta: nunca decide el contenido.
import type { AiFlashcard, AiMindMap, MindBranch, MindPoint } from "@/lib/study-ai";

export const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
const cap = (s = "") => (s ? s[0]!.toUpperCase() + s.slice(1) : s);
/** Minúscula inicial salvo que la frase empiece con un nombre propio («Cristóbal Colón…», «Colón…»). */
function lowerFirst(s = "", names: Concept[] = []) {
  if (!s) return s;
  const first = plain(s.split(/\s+/)[0] ?? "");
  const proper = !LEAD.has(first) && (/^\p{Lu}\p{Ll}+\s+\p{Lu}/u.test(s) || names.some((n) => n.kind === "name" && plain(s).startsWith(n.key)));
  return proper ? s : s[0]!.toLowerCase() + s.slice(1);
}
const dot = (s = "") => (/[.!?…»)]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);
const noDot = (s = "") => s.trim().replace(/[.;:,]+$/, "");
export const clip = (s: string, max: number) => {
  const t = s.replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : t;
};
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Un nombre de 1–2 letras («h», «B2») no dice nada del tema: no se usa para buscarlo ni para completar con la web. */
export function meaningfulName(name: string) {
  return (plain(name).match(/[a-z]/g) ?? []).length >= 3;
}

/** Une las líneas de apuntes y fuentes en frases completas (quita «Fuente «…»:», viñetas y Markdown). */
export function cleanMaterial(text: string) {
  const lines = text.split(/\r?\n/).map((l) => l.trim());
  const out: string[] = [];
  lines.forEach((raw, i) => {
    if (!raw || /^Fuente «[^»]*»:?$/.test(raw)) return;
    const bullet = /^(?:[-*•]|\d+[.)])\s+/.test(raw) || /^#+\s/.test(raw);
    let l = raw
      .replace(/^#+\s*/, "")
      .replace(/^(?:[-*•]|\d+[.)])\s+/, "")
      .replace(/\*\*|__|`/g, "")
      .trim();
    if (!l) return;
    const next = lines.slice(i + 1).find(Boolean) ?? "";
    if (!/[.!?…:;»)"]$/.test(l) && (bullet || !next || /^[-*•#\dA-ZÁÉÍÓÚÑ¿¡]/.test(next) || l.length < 80)) l += ".";
    out.push(l);
  });
  return out.join(" ");
}

function splitSentences(text: string) {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+(?=[¿¡"«(A-ZÁÉÍÓÚÑ0-9])/)
    .map((x) => x.trim())
    .filter((x) => x.length > 15);
}

/** Frases del material, limpias y sin repetir. */
export function facts(text: string): string[] {
  const seen = new Set<string>();
  return splitSentences(cleanMaterial(text)).filter((s) => {
    const k = plain(s);
    if (seen.has(k) || s.split(/\s+/).length < 4) return false;
    seen.add(k);
    return true;
  });
}

/** Hay material suficiente (3 frases o más) para que todo salga de las fuentes y apuntes. */
export const isRich = (material: string) => facts(material).length >= 3;

const STOP = new Set(
  "antes despues durante entre hasta desde sobre hacia segun contra mediante porque aunque cuando donde mientras como pero sino tambien ademas luego entonces siempre nunca todavia solo tanto tanta tantos tantas mucho mucha muchos muchas poco pocos pocas varios varias algunos algunas alguna alguno ningun ninguna otros otras otro otra todos todas cada mismo misma mismos mismas cual cuales quien quienes cuyo cuya este esta estos estas ese esa esos esas aquel aquella aquellos ellos ellas nosotros ustedes nuestro nuestra nuestros nuestras suyo suya fueron fuera fueran sido siendo estaba estaban estuvo estar estan haber habia habian hubo hacer hace hacen hizo hicieron puede pueden podia podria tiene tienen tenia tenian tener tuvo llamado llamada llamados llamadas parte partes forma formas manera tipo tipos cosa cosas gran grande grandes mayor menor mejor peor primer primera primero primeros primeras segundo segunda ultimo ultima nuevo nueva nuevos nuevas largo larga algo nada menos muy bien dentro fuera encima debajo cerca lejos aqui alli ahora tiempo veces fuente fuentes ejemplo ejemplos ideas decir dice dicen existe existen permite permiten realizo realizaron llego llegaron sobre luego final finales inicio principal principales importante importantes general siglo siglos decada mediados traves the and with that from para unos unas donde quiere quieren deben debe segun cerca".split(
    " ",
  ),
);
const LEAD = new Set("en el los las un una unos unas por para con desde durante tras segun hacia al del de y o e su sus este esta estos estas ese esa aquel aquella cuando como que si no ya hoy".split(" "));

/** `art` es el artículo con que aparece un término común («la» clorofila): solo se intercambian términos del mismo género y número. */
export type Concept = { term: string; key: string; kind: "name" | "word"; count: number; art?: string };

const wordRe = (key: string) => new RegExp(`(^|[^a-z0-9])${escapeRe(key)}(?![a-z0-9])`);
const countIn = (ptext: string, key: string) => (ptext.match(new RegExp(`(^|[^a-z0-9])${escapeRe(key)}(?![a-z0-9])`, "g")) ?? []).length;
export const hasTerm = (fact: string, key: string) => wordRe(key).test(plain(fact));
const ADJ = /(al|ar|ico|ica|icos|icas|oso|osa|osos|osas|ivo|iva|ivos|ivas|ular|ulares|ente|entes|ante|antes|ino|ina|ano|ana|ario|aria|ales|ares|ido|ida|ado|ada)$/;
const ART_CLASS: Record<string, string> = { el: "m", del: "m", al: "m", un: "m", la: "f", una: "f", los: "mp", unos: "mp", las: "fp", unas: "fp" };

/** Conceptos clave del material: nombres propios («Cristóbal Colón», «Reyes Católicos») y sustantivos que aparecen con artículo («la clorofila», «la fase luminosa»). */
export function concepts(text: string, max = 8): Concept[] {
  const clean = cleanMaterial(text);
  const p = plain(clean);
  const names = new Map<string, Concept>();
  const re = /[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+(?:\s+(?:(?:de|del|la|las|los|el|y)\s+)?[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+)*/g;
  for (const m of clean.matchAll(re)) {
    const words = m[0].split(/\s+/);
    while (words.length > 1 && LEAD.has(plain(words[0]!))) words.shift();
    while (words.length > 1 && LEAD.has(plain(words[words.length - 1]!))) words.pop();
    const term = words.join(" ");
    const key = plain(term);
    if (key.length < 3 || STOP.has(key) || LEAD.has(key)) continue;
    if (words.length === 1) {
      // Una palabra en mayúscula solo es nombre propio si aparece también en mitad de una frase y nunca en minúscula.
      if (new RegExp(`(^|[^\\p{L}])${escapeRe(term.toLowerCase())}(?![\\p{L}])`, "u").test(clean)) continue;
      if (!new RegExp(`[\\p{L},;]\\s+${escapeRe(term)}(?![\\p{L}])`, "u").test(clean)) continue;
    }
    if (!names.has(key)) {
      const before = clean.match(new RegExp(`(?<!\\p{L})(\\p{L}+)\\s+${escapeRe(term)}(?!\\p{L})`, "u"))?.[1] ?? "";
      names.set(key, { term, key, kind: "name", count: countIn(p, key), art: ART_CLASS[plain(before)] ?? "" });
    }
  }
  // Quita nombres de una palabra que ya forman parte de otro más largo («Colón» dentro de «Cristóbal Colón»), salvo que aparezcan solos a menudo.
  const nameList = [...names.values()].filter(
    (n) => !(n.key.split(" ").length === 1 && [...names.values()].some((o) => o !== n && o.key.split(" ").length > 1 && wordRe(n.key).test(o.key) && o.count >= n.count - 1)),
  );
  const nouns = new Map<string, { term: string; withArt: number; arts: Map<string, number> }>();
  const np = /(?<!\p{L})(el|la|los|las|del|al|un|una|unos|unas)\s+([a-záéíóúñü]{4,})(?:\s+([a-záéíóúñü]{4,}))?(?!\p{L})/giu;
  for (const m of clean.matchAll(np)) {
    const head = m[2]!;
    if (/^\p{Lu}/u.test(head) || STOP.has(plain(head))) continue;
    const adj = m[3] && !STOP.has(plain(m[3])) && ADJ.test(plain(m[3])) ? m[3] : "";
    const term = adj ? `${head} ${adj}` : head;
    const key = plain(term);
    const v = nouns.get(key) ?? { term, withArt: 0, arts: new Map<string, number>() };
    const cls = ART_CLASS[plain(m[1]!)] ?? "";
    v.withArt++;
    v.arts.set(cls, (v.arts.get(cls) ?? 0) + 1);
    nouns.set(key, v);
  }
  // Un sustantivo suelto («fase») se descarta si hay una frase nominal más precisa («fase luminosa»).
  const wordList: Concept[] = [...nouns.entries()]
    .filter(([key]) => !nameList.some((n) => wordRe(key).test(n.key)))
    .map(([key, v]) => ({
      term: v.term,
      key,
      kind: "word" as const,
      count: countIn(p, key) + v.withArt,
      art: [...v.arts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "",
    }))
    .filter((c, _i, all) => !(c.key.split(" ").length === 1 && all.some((o) => o !== c && o.key.startsWith(`${c.key} `))));
  const score = (c: Concept) => (c.kind === "name" ? c.count * 3 + c.key.split(" ").length : c.count * 2 + (c.key.includes(" ") ? 2 : 0) + (c.key.length > 8 ? 1 : 0));
  return [...nameList, ...wordList]
    .sort((a, b) => score(b) - score(a) || p.indexOf(a.key) - p.indexOf(b.key))
    .slice(0, max);
}

export const yearsIn = (s: string) => [...s.matchAll(/\b(1\d{3}|20\d{2})\b/g)].map((m) => m[1]!);
const stripLeadDate = (s: string) =>
  cap(s.replace(/^(?:(?:El|En)\s+)?(?:\d{1,2}\s+de\s+[a-z]+\s+de\s+)?(?:en\s+)?(?:el\s+año\s+)?\b(1\d{3}|20\d{2})\b,?\s*/i, "").trim());

/** `term` sin artículo (etiqueta), `full` tal como aparece («las naves») y `proper` si es un nombre propio. */
export type Definition = { term: string; full: string; proper: boolean; verb: string; rest: string; fact: string };
const DEF_RE = /^(.{3,70}?)\s+(es|son|fue|fueron|era|eran|significa|consiste en|se define como|se llama|se denomina|se conoce como)\s+(.{8,})$/i;

/** Frases con forma de definición: «La fotosíntesis es…», «Atahualpa fue…», «Término: explicación». */
export function definitions(list: string[]): Definition[] {
  const out: Definition[] = [];
  for (const fact of list) {
    const s = noDot(fact);
    const colon = s.indexOf(":");
    if (colon > 2 && colon < 45 && !/\d/.test(s.slice(0, colon))) {
      const t = s.slice(0, colon).trim();
      out.push({ term: cap(t), full: t, proper: false, verb: "", rest: cap(s.slice(colon + 1).trim()), fact });
      continue;
    }
    const m = s.match(DEF_RE);
    if (!m) continue;
    let term = m[1]!.trim();
    if (/[,;\d]|^(esto|esta|este|eso|ello|lo|que|hay|se|le|les|también)\b/i.test(term) || term.split(/\s+/).length > 7) continue;
    const full = term;
    term = term.replace(/^(el|la|los|las|un|una)\s+/i, "");
    const proper = full === term && term.split(/\s+/).every((w) => /^\p{Lu}/u.test(w) || LEAD.has(plain(w)));
    out.push({ term: cap(term), full: proper ? full : lowerFirst(full), proper, verb: m[2]!.toLowerCase(), rest: m[3]!.trim(), fact });
  }
  return out;
}

/** Pregunta natural para una definición: «¿Quién fue Cristóbal Colón?», «¿Qué eran las naves?». */
function defQuestion(d: Definition) {
  const t = d.proper ? d.full : d.full || `«${d.term}»`;
  switch (d.verb) {
    case "fue":
    case "era":
      return d.proper ? `¿Quién ${d.verb} ${t}?` : `¿Qué ${d.verb} ${t}?`;
    case "fueron":
    case "eran":
      return d.proper ? `¿Quiénes ${d.verb} ${t}?` : `¿Qué ${d.verb} ${t}?`;
    case "son":
      return `¿Qué son ${t}?`;
    case "significa":
      return `¿Qué significa ${t}?`;
    case "consiste en":
      return `¿En qué consiste ${t}?`;
    case "se define como":
      return `¿Cómo se define ${t}?`;
    case "se llama":
    case "se denomina":
    case "se conoce como":
      return `¿Cómo se llama ${t}?`;
    case "":
      return `¿Qué es «${d.term}»?`;
    default:
      return `¿Qué es ${t}?`;
  }
}

function itemsOf(fact: string, cs: Concept[], skip: string[]): string[] {
  const out = [...yearsIn(fact).filter((y) => !skip.includes(y))];
  for (const c of cs) if (c.kind === "name" && !skip.includes(c.key) && hasTerm(fact, c.key)) out.push(c.term);
  return [...new Set(out)].slice(0, 3);
}

function pointOf(fact: string, cs: Concept[], branchKey: string, defs: Definition[]): MindPoint {
  const d = defs.find((x) => x.fact === fact);
  if (d) return withItems({ label: d.term, detail: clip(d.verb ? `${d.verb} ${d.rest}` : d.rest, 120) }, itemsOf(fact, cs, [plain(d.term), branchKey]));
  const y = yearsIn(fact)[0];
  if (y) return withItems({ label: y, detail: clip(stripLeadDate(fact), 120) }, itemsOf(fact, cs, [y, branchKey]));
  const other = cs.find((c) => c.key !== branchKey && hasTerm(fact, c.key));
  if (other) return withItems({ label: cap(other.term), detail: clip(fact, 120) }, itemsOf(fact, cs, [other.key, branchKey]));
  return { label: clip(fact.split(/\s+/).slice(0, 5).join(" "), 40), detail: clip(fact, 120) };
}
const withItems = (p: MindPoint, items: string[]): MindPoint => (items.length ? { ...p, items } : p);

/** Título del cuaderno; si el nombre no dice nada («h»), el concepto principal del material. */
export function materialTitle(name: string, text: string) {
  if (meaningfulName(name)) return name.trim();
  return cap(concepts(text, 1)[0]?.term ?? name.trim());
}

/** Esquema de llaves construido solo con el material: conceptos clave, cronología y apartados por concepto. */
export function materialMindMap(name: string, text: string): AiMindMap {
  const fs = facts(text);
  const cs = concepts(text, 10);
  const defs = definitions(fs);
  const used = new Set<string>();
  const branches: MindBranch[] = [];
  const defTerms = new Set<string>();
  if (defs.length >= 2) {
    const pick = defs.slice(0, 4);
    pick.forEach((d) => {
      used.add(d.fact);
      defTerms.add(plain(d.term));
    });
    branches.push({
      label: "Conceptos clave",
      summary: "Qué significa cada término según tus fuentes y apuntes",
      points: pick.map((d) => pointOf(d.fact, cs, "", defs)),
    });
  }
  const dated = fs.filter((f) => yearsIn(f).length && !used.has(f));
  if (dated.length >= 3) {
    const sorted = [...dated].sort((a, b) => Number(yearsIn(a)[0]) - Number(yearsIn(b)[0])).slice(0, 5);
    const first = yearsIn(sorted[0]!)[0]!;
    const last = yearsIn(sorted[sorted.length - 1]!)[0]!;
    branches.push({
      label: "Cronología",
      summary: first === last ? `Lo que ocurrió en ${first} según tus fuentes` : `Hechos de ${first} a ${last}, en orden`,
      points: sorted.map((f) => {
        const y = yearsIn(f)[0]!;
        return withItems({ label: y, detail: clip(stripLeadDate(f), 110) }, itemsOf(f, cs, [y]));
      }),
    });
    if (fs.length - dated.length >= 3) sorted.forEach((f) => used.add(f));
  }
  for (const c of cs) {
    if (branches.length >= 6) break;
    if (defTerms.has(c.key)) continue;
    const related = fs.filter((f) => !used.has(f) && hasTerm(f, c.key));
    if (!related.length) continue;
    related.slice(0, 4).forEach((f) => used.add(f));
    branches.push({
      label: clip(cap(c.term), 40),
      summary: clip(related[0]!, 140),
      points: related.slice(1, 4).map((f) => pointOf(f, cs, c.key, defs)),
    });
  }
  const rest = fs.filter((f) => !used.has(f));
  if (branches.length < 6 && rest.length >= 2)
    branches.push({
      label: "Otras ideas",
      summary: "Más datos de tus fuentes y apuntes",
      points: rest.slice(0, 4).map((f) => pointOf(f, cs, "", defs)),
    });
  return { center: clip(materialTitle(name, text), 60), branches };
}

const CAUSE_RE = /^(.{12,}?),?\s+(porque|ya que|debido a que|debido a|gracias a|puesto que|a causa de)\s+(.{8,})$/i;
const EFFECT_RE = /^(.{6,90}?)\s+(provocó|provocaron|causó|causaron|originó|originaron|permitió|permitieron|generó|generaron|produjo|produjeron|impulsó|impulsaron|ocasionó|llevó a)\s+(.{8,})$/i;
type Causal = { question: string; answer: string; fact: string };

function causals(list: string[], cs: Concept[] = []): Causal[] {
  const out: Causal[] = [];
  for (const fact of list) {
    const s = noDot(fact);
    const c = s.match(CAUSE_RE);
    if (c) {
      out.push({ question: `¿Por qué ${lowerFirst(noDot(c[1]!), cs)}?`, answer: dot(cap(`${c[2]!.toLowerCase()} ${c[3]!}`)), fact });
      continue;
    }
    const e = s.match(EFFECT_RE);
    if (e && !/^(esto|eso|ello|lo)\b/i.test(e[1]!)) out.push({ question: `¿Qué ${e[2]!.toLowerCase()} ${lowerFirst(e[1]!, cs)}?`, answer: dot(cap(e[3]!)), fact });
  }
  return out;
}

/** Hechos más representativos (los que reúnen más conceptos clave), en su orden original. */
export function keyFacts(text: string, max = 3) {
  const fs = facts(text);
  const cs = concepts(text, 10);
  return fs
    .map((f, i) => ({ f, i, s: cs.filter((c) => hasTerm(f, c.key)).length }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, max)
    .sort((a, b) => a.i - b.i)
    .map((x) => x.f);
}

/** Resumen de estudio con las mismas secciones de siempre, pero escrito solo con el material del cuaderno. */
export function materialSummary(name: string, text: string) {
  const fs = facts(text);
  if (fs.length < 2) return "";
  const title = materialTitle(name, text);
  const cs = concepts(text, 8);
  const defs = definitions(fs);
  const map = materialMindMap(name, text);
  const concept = [
    ...defs.slice(0, 4).map((d) => `- **${d.term}:** ${dot(clip(d.verb ? `${d.verb} ${d.rest}` : d.rest, 170))}`),
    ...(() => {
      const seen = new Set(defs.slice(0, 4).map((d) => d.fact));
      return cs
        .filter((c) => !defs.some((d) => plain(d.term) === c.key))
        .map((c) => {
          const f = fs.find((x) => hasTerm(x, c.key) && !seen.has(x));
          if (f) seen.add(f);
          return { c, f };
        })
        .filter((x) => x.f)
        .map((x) => `- **${cap(x.c.term)}:** ${clip(x.f!, 170)}`);
    })(),
  ].slice(0, 6);
  const years = [...new Set(fs.flatMap(yearsIn))].sort();
  const example = fs.find((f) => /por ejemplo|como cuando|se observa|se usa|un caso/i.test(f));
  const a = cap(cs[0]?.term ?? title);
  const b = cap(cs[1]?.term ?? cs[0]?.term ?? title);
  const causal = causals(fs, cs)[0];
  return [
    "## Idea central",
    keyFacts(text, 2)
      .map((s) => clip(s, 220))
      .join(" "),
    "## Conceptos clave",
    ...concept,
    "## Esquema lógico",
    ...map.branches.map((br, i) =>
      [`${i + 1}. **${br.label}:** ${clip(br.summary, 160)}`, ...br.points.map((p) => `   - ${p.detail ? `${p.label}: ${p.detail}` : p.label}`)].join("\n"),
    ),
    "## Ejemplo práctico",
    example
      ? clip(example, 260)
      : `Un caso concreto de tus fuentes: «${clip(fs.find((f) => hasTerm(f, cs[0]?.key ?? "")) ?? fs[0]!, 200)}» Explica con tus palabras qué papel cumple **${a}** en este hecho.`,
    "## Para recordar",
    ...map.branches.slice(0, 3).map((br) => `- **${br.label}:** ${clip(br.summary, 90)}`),
    "## Pregunta de repaso",
    causal
      ? `${causal.question} Justifica tu respuesta con un dato de tus fuentes.`
      : years.length >= 2
        ? `¿Qué cambió entre **${years[0]}** y **${years[years.length - 1]}** según tus fuentes? Relaciónalo con **${a}**.`
        : `¿Cómo se relacionan **${a}** y **${b}** en ${meaningfulName(name) ? title : "este tema"}? Justifica con un dato de tus fuentes.`,
  ].join("\n");
}

/** Reemplaza un término (palabra completa) dentro de una frase. */
function replaceTerm(fact: string, key: string, by: string) {
  const words = fact.split(/(\s+)/);
  const target = key.split(" ");
  const pw = words.map((w) => plain(w).replace(/[^a-z0-9]/g, ""));
  for (let i = 0; i < words.length; i += 2) {
    let ok = true;
    for (let j = 0; j < target.length; j++) if (pw[i + j * 2] !== target[j]) ok = false;
    if (!ok) continue;
    const end = i + (target.length - 1) * 2;
    const trail = words[end]!.match(/[^\p{L}\p{N}]+$/u)?.[0] ?? "";
    const lead = words[i]!.match(/^[^\p{L}\p{N}]+/u)?.[0] ?? "";
    return [...words.slice(0, i), `${lead}${by}${trail}`, ...words.slice(end + 1)].join("");
  }
  return null;
}

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle<T>(list: T[], rand: () => number) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** Versiones falsas de una frase: cambia un nombre, término o año por otro del mismo material. */
function alterations(fact: string, cs: Concept[], years: string[], strict = true) {
  const out: string[] = [];
  for (const y of yearsIn(fact)) for (const o of years.filter((x) => x !== y)) out.push(fact.replace(y, o));
  // Un término que forma parte de otro más largo («Colón» en «Cristóbal Colón») no se cambia por separado.
  const inFact = cs.filter((c) => hasTerm(fact, c.key) && !cs.some((o) => o !== c && o.key.length > c.key.length && wordRe(c.key).test(o.key) && hasTerm(fact, o.key)));
  for (const c of inFact)
    for (const o of cs.filter((x) => x.kind === c.kind && (strict ? (x.art ?? "") === (c.art ?? "") : !c.art) && x.key !== c.key && !hasTerm(fact, x.key) && !wordRe(x.key).test(c.key) && !wordRe(c.key).test(x.key))) {
      const alt = replaceTerm(fact, c.key, c.kind === "name" ? o.term : o.term.toLowerCase());
      if (alt && alt !== fact) out.push(alt);
    }
  return [...new Set(out)];
}

const blankOut = (fact: string, key: string) => replaceTerm(fact, key, "_____");

/** Flashcards variadas escritas solo con el material: concepto, causa, proceso, comparación, aplicación, completar y V/F. */
export function materialCards(name: string, text: string): AiFlashcard[] {
  const fs = facts(text);
  if (!fs.length) return [];
  const about = meaningfulName(name) ? name.trim() : "este tema";
  const cs = concepts(text, 10);
  const defs = definitions(fs);
  const years = [...new Set(fs.flatMap(yearsIn))];
  const groups: AiFlashcard[][] = [];
  const near = (fact: string, skip: string) => cs.find((c) => c.key !== skip && hasTerm(fact, c.key));

  groups.push(
    defs.slice(0, 5).map((d) => {
      const other = near(d.fact, plain(d.term));
      return {
        type: "concepto",
        question: defQuestion(d),
        answer: dot(cap(clip(d.rest, 260))),
        hint: other ? `En tus fuentes aparece junto a «${cap(other.term)}».` : `Empieza por «${d.rest.trim()[0]?.toUpperCase() ?? ""}».`,
      };
    }),
  );
  const dated = fs.filter((f) => yearsIn(f).length === 1 && fs.filter((x) => x.includes(yearsIn(f)[0]!)).length === 1);
  groups.push(
    dated.slice(0, 3).map((f) => {
      const n = cs.find((c) => c.kind === "name" && hasTerm(f, c.key));
      return {
        type: "concepto",
        question: `Según tus fuentes, ¿qué ocurrió en ${yearsIn(f)[0]}?`,
        answer: dot(clip(f, 260)),
        ...(n ? { hint: `Piensa en ${n.term}.` } : {}),
      };
    }),
  );
  const ordered = fs.filter((f) => yearsIn(f).length).sort((a, b) => Number(yearsIn(a)[0]) - Number(yearsIn(b)[0]));
  const distinct = ordered.filter((f, i) => i === 0 || yearsIn(f)[0] !== yearsIn(ordered[i - 1]!)[0]).slice(0, 4);
  if (distinct.length >= 3) {
    const short = distinct.map((f) => noDot(clip(stripLeadDate(f), 70)));
    groups.push([
      {
        type: "proceso",
        question: `Ordena del más antiguo al más reciente: ${[...short].reverse().join(" · ")}`,
        answer: distinct.map((f, i) => `${yearsIn(f)[0]}: ${short[i]}`).join(" → "),
        hint: `Lo primero ocurrió en ${yearsIn(distinct[0]!)[0]}.`,
      },
    ]);
  }
  groups.push(causals(fs, cs).slice(0, 3).map((c) => ({ type: "causa", question: c.question, answer: c.answer, hint: "Busca la causa en tus fuentes." })));
  const blanks: AiFlashcard[] = [];
  for (const f of fs) {
    if (blanks.length >= 4) break;
    const c = cs.find((x) => hasTerm(f, x.key) && plain(f).indexOf(x.key) > 3);
    const q = c && blankOut(f, c.key);
    if (!c || !q || defs.some((d) => d.fact === f)) continue;
    blanks.push({
      type: "completar",
      question: `Completa: ${clip(q, 240)}`,
      answer: cap(c.term),
      hint: c.kind === "name" ? `Es un nombre propio de ${c.term.split(" ").length} palabra${c.term.includes(" ") ? "s" : ""}.` : `Empieza por «${c.term[0]!.toUpperCase()}» y tiene ${c.term.length} letras.`,
    });
  }
  groups.push(blanks);
  const tf: AiFlashcard[] = [];
  fs.forEach((f, i) => {
    if (tf.length >= 4) return;
    const alt = i % 2 === 0 ? alterations(f, cs, years)[0] : undefined;
    if (alt) tf.push({ type: "verdadero_falso", question: `¿Verdadero o falso? ${clip(alt, 220)}`, answer: `Falso. Según tus fuentes: ${clip(f, 240)}` });
    else if (i % 2 === 1) {
      const c = near(f, "");
      tf.push({ type: "verdadero_falso", question: `¿Verdadero o falso? ${clip(f, 220)}`, answer: `Verdadero. Así aparece en tus fuentes${c ? ` sobre «${cap(c.term)}»` : ""}.` });
    }
  });
  groups.push(tf);
  const withFact = cs.map((c) => ({ c, f: fs.find((f) => hasTerm(f, c.key)) })).filter((x): x is { c: Concept; f: string } => Boolean(x.f));
  const cmp: AiFlashcard[] = [];
  for (let i = 0; i + 1 < withFact.length && cmp.length < 2; i += 2) {
    const A = withFact[i]!,
      B = withFact[i + 1]!;
    if (A.f === B.f) continue;
    cmp.push({
      type: "comparacion",
      question: `¿En qué se diferencian «${cap(A.c.term)}» y «${cap(B.c.term)}» según tus fuentes?`,
      answer: `«${cap(A.c.term)}»: ${clip(A.f, 130)} En cambio, «${cap(B.c.term)}»: ${clip(B.f, 130)}`,
      hint: "Fíjate en lo que tus fuentes dicen de cada uno.",
    });
  }
  groups.push(cmp);
  groups.push(
    withFact.slice(0, 2).map(({ c, f }, i) => ({
      type: "aplicacion",
      question: `Explica con tus palabras por qué «${cap(c.term)}» es importante en ${about} y da un ejemplo.`,
      answer: `Idea clave de tus fuentes: ${clip(f, 220)}`,
      hint: withFact[i + 2] ? `Relaciónalo con «${cap(withFact[i + 2]!.c.term)}».` : "Usa un dato concreto de tus apuntes.",
    })),
  );
  const seen = new Set<string>();
  const out: AiFlashcard[] = [];
  const max = Math.max(...groups.map((g) => g.length));
  for (let i = 0; i < max; i++)
    for (const g of groups) {
      const c = g[i];
      if (!c) continue;
      const k = plain(c.question);
      if (seen.has(k)) continue;
      seen.add(k);
      out.push(c);
    }
  return out;
}

export type QuizItem = { question: string; options: string[]; answer: string };

/** Parte explicativa de una frase («fue un navegante…» → «Un navegante…»), para opciones con la misma forma. */
function predicate(fact: string) {
  const s = noDot(fact);
  const d = s.match(DEF_RE);
  if (d) return cap(d[3]!);
  const e = s.match(EFFECT_RE);
  if (e) return cap(e[3]!);
  const c = s.match(CAUSE_RE);
  if (c) return cap(`${c[2]!.toLowerCase()} ${c[3]!}`);
  return stripLeadDate(s);
}

/** 3 distractores distintos: primero los del mismo tipo que la respuesta (`primary`), luego el resto. */
function options(answer: string, primary: string[], rand: () => number, secondary: string[] = []): string[] | null {
  const seen = new Set([plain(answer)]);
  const others: string[] = [];
  for (const p of [...shuffle(primary, rand), ...shuffle(secondary, rand)]) {
    const k = plain(p);
    if (!p.trim() || seen.has(k)) continue;
    seen.add(k);
    others.push(p);
    if (others.length === 3) break;
  }
  return others.length === 3 ? shuffle([answer, ...others], rand) : null;
}

/** Autoevaluación con el material: definición, término, año, completar, afirmación correcta y causa, mezclados. */
export function materialQuiz(name: string, text: string, count = 5, seed = 7): QuizItem[] {
  const fs = facts(text);
  if (fs.length < 2 || count <= 0) return [];
  const rand = mulberry(seed);
  const cs = concepts(text, 12);
  const defs = definitions(fs);
  const years = [...new Set(fs.flatMap(yearsIn))];
  type Gen = { fact: string; make: () => QuizItem | null };
  const kinds: Gen[][] = [];
  const cz = causals(fs, cs);

  kinds.push(
    defs.map((d) => ({
      fact: d.fact,
      make: () => {
        // Solo distractores con la misma forma (otras definiciones o efectos), para que la respuesta no se delate.
        const answer = clip(cap(noDot(d.rest)), 100);
        const pool = [...defs.filter((x) => x !== d).map((x) => clip(cap(noDot(x.rest)), 100)), ...cz.filter((c) => !/^(porque|ya que|debido|gracias|puesto|a causa)/i.test(c.answer)).map((c) => clip(noDot(c.answer), 100))];
        const o = options(answer, pool, rand, fs.filter((f) => f !== d.fact).map((f) => clip(predicate(f), 100)));
        const dq = defQuestion(d);
        return o && { question: `Según tus fuentes, ¿${dq.slice(1, 2).toLowerCase()}${dq.slice(2)}`, options: o, answer };
      },
    })),
  );
  kinds.push(
    defs.map((d) => ({
      fact: d.fact,
      make: () => {
        const o = options(d.term, defs.filter((x) => x !== d).map((x) => x.term), rand, cs.filter((c) => c.key !== plain(d.term)).map((c) => cap(c.term)));
        return o && { question: `¿Qué término corresponde a esta descripción? «${dot(clip(cap(d.rest), 150))}»`, options: o, answer: d.term };
      },
    })),
  );
  kinds.push(
    fs
      .filter((f) => yearsIn(f).length === 1)
      .map((f) => ({
        fact: f,
        make: () => {
          const y = yearsIn(f)[0]!;
          const n = Number(y);
          const pool = [...years.filter((x) => x !== y), ...[n - 1, n + 1, n - 10, n + 10, n + 3, n - 5].map(String)];
          const o = options(y, pool, rand);
          return o && { question: `Completa con el año correcto: «${clip(f.replace(y, "_____"), 200)}»`, options: o, answer: y };
        },
      })),
  );
  kinds.push(
    fs.flatMap((f) => {
      const c = cs.find((x) => hasTerm(f, x.key) && plain(f).indexOf(x.key) > 3);
      if (!c || defs.some((d) => d.fact === f)) return [];
      return [
        {
          fact: f,
          make: () => {
            const q = blankOut(f, c.key);
            const same = cs.filter((x) => x.key !== c.key && x.kind === c.kind && (x.art ?? "") === (c.art ?? "")).map((x) => x.term);
            const near = cs.filter((x) => x.key !== c.key && x.kind === c.kind).map((x) => x.term);
            const o = q && options(c.term, same, rand, near);
            return q && o ? { question: `¿Qué completa correctamente la idea? «${clip(q, 200)}»`, options: o, answer: c.term } : null;
          },
        },
      ];
    }),
  );
  kinds.push(
    fs.map((f) => ({
      fact: f,
      make: () => {
        const answer = clip(f, 130);
        const o = options(answer, alterations(f, cs, years).map((a) => clip(a, 130)), rand, alterations(f, cs, years, false).map((a) => clip(a, 130)));
        return o && { question: "¿Cuál de estas afirmaciones es correcta según tus fuentes?", options: o, answer };
      },
    })),
  );
  kinds.push(
    cz.map((c) => ({
      fact: c.fact,
      make: () => {
        const answer = clip(noDot(c.answer), 110);
        const why = /^¿Por qué/.test(c.question);
        const pool = why
          ? cz.filter((x) => x !== c && /^¿Por qué/.test(x.question)).map((x) => clip(noDot(x.answer), 110))
          : [...cz.filter((x) => x !== c && !/^¿Por qué/.test(x.question)).map((x) => clip(noDot(x.answer), 110)), ...defs.map((d) => clip(cap(noDot(d.rest)), 110))];
        const rest = fs.filter((f) => f !== c.fact).map((f) => clip(predicate(f), 110));
        const o = options(answer, pool, rand, why ? rest.map((r) => (/^porque/i.test(r) ? r : `Porque ${lowerFirst(r, cs)}`)) : rest);
        return o && { question: c.question, options: o, answer };
      },
    })),
  );

  const lists = shuffle(kinds.filter((k) => k.length), rand).map((k) => shuffle(k, rand));
  const used = new Set<string>();
  const asked = new Set<string>();
  const out: QuizItem[] = [];
  let progress = true;
  while (out.length < count && progress) {
    progress = false;
    for (const list of lists) {
      if (out.length >= count) break;
      while (list.length) {
        const g = list.shift()!;
        if (used.has(g.fact)) continue;
        const q = g.make();
        if (!q || asked.has(q.question)) continue;
        used.add(g.fact);
        asked.add(q.question);
        out.push(q);
        progress = true;
        break;
      }
    }
  }
  return out;
}

/** Tabla de datos con los conceptos del material. */
export function materialTable(text: string) {
  const fs = facts(text);
  const p = plain(cleanMaterial(text));
  return concepts(text, 10)
    .map((c) => ({ term: cap(c.term), count: Math.max(1, countIn(p, c.key)), context: clip(fs.find((f) => hasTerm(f, c.key)) ?? "", 200) }))
    .filter((r) => r.context);
}
