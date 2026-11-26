import { Plus_Jakarta_Sans } from "next/font/google";
import MyYarnsWidget from "./components/MyYarnsWidget";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>{children}</body>
      <MyYarnsWidget
        apiKey="sb_chat_8e1ada01bad011af066e2db1"
        color="#F97316"
        greeting="Welcome! How can we help?"
        //visitorName={user?.name}
        //visitorEmail={user?.email}
      />
    </html>
  );
}