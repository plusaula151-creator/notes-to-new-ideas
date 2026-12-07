import { describe, expect, it } from "vitest";
import { formatDate, languages, monthNames, translate, weekdayNames } from "@/lib/i18n";

describe("interfaz multilingüe offline", () => {
  it("traduce Configuración en cada idioma configurado", () => {
    for (const { code } of languages) {
      if (code === "es") continue;
      expect(translate(code, "Configuración"), code).not.toBe("Configuración");
    }
  });

  it("traduce el encabezado, el botón y el panel de Calendario a Runasimi", () => {
    expect(translate("qu", "Mi calendario")).toBe("Pacha unanchanay");
    expect(translate("qu", "Nueva actividad")).toBe("Musuq ruray");
    expect(translate("qu", "Mis actividades")).toBe("Ruraynaykuna");
  });

  it("incluye doce meses y siete días locales sin recurrir a la red", () => {
    expect(monthNames("qu")).toHaveLength(12);
    expect(monthNames("qu")[0]).toBe("Iniru");
    expect(monthNames("en")[0]).toBe("January");
    expect(weekdayNames("qu")).toHaveLength(7);
    expect(weekdayNames("qu")[0]).toBe("Lunis");
    expect(formatDate(new Date(2026, 11, 7), "qu", { weekday: "long", day: "numeric", month: "long" })).toBe("Lunis, 7 Disimbri");
  });

  it("explica que toda la interfaz usa el idioma elegido", () => {
    const text = translate("en", "La interfaz, los botones, las vistas y los modales se muestran en el idioma elegido. Todo funciona sin conexión.");
    expect(text).toContain("buttons");
    expect(text).toContain("offline");
    expect(text).not.toContain("por ahora");
  });

  it("mantiene los valores variables al traducir mensajes", () => {
    expect(translate("qu", "Nivel {level}", { level: 4 })).toBe("Nivel 4");
    expect(translate("en", "Un consejo de {name}", { name: "Nubi" })).toBe("A tip from Nubi");
  });
});
