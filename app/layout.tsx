import "@/styles/globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head />
      <body
        style={{ background: "#fff", color: "#000", margin: 0, padding: 0 }}
      >
        {children}
      </body>
    </html>
  );
}
