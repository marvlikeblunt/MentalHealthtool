'use client';

import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { useUser } from '@/contexts/UserContext';
import { translate } from '@/lib/translations';

interface InputBarProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function InputBar({ onSend, disabled }: InputBarProps) {
  const { language, isRTL } = useUser();
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [value]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-[#16213e]/80 backdrop-blur-md border-t border-white/10 px-4 py-3">
      <div
        className="max-w-4xl mx-auto flex items-end gap-3"
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={translate('chat.placeholder', language)}
          disabled={disabled}
          rows={1}
          dir={isRTL ? 'rtl' : 'ltr'}
          className="flex-1 resize-none bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-white/30 text-base focus:outline-none focus:border-teal-500/50 focus:bg-white/8 transition-all duration-200 disabled:opacity-50 leading-relaxed"
          style={{ minHeight: '48px', maxHeight: '120px' }}
          aria-label={translate('chat.placeholder', language)}
        />
        <button
          onClick={handleSend}
          disabled={disabled || !value.trim()}
          className="flex-shrink-0 w-12 h-12 rounded-2xl bg-teal-600 hover:bg-teal-500 disabled:bg-teal-900 disabled:text-teal-700 text-white transition-all duration-200 flex items-center justify-center text-xl shadow-lg hover:shadow-teal-500/25 active:scale-95"
          aria-label={translate('chat.send', language)}
        >
          {disabled ? (
            <span className="animate-spin text-base">⟳</span>
          ) : (
            <span>➤</span>
          )}
        </button>
      </div>
    </div>
  );
}
