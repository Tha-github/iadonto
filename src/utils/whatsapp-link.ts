export function whatsappLink(value: string | undefined, variable: "WHATSAPP_COMMERCIAL_NUMBER" | "WHATSAPP_DEMO_NUMBER"): string | null {
  const number = value?.trim();
  if (!number) return null;

  if (!/^[1-9]\d{7,14}$/.test(number)) {
    throw new Error(`${variable} deve conter o número internacional oficial, apenas dígitos, incluindo o código do país.`);
  }

  return `https://wa.me/${number}`;
}
