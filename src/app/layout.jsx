import "./globals.css";

export const metadata = {
  title: "EncurtaJá | O Encurtador de Links Premium",
  description: "Encurte seus links com elegância e rapidez. O encurtador de links mais moderno do mercado.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
