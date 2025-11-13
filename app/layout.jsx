import './globals.css'
import ThemeRegistry from './components/ThemeRegistry';
import { Fira_Code } from "next/font/google";

const firaCode = Fira_Code({
weight: ["300", "400", "500", "600", "700"], 
  subsets: ["latin"], 
  display: "swap",
})

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={firaCode.className}>
        <ThemeRegistry>
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
