import { describe, it, expect } from "vitest";
import { extractStudentNames } from "@/lib/roster-import";

describe("extractStudentNames", () => {
  it("reads Excel rows joining surname and name columns, skipping headers", () => {
    const t = "Hoja Lista:\nN°,Apellidos,Nombres,Nota\n1,Pérez Gómez,Ana Lucía,15\n2,QUISPE MAMANI,JUAN,12\n";
    expect(extractStudentNames(t)).toEqual(["Pérez Gómez Ana Lucía", "Quispe Mamani Juan"]);
  });
  it("splits a numbered PDF line and drops duplicates and existing students", () => {
    const t = "Lista de estudiantes 1. Rosa Flores 2. Luis Torres 3. rosa flores 4. Mario Díaz";
    expect(extractStudentNames(t, ["Mario Diaz"])).toEqual(["Rosa Flores", "Luis Torres"]);
  });
  it("ignores single words and sentences", () => {
    expect(extractStudentNames("Ana\nEste es el registro del aula de quinto grado")).toEqual([]);
  });
});
