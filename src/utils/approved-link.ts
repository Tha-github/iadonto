export function approvedHttpsLink(value: string): string {
  const url = URL.parse(value);
  if (!url || url.protocol !== "https:" || url.username || url.password) {
    throw new Error("Links oficiais devem ser URLs HTTPS absolutas e sem credenciais.");
  }

  return url.href;
}
