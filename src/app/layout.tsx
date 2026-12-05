import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sina Tajbaksh | Alder & Vale · Concept B",
  icons: { icon: "/sina-tajbaksh-mark.png" },
  description: "Distinctive Canadian residences and a considered approach to buying and selling.",
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en-CA"><body>{children}</body></html>;
}
