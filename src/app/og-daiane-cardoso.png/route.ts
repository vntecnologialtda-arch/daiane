import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { createElement } from "react";
import { ImageResponse } from "next/og";
import { SocialCard } from "@/components/social-card";
import { site } from "@/data/site";

export const dynamic = "force-static";

async function localImage(file: string) {
  const data = await readFile(join(process.cwd(), "public", "images", file));
  return `data:image/png;base64,${data.toString("base64")}`;
}

export async function GET() {
  const [portrait, logo] = await Promise.all([
    localImage("daiane-portrait.png"),
    localImage("studio-daiane-cardoso-logo.png"),
  ]);
  return new ImageResponse(createElement(SocialCard, { portrait, logo }), {
    width: site.image.width,
    height: site.image.height,
  });
}
