import localFont from "next/font/local";
import "./globals.css";

export const metadata = {
    title: "Loja de Eletrônicos",
    description: "Revisão de front-end",
    icons: {
        icon: [
            {
                url: "/icons/favicon.ico",
                sizes: "any",
            }
        ],
        shortcut: "/icons/favicon.ico",
        apple: "/icons/favicon.ico",
    },
};

const cormorantGaramond = localFont({
    src: [
        {
            path: "../../public/fonts/CormorantGaramond-Regular.ttf",
            weight: "400",
            style: "normal",
        },
        {
            path: "../../public/fonts/CormorantGaramond-Bold.ttf",
            weight: "700",
            style: "normal",
        },
    ],
    variable: "--font-cormorant",
    display: "swap",
});

export default function RootLayout({ children }) {
    return (
        <html lang="pt-BR" className={cormorantGaramond.variable}>
            <body className={cormorantGaramond.className}>
                <main>{children}</main>
            </body>
        </html>
    );
}
