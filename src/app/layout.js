import "./globals.css";

export const metadata = {
  title: "Fabberry | Digital Atelier — Luxury Fashion Redefined",
  description:
    "Discover the Digital Atelier by Fabberry. Curated luxury fashion, timeless silk pieces, and personalized styling — where elegance meets innovation.",
  keywords: "luxury fashion, silk, digital atelier, haute couture, Fabberry, designer clothing",
  openGraph: {
    title: "Fabberry | Digital Atelier",
    description: "Curated luxury fashion, timeless silk pieces, and personalized styling.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-offwhite">
        {children}
      </body>
    </html>
  );
}
