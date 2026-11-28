import { notFound } from "next/navigation";
import { PageLayout, localizedMetadata } from "../localized-layout";

export function generateStaticParams() {
  return [{ lang: "uk" }];
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (lang !== "uk") notFound();
  return localizedMetadata("uk");
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (lang !== "uk") notFound();
  return <PageLayout language="uk">{children}</PageLayout>;
}
