import { product } from "@/config/product";
import { Icon } from "./icon";

export function WhatsappFloat() {
  const { whatsapp } = product.links;
  if (!whatsapp) return null;
  return (
    <a className="whatsapp-float" href={`${whatsapp}?text=${encodeURIComponent("Olá! Vim pelo site da IAdonto.")}`} aria-label="Conversar com a IAdonto no WhatsApp">
      <Icon name="whatsapp" />
    </a>
  );
}
