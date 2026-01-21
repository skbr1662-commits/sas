'use client';

interface SamplePromptsProps {
  onPromptClick: (prompt: string) => void;
}

const prompts = [
  {
    icon: '💻',
    title: 'React Component Yaz',
    prompt: 'Bana bir todo list React componenti yaz. TypeScript kullan ve modern hooks kullan.',
  },
  {
    icon: '🎨',
    title: 'UI Tasarımı',
    prompt: 'Modern bir dashboard için Tailwind CSS kullanarak bir navigation bar tasarla.',
  },
  {
    icon: '🧮',
    title: 'Algoritma Çöz',
    prompt: 'Binary search algoritmasını JavaScript ile açıkla ve örnek bir kod yaz.',
  },
  {
    icon: '📚',
    title: 'Kavram Öğren',
    prompt: 'React Server Components nedir? Ne zaman kullanmalıyım?',
  },
  {
    icon: '🔧',
    title: 'Kod İyileştir',
    prompt: 'Bu kodu optimize et ve best practices uygula.',
  },
  {
    icon: '🚀',
    title: 'Proje Fikri',
    prompt: 'Başlangıç seviyesi için ilginç bir web uygulaması projesi öner.',
  },
];

export default function SamplePrompts({ onPromptClick }: SamplePromptsProps) {
  return (
    <div className="mb-8">
      <h3 className="mb-4 text-center text-lg font-semibold text-gray-700 dark:text-gray-300">
        Örnek Sorular
      </h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {prompts.map((prompt, index) => (
          <button
            key={index}
            onClick={() => onPromptClick(prompt.prompt)}
            className="group rounded-xl border border-gray-200 bg-white p-4 text-left transition-all hover:border-blue-500 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-blue-400"
          >
            <div className="mb-2 text-2xl">{prompt.icon}</div>
            <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
              {prompt.title}
            </h4>
            <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
              {prompt.prompt}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
