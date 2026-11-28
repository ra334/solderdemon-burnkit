import { localizedMetadata, PageLayout } from "../localized-layout";

export function generateMetadata() {
  return localizedMetadata("en");
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <PageLayout language="en">{children}</PageLayout>;
}
