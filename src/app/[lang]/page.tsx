import { notFound } from "next/navigation";
import Landing from "../Landing";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (lang !== "uk") notFound();
  return <Landing language="uk" />;
}
