import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { OG_IMAGE_ALT } from "@/lib/seo";

// Imagem de compartilhamento (LinkedIn, WhatsApp, X...). Gerada no build.
export const alt = OG_IMAGE_ALT;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (pkg: string, file: string) => readFile(path.join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file));

export default async function OpengraphImage() {
  const [grotesk700, mono400, cat] = await Promise.all([
    font("space-grotesk", "space-grotesk-latin-700-normal.woff"),
    font("jetbrains-mono", "jetbrains-mono-latin-400-normal.woff"),
    readFile(path.join(process.cwd(), "public", "img", "brand", "icon-512.png")),
  ]);
  const catSrc = `data:image/png;base64,${cat.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#111021",
          color: "#ececf4",
          fontFamily: "JetBrains Mono",
          borderBottom: "10px solid #2e7aff",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 28, color: "#8d8da9" }}>caioandres.dev</div>
          <img src={catSrc} width={120} height={120} alt="" style={{ borderRadius: 24 }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Space Grotesk", fontSize: 112, color: "#ffffff", letterSpacing: -3 }}>Caio André</div>
          <div style={{ display: "flex", fontFamily: "Space Grotesk", fontSize: 44, color: "#ececf4", marginTop: 12 }}>
            Engenheiro de Software no Itaú Unibanco
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#7aa7ff", marginTop: 20 }}>Back-end · System design · AWS · IA aplicada</div>
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#b0b0c8" }}>
          2x AWS Certified · criador de conteúdo · fundador do Servidor dos Programadores
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: grotesk700, weight: 700, style: "normal" },
        { name: "JetBrains Mono", data: mono400, weight: 400, style: "normal" },
      ],
    },
  );
}
