import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

const SHARE_IMAGE_URL = "https://pub-99b32f2012fe45899e7ed19539488d38.r2.dev/cadastro.jpeg"

export const metadata: Metadata = {
  title: "Federal Associados - Cadastro",
  description: "Complete seu cadastro e escolha seu plano",
  openGraph: {
    title: "Federal Associados - Cadastro",
    description: "Complete seu cadastro e escolha seu plano",
    url: "https://associarse.com.br",
    siteName: "Federal Associados",
    images: [
      {
        url: SHARE_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Federal Cadastro - Clique aqui e realize seu cadastro",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Federal Associados - Cadastro",
    description: "Complete seu cadastro e escolha seu plano",
    images: [SHARE_IMAGE_URL],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
