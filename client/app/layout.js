import { Montserrat } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/store-context";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ToastHost } from "@/components/toast-host";
import { themeCssVariables } from "@/lib/theme";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-montserrat"
});

export const metadata = {
  title: "Funnixy | Premium Effervescent Nutrition",
  description:
    "Premium nutrition and wellness effervescent tablets built for digestion, glow, and detox support."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body style={themeCssVariables}>
        <StoreProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ToastHost />
        </StoreProvider>
      </body>
    </html>
  );
}
