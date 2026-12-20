import "./globals.css";
export const metadata = {
  title: "FISCH-TICKER: Aaron Janssen",
  description: "Live-Ticker. Nur für Eingeweihte.",
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }) {
  return (<html lang="de"><body>{children}</body></html>);
}
