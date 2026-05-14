'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { useUser } from '@/contexts/UserContext';
import { Message, CrisisLevel } from '@/lib/types';
import { translate } from '@/lib/translations';
import MessageBubble from './MessageBubble';
import InputBar from './InputBar';
import TypingIndicator from './TypingIndicator';
import SafetyBanner from '@/components/UI/SafetyBanner';

export default function ChatWindow() {
  const { language, country, moodLevel, messages, addMessage, isRTL } = useUser();
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [crisisLevel, setCrisisLevel] = useState<CrisisLevel>('none');
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming, streamingText, scrollToBottom]);

  const sendWelcomeMessage = useCallback(() => {
    const welcomeKey = `welcome.mood${moodLevel}`;
    const welcomeText = translate(welcomeKey, language);
    const welcomeMsg: Message = {
      id: `welcome-${Date.now()}`,
      role: 'assistant',
      content: welcomeText,
      timestamp: new Date(),
    };
    addMessage(welcomeMsg);
  }, [language, moodLevel, addMessage]);

  useEffect(() => {
    if (!initialized.current && messages.length === 0) {
      initialized.current = true;
      sendWelcomeMessage();
    } else if (messages.length > 0) {
      initialized.current = true;
    }
  }, [messages.length, sendWelcomeMessage]);

  const handleSend = async (userMessage: string) => {
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: userMessage,
      timestamp: new Date(),
    };
    addMessage(userMsg);
    setIsStreaming(true);
    setStreamingText('');
    setBannerDismissed(false);

    try {
      const history = messages.map((m) => ({ role: m.role, content: m.content }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          language,
          country,
          moodLevel,
          conversationHistory: history,
        }),
      });

      if (!response.ok || !response.body) throw new Error('API error');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const data = line.slice(6).trim();
          if (data === '[DONE]') break;

          try {
            const parsed = JSON.parse(data);
            if (parsed.type === 'crisis') {
              setCrisisLevel(parsed.crisisLevel as CrisisLevel);
            } else if (parsed.type === 'text') {
              fullText += parsed.text;
              setStreamingText(fullText);
            }
          } catch {
            // ignore malformed chunks
          }
        }
      }

      const assistantMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: fullText || '...',
        timestamp: new Date(),
      };
      addMessage(assistantMsg);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMsg: Message = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: '⚠️ Une erreur est survenue. Veuillez réessayer.',
        timestamp: new Date(),
      };
      addMessage(errorMsg);
    } finally {
      setIsStreaming(false);
      setStreamingText('');
    }
  };

  const showBanner = !bannerDismissed && (crisisLevel === 'high' || crisisLevel === 'critical');

  const streamingMessage: Message | null = isStreaming
    ? {
        id: 'streaming',
        role: 'assistant',
        content: streamingText,
        timestamp: new Date(),
      }
    : null;

  return (
    <div className="flex flex-col h-full">
      {showBanner && (
        <SafetyBanner
          level={crisisLevel}
          onDismiss={() => setBannerDismissed(true)}
        />
      )}

      <div
        className="flex-1 overflow-y-auto px-4 py-4"
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <div className="max-w-4xl mx-auto">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} isRTL={isRTL} />
          ))}

          {isStreaming && streamingText ? (
            <MessageBubble message={streamingMessage!} isRTL={isRTL} />
          ) : isStreaming ? (
            <TypingIndicator />
          ) : null}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <InputBar onSend={handleSend} disabled={isStreaming} />
    </div>
  );
}
