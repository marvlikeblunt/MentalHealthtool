'use client';

import { Message } from '@/lib/types';

interface MessageBubbleProps {
  message: Message;
  isRTL: boolean;
}

function formatTime(date: Date): string {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function MessageBubble({ message, isRTL }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex items-end gap-2 mb-4 animate-fade-slide-up ${
        isUser ? (isRTL ? 'flex-row' : 'flex-row-reverse') : 'flex-row'
      }`}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-teal-600/40 flex items-center justify-center text-sm flex-shrink-0">
          🫂
        </div>
      )}
      <div
        className={`max-w-[80%] sm:max-w-[70%] flex flex-col ${
          isUser ? (isRTL ? 'items-start' : 'items-end') : 'items-start'
        }`}
      >
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap break-words ${
            isUser
              ? 'bg-[#3a3a5c] border border-white/10 text-white/90 rounded-br-sm'
              : 'bg-[#2d6a6a]/70 border border-teal-500/20 text-teal-50 rounded-bl-sm'
          }`}
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          {message.content}
        </div>
        <span className="text-white/25 text-xs mt-1 px-1">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
