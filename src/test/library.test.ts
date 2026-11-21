import { describe, expect, it } from "vitest";
import { libraryCatalog, libraryCategories, notebookFromBook, ownBook } from "@/lib/library";

describe("Biblioteca", () => {
  it("tiene las cuatro categorías pedidas", () => {
    expect(libraryCategories.map((c) => c.label)).toEqual([
      "Literatura Peruana",
      "Historia y Geografía",
      "Ciencias y Anatomía",
      "Comunicación",
    ]);
  });

  it("precarga las obras de cada categoría", () => {
    const titles = (cat: string) => libraryCatalog.filter((b) => b.category === cat).map((b) => b.title);
    expect(titles("literatura")).toEqual(["Paco Yunque", "El Caballero Carmelo", "Tradiciones Peruanas", "Los Ríos Profundos"]);
    expect(titles("historia")).toEqual(["Historia del Perú y el Tahuantinsuyo", "Geografía y Biodiversidad del Perú"]);
    expect(titles("ciencias")).toEqual(["Anatomía Humana y Salud", "Ecología y Medio Ambiente Amazónico"]);
    expect(titles("comunicacion")).toEqual(["Gramática y Reglas de Tildación", "Técnicas de Comprensión Lectora"]);
  });

  it("«Estudiar este libro» crea un cuaderno con el contenido en apuntes y fuentes", () => {
    const book = libraryCatalog.find((b) => b.id === "paco-yunque")!;
    const nb = notebookFromBook(book, "nb-1");
    expect(nb.name).toBe("Paco Yunque");
    expect(nb.subject).toBe("César Vallejo");
    expect(nb.libraryId).toBe("paco-yunque");
    expect(nb.notes).toContain("Humberto Grieve");
    expect(nb.sources).toHaveLength(1);
    expect(nb.sources![0]!.summary!.length).toBeGreaterThan(0);
  });

  it("guarda textos propios como libros de la categoría «propios»", () => {
    const b = ownBook("own-1", "La célula", "La célula es la unidad básica de la vida. Todos los seres vivos están formados por células.");
    expect(b.category).toBe("propios");
    expect(b.title).toBe("La célula");
    expect(notebookFromBook(b, "nb-2").notes).toContain("unidad básica de la vida");
  });
});

describe("Milo sin internet en la Biblioteca", () => {
  it("cada libro usa su propio tema y no otro de la biblioteca de Milo", async () => {
    const { findTopic, miloFlashcards } = await import("@/lib/milo/engine");
    const { studyMaterial } = await import("@/lib/study-ai");
    for (const b of libraryCatalog) {
      const nb = notebookFromBook(b, `nb-${b.id}`);
      expect(findTopic(nb.name, studyMaterial(nb))?.id).toBe(`library-${b.id}`);
      expect(miloFlashcards(nb.name, studyMaterial(nb)).length).toBeGreaterThanOrEqual(10);
    }
  });
});
