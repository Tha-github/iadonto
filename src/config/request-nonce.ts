import { headers } from "next/headers";

export async function requestNonce() {
  if (process.env.GITHUB_PAGES_BUILD === "true") return undefined;
  return (await headers()).get("x-nonce") ?? undefined;
}
