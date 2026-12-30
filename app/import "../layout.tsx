import "../globals.css";

export const metadata = {
  title: "Piccobello Gebäudereinigung Plus",
  description: "Professionelle Gebäudereinigung in Deutschland.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
