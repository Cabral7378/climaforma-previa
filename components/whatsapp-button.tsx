import { whatsappLink } from "../data/site";
import { Icon } from "./graphics";

export function WhatsAppButton({ label, variant = "primary" }: {
  label: string;
  variant?: "primary" | "outline" | "light";
}) {
  return (
    <a className={`button button--${variant}`} href={whatsappLink()} target="_blank" rel="noopener noreferrer">
      <Icon name="whatsapp" />
      <span className="button-label">{label}</span>
    </a>
  );
}
