import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata = {
  title: "FishEye",
  description: "FishEye - Plateforme de photographes freelance",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={dmSans.className}>
      <body>
        <a className="skip-link" href="#main-content">
          Passer au contenu
        </a>
        {children}
      </body>
    </html>
  );
}
