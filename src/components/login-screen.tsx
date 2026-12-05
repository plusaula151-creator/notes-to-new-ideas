import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NubiAvatar } from "@/components/streak-pet";
import { isValidEmail } from "@/lib/aulaplus";
import { useI18n } from "@/lib/i18n";

export function LoginScreen({ onDone }: { onDone: (name: string, email: string) => void }) {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-pets">
          <NubiAvatar size={110} animated />
        </div>
        <h1>{t("¡Bienvenido a AulaPlus!")}</h1>
        <p className="text-muted-foreground">{t("Crea tu espacio para empezar la aventura.")}</p>
        <form className="modal-form" onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return setError(t("Escribe tu nombre."));
          if (!isValidEmail(email)) return setError(t("Escribe un correo válido."));
          onDone(name.trim(), email.trim());
        }}>
          <label>{t("Tu nombre")}<input className="field" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder={t("¿Cómo te llamas?")} autoFocus required /></label>
          <label>{t("Correo electrónico")}<input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={120} placeholder="tucorreo@ejemplo.com" required /></label>
          {error && <p className="text-destructive text-sm">{error}</p>}
          <Button type="submit">{t("Continuar")}<ArrowRight /></Button>
        </form>
        <small className="text-muted-foreground">{t("Tus datos se guardan solo en este navegador.")}</small>
      </div>
    </div>
  );
}
