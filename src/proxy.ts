import { NextResponse, type NextRequest } from "next/server";

const cookieName = "burnkit-language";

function preferredLanguage(header: string | null): "en" | "uk" {
  const preferences = (header ?? "").split(",").map((entry, index) => {
    const [tag, ...parameters] = entry.trim().split(";");
    const qualityParameter = parameters.find((parameter) => parameter.trim().startsWith("q="));
    const quality = qualityParameter ? Number(qualityParameter.trim().slice(2)) : 1;
    return { language: tag.toLowerCase().split("-")[0], quality, index };
  }).filter(({ language, quality }) => (language === "en" || language === "uk") && Number.isFinite(quality) && quality > 0 && quality <= 1)
    .sort((a, b) => b.quality - a.quality || a.index - b.index);
  return preferences[0]?.language === "uk" ? "uk" : "en";
}

export function proxy(request: NextRequest) {
  const saved = request.cookies.get(cookieName)?.value;
  const language = saved === "en" || saved === "uk" ? saved : preferredLanguage(request.headers.get("accept-language"));
  const destination = request.nextUrl.clone();
  destination.pathname = "/uk";
  const response = language === "uk" ? NextResponse.redirect(destination) : NextResponse.next();
  if (saved !== "en" && saved !== "uk") {
    response.cookies.set(cookieName, language, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax", secure: request.nextUrl.protocol === "https:" });
  }
  response.headers.append("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = { matcher: "/" };
