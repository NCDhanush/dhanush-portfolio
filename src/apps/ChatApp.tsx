import { useState, useRef, useEffect } from 'react';
import faq from '../data/faq.json';
import type { FaqConfig } from '../types';
import { getBotResponse, createMessage, type ChatMessage } from '../services/chatService';

export function ChatApp() {
  const faqConfig = faq as FaqConfig;
  const [messages, setMessages] = useState<ChatMessage[]>([
    createMessage('bot', faqConfig.greeting),
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      createMessage('user', trimmed),
      createMessage('bot', getBotResponse(trimmed, faqConfig)),
    ]);
    setInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 300 }}>
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          border: '2px inset #c0c0c0',
          background: 'white',
          padding: 8,
          marginBottom: 8,
          fontSize: 11,
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              marginBottom: 8,
              display: 'flex',
              flexDirection: 'column',
              alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            <span style={{ fontSize: 10, color: '#555', marginBottom: 2 }}>
              {msg.sender === 'user' ? 'You' : 'Dhanush Bot'}
            </span>
            <div
              style={{
                maxWidth: '85%',
                padding: '6px 10px',
                background: msg.sender === 'user' ? '#000080' : '#c0c0c0',
                color: msg.sender === 'user' ? 'white' : 'black',
                border: `2px ${msg.sender === 'user' ? 'outset' : 'inset'} #c0c0c0`,
                fontSize: 11,
                lineHeight: 1.4,
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {messages.length <= 1 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
          {faqConfig.suggestions.map((s) => (
            <button key={s} onClick={() => sendMessage(s)} style={{ fontSize: 10, padding: '2px 6px' }}>
              {s}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={(e) => { e.preventDefault(); sendMessage(input); }} style={{ display: 'flex', gap: 4 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={{ flex: 1 }}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
