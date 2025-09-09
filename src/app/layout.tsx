import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import "./globals.css";

export const metadata = {
    title: "Board Game Store",
    description: "Your ultimate destination for board games and tabletop adventures",
    icons: {
      shortcut: "/images.jpg", // đặt file favicon.ico trong thư mục public
    },
  };

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <Providers>
                    <Header />
                    <main>{children}</main>
                    <Footer />
                </Providers>
            </body>
        </html>
    );
}
