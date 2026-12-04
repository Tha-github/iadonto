// Prepara o servidor autônomo gerado por `output: "standalone"`.
import { cpSync, existsSync } from "node:fs";
import process from "node:process";

const standalone = ".next/standalone";
if (!existsSync(`${standalone}/server.js`)) {
  throw new Error("Servidor autônomo não encontrado. Execute `next build` antes deste script.");
}

cpSync(".next/static", `${standalone}/.next/static`, { recursive: true });
if (existsSync("public")) cpSync("public", `${standalone}/public`, { recursive: true });

// O rastreamento de arquivos copia o binário do sharp, mas pode omitir as bibliotecas nativas
// do libvips. Sem elas, o otimizador de imagens devolve o arquivo original, sem redimensionar.
// Os pacotes copiados são os da plataforma em que o build roda (no Docker, Linux musl).
if (existsSync("node_modules/@img")) cpSync("node_modules/@img", `${standalone}/node_modules/@img`, { recursive: true });

process.stdout.write("Recursos estáticos e binários do sharp copiados para .next/standalone.\n");
