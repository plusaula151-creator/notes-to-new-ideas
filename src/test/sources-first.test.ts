import { describe, expect, it } from "vitest";
import { findTopic, miloAudioLines, miloFlashcards, miloMindMap, miloQuiz, miloSummary } from "@/lib/milo/engine";

const COLON = `Cristóbal Colón fue un navegante genovés al servicio de los Reyes Católicos. En 1492 partió del puerto de Palos con tres carabelas. Las naves eran la Pinta, la Niña y la Santa María. El 12 de octubre de 1492 llegó a la isla de Guanahaní. Colón realizó cuatro viajes a América entre 1492 y 1504.

Fuente «Descubrimiento de América»:
- Los Reyes Católicos financiaron el viaje porque buscaban una nueva ruta hacia las Indias
- La llegada de Colón provocó el inicio de la conquista de América
- En 1493 regresó a España con noticias del Nuevo Mundo`;
const FROM_NOTES = /Colón|Reyes Católicos|1492|1493|1504|Palos|naves|carabelas|Guanahaní|América|Nuevo Mundo|Indias|Pinta|Santa María/;

describe("las fuentes y apuntes mandan sobre el nombre del cuaderno", () => {
  it("un cuaderno llamado «h» no se asocia a ningún tema por su nombre", () => {
    expect(findTopic("h")).toBeNull();
    expect(findTopic("H")).toBeNull();
  });

  it("en un cuaderno «h» con apuntes de Colón, el resumen y el esquema salen de esos apuntes", () => {
    const md = miloSummary("h", COLON);
    expect(md).toContain("Cristóbal Colón");
    expect(md).not.toMatch(/alfabeto|Planck|constante/i);
    const map = miloMindMap("h", COLON);
    expect(map.branches.length).toBeGreaterThanOrEqual(3);
    for (const b of map.branches) for (const p of b.points) expect(`${b.label} ${b.summary} ${p.label} ${p.detail ?? ""}`).toMatch(FROM_NOTES);
  });

  it("con apuntes suficientes, el nombre «Historia» no añade la historia general de la biblioteca", () => {
    const general = findTopic("Historia");
    const md = miloSummary("Historia", COLON);
    if (general) expect(md).not.toContain(general.intro.slice(0, 40));
    expect(md).toContain("Guanahaní");
  });

  it("las flashcards son variadas y todas hablan del material del cuaderno", () => {
    const deck = miloFlashcards("h", COLON);
    expect(deck.length).toBeGreaterThanOrEqual(10);
    expect(new Set(deck.map((c) => c.type)).size).toBeGreaterThanOrEqual(5);
    for (const c of deck) expect(c.question + c.answer).toMatch(FROM_NOTES);
  });

  it("la autoevaluación mezcla formatos, usa 4 opciones y sale de las fuentes", () => {
    const quiz = miloQuiz("h", COLON, 6);
    expect(quiz).toHaveLength(6);
    expect(new Set(quiz.map((q) => q.question.slice(0, 14))).size).toBeGreaterThanOrEqual(4);
    for (const q of quiz) {
      expect(q.options).toHaveLength(4);
      expect(q.options).toContain(q.answer);
      expect(q.question + q.answer).toMatch(FROM_NOTES);
    }
  });

  it("«Otras preguntas» cambia la selección de la autoevaluación", () => {
    const a = miloQuiz("h", COLON, 6, "", 7).map((q) => q.question);
    const b = miloQuiz("h", COLON, 6, "", 8).map((q) => q.question);
    expect(a).not.toEqual(b);
  });

  it("el resumen en audio de un cuaderno «h» lee sus apuntes", () => {
    const lines = miloAudioLines("h", COLON);
    expect(lines.length).toBeGreaterThanOrEqual(3);
    for (const l of lines) expect(l).toMatch(FROM_NOTES);
  });
});
