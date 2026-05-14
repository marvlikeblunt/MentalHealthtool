import type { Metadata } from 'next';
import './globals.css';
import { UserProvider } from '@/contexts/UserContext';

export const metadata: Metadata = {
  title: 'MindCare — Soutien en santé mentale',
  description: 'Un espace bienveillant pour parler de ce que tu traverses. Soutien en santé mentale disponible 24h/24 dans plusieurs langues.',
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🫂</text></svg>",
  },
  openGraph: {
    title: 'MindCare — Tu n\'es pas seul(e)',
    description: 'Un agent conversationnel bienveillant pour t\'accompagner dans les moments difficiles.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <UserProvider>
          {children}
        </UserProvider>
      </body>
    </html>
  );
}
