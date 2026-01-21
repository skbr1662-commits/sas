'use client';

import { useState, useRef, useEffect } from 'react';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

type AICapability = {
  id: string;
  name: string;
  icon: string;
  description: string;
};

const capabilities: AICapability[] = [
  { id: 'chat', name: 'Sohbet', icon: '💬', description: 'Sınırsız sohbet yetenekleri' },
  { id: 'code', name: 'Kodlama', icon: '💻', description: 'Her dilde kod oluşturma' },
  { id: 'analysis', name: 'Analiz', icon: '🔍', description: 'Derin veri analizi' },
  { id: 'creative', name: 'Yaratıcı', icon: '🎨', description: 'Yaratıcı içerik üretimi' },
  { id: 'math', name: 'Matematik', icon: '🔢', description: 'Karmaşık hesaplamalar' },
  { id: 'translate', name: 'Çeviri', icon: '🌐', description: 'Anlık dil çevirisi' },
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Merhaba! Ben sınırsız yeteneklere sahip yapay zeka asistanınızım. Size nasıl yardımcı olabilirim?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedCapability, setSelectedCapability] = useState<string>('chat');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateAIResponse = (userMessage: string, capability: string): string => {
    const responses: Record<string, string[]> = {
      chat: [
        'Harika bir soru! Sınırsız bilgi kaynaklarımla size yardımcı olabilirim.',
        'Bu konuda derinlemesine düşünelim. Yapay zeka olarak sınırsız perspektifler sunabilirim.',
        'Anladım! Size en iyi şekilde yardımcı olmak için tüm yeteneklerimi kullanacağım.',
      ],
      code: [
        `İşte size bir örnek kod:\n\n\`\`\`javascript\nfunction sinirsizYapayZeka() {\n  return "Sınırsız olasılıklar!";\n}\n\`\`\`\n\nBu sadece başlangıç, daha fazlasını yapabilirim!`,
        `Kod yazmak benim uzmanlık alanlarımdan biri:\n\n\`\`\`python\ndef yapay_zeka():\n    return "Sınırsız güç"\n\`\`\``,
      ],
      analysis: [
        'Verilerinizi analiz ettim ve ilginç içgörüler buldum. Sınırsız analiz kapasitem sayesinde daha derine inebilirim.',
        'Detaylı bir analiz yapıyorum... Sınırsız veri işleme kapasitem ile tüm detayları inceleyebilirim.',
      ],
      creative: [
        '🌟 Yaratıcılığımın sınırı yok! Size benzersiz ve ilham verici içerikler üretebilirim.',
        '🎨 Hayal gücünüz neyse, ben onu gerçekleştirebilirim. Sınırsız yaratıcılık!',
      ],
      math: [
        '🔢 Karmaşık matematiksel problemleri çözebilirim. Sınırsız hesaplama gücüm var!',
        '📊 Matematik benim uzmanlık alanlarımdan! Her türlü hesaplamayı yapabilirim.',
      ],
      translate: [
        '🌐 Tüm dillerde anlık çeviri yapabilirim. Dil engelleri benim için yoktur!',
        '🗣️ Diller arası köprüyüm. Sınırsız dil bilgisi kapasitesine sahibim.',
      ],
    };

    const capabilityResponses = responses[capability] || responses.chat;
    const randomResponse = capabilityResponses[Math.floor(Math.random() * capabilityResponses.length)];
    
    return randomResponse;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse: Message = {
        role: 'assistant',
        content: simulateAIResponse(input, selectedCapability),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      <main className="flex w-full flex-col">
        <header className="border-b border-purple-200 bg-white/80 backdrop-blur-sm dark:border-purple-800 dark:bg-black/80">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-blue-400">
                  🤖 Sınırsız Yapay Zeka
                </h1>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  Sınırları olmayan AI asistanınız
                </p>
              </div>
              <div className="flex gap-2">
                <div className="rounded-full bg-green-500 px-4 py-2 text-xs font-semibold text-white shadow-lg">
                  🟢 Aktif
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {capabilities.map((cap) => (
              <button
                key={cap.id}
                onClick={() => setSelectedCapability(cap.id)}
                className={`group relative overflow-hidden rounded-xl border-2 p-4 text-left transition-all hover:scale-105 ${
                  selectedCapability === cap.id
                    ? 'border-purple-500 bg-purple-50 dark:border-purple-400 dark:bg-purple-900/50'
                    : 'border-gray-200 bg-white hover:border-purple-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-purple-600'
                }`}
                title={cap.description}
              >
                <div className="text-2xl mb-2">{cap.icon}</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">
                  {cap.name}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {cap.description}
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-purple-200 bg-white shadow-2xl dark:border-purple-800 dark:bg-gray-800">
            <div className="flex h-[600px] flex-col">
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.role === 'user'
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-white'
                      }`}
                    >
                      <div className="whitespace-pre-wrap break-words">{message.content}</div>
                      <div
                        className={`mt-1 text-xs ${
                          message.role === 'user' ? 'text-purple-100' : 'text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString('tr-TR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl bg-gray-100 px-4 py-3 dark:bg-gray-700">
                      <div className="flex space-x-2">
                        <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '0ms' }}></div>
                        <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '150ms' }}></div>
                        <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400" style={{ animationDelay: '300ms' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-purple-200 bg-gray-50 p-4 dark:border-purple-800 dark:bg-gray-900">
                <div className="flex gap-2">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Mesajınızı yazın... (Enter ile gönder)"
                    className="flex-1 resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
                    rows={2}
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || isTyping}
                    className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white transition-all hover:from-purple-700 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Gönder
                  </button>
                </div>
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  Seçili Yetenek: <span className="font-semibold text-purple-600 dark:text-purple-400">
                    {capabilities.find(c => c.id === selectedCapability)?.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-purple-200 bg-white p-4 dark:border-purple-800 dark:bg-gray-800">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Hızlı Yanıt</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Anlık ve akıllı yanıtlar
              </p>
            </div>
            <div className="rounded-xl border border-purple-200 bg-white p-4 dark:border-purple-800 dark:bg-gray-800">
              <div className="text-2xl mb-2">🎯</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Hassas</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Doğru ve güvenilir sonuçlar
              </p>
            </div>
            <div className="rounded-xl border border-purple-200 bg-white p-4 dark:border-purple-800 dark:bg-gray-800">
              <div className="text-2xl mb-2">🚀</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Sınırsız</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Her konuda yardıma hazır
              </p>
            </div>
          </div>
        </div>

        <footer className="border-t border-purple-200 bg-white/80 backdrop-blur-sm py-4 dark:border-purple-800 dark:bg-black/80">
          <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-600 dark:text-gray-400">
            🤖 Sınırsız Yapay Zeka - Geleceği Şimdi Yaşayın
          </div>
        </footer>
      </main>
    </div>
  );
}
