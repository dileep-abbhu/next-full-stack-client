import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import TopNav from "@/components/nav/topNav";
import {Toaster} from "react-hot-toast";
import { AuthProvider } from "@/context/auth";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <TopNav />
          <Toaster />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
