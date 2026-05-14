'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import Header from '@/components/UI/Header';
import ChatWindow from '@/components/Chat/ChatWindow';
import Disclaimer from '@/components/UI/Disclaimer';

export default function ChatPage() {
  const { onboardingComplete } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!onboardingComplete) {
      router.replace('/');
    }
  }, [onboardingComplete, router]);

  if (!onboardingComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white/50 text-sm">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-1 overflow-hidden pt-16 flex flex-col">
        <ChatWindow />
      </main>
      <Disclaimer />
    </div>
  );
}
