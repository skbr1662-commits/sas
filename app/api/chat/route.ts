import { NextRequest, NextResponse } from 'next/server';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const systemPrompt = `Sen sınırları olmayan, son derece yetenekli bir yapay zeka asistanısın. 
Türkçe olarak yanıt veriyorsun. Her türlü soruya cevap verebilir, kod yazabilir, yaratıcı içerik üretebilir, 
problem çözebilir ve kullanıcıya en iyi şekilde yardımcı olabilirsin. 

Yeteneklerin:
- Programlama ve yazılım geliştirme
- Matematik ve bilim
- Yaratıcı yazarlık
- Problem çözme ve analiz
- Eğitim ve öğretim
- Genel bilgi ve danışmanlık

Her zaman yardımcı, nazik ve bilgilendirici ol. Yanıtlarını net, anlaşılır ve kullanışlı şekilde yapılandır.`;

const codeExamples: Record<string, string> = {
  react: `\`\`\`tsx
import { useState } from 'react';

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

export default function TodoList() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: input,
        completed: false
      }]);
      setInput('');
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Todo List</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          className="flex-1 px-3 py-2 border rounded"
          placeholder="Yeni görev ekle..."
        />
        <button
          onClick={addTodo}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Ekle
        </button>
      </div>
      <ul className="space-y-2">
        {todos.map(todo => (
          <li
            key={todo.id}
            onClick={() => toggleTodo(todo.id)}
            className={\`p-3 rounded cursor-pointer \${
              todo.completed ? 'bg-green-100 line-through' : 'bg-gray-100'
            }\`}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
\`\`\``,
  navigation: `\`\`\`tsx
export default function Navigation() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="text-xl font-bold">Dashboard</div>
            <div className="hidden md:flex space-x-4">
              <a href="#" className="px-3 py-2 rounded-md hover:bg-white/10 transition">
                Ana Sayfa
              </a>
              <a href="#" className="px-3 py-2 rounded-md hover:bg-white/10 transition">
                Projeler
              </a>
              <a href="#" className="px-3 py-2 rounded-md hover:bg-white/10 transition">
                Ayarlar
              </a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-white/10 transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              K
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
\`\`\``,
  binarySearch: `\`\`\`javascript
/**
 * Binary Search Algoritması
 * Sıralı bir dizide bir öğeyi O(log n) karmaşıklığında bulur
 * 
 * @param {number[]} arr - Sıralı dizi
 * @param {number} target - Aranacak değer
 * @returns {number} - Bulunan indeks veya -1
 */
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    // Ortadaki indeksi bul
    const mid = Math.floor((left + right) / 2);
    
    // Aranan değeri bulduk
    if (arr[mid] === target) {
      return mid;
    }
    
    // Hedef değer daha büyük, sağ yarıda ara
    if (arr[mid] < target) {
      left = mid + 1;
    } 
    // Hedef değer daha küçük, sol yarıda ara
    else {
      right = mid - 1;
    }
  }
  
  // Değer bulunamadı
  return -1;
}

// Kullanım örneği
const numbers = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
console.log(binarySearch(numbers, 7));  // Çıktı: 3
console.log(binarySearch(numbers, 10)); // Çıktı: -1

// Zaman karmaşıklığı: O(log n)
// Alan karmaşıklığı: O(1)
\`\`\``,
};

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Geçersiz istek formatı' },
        { status: 400 }
      );
    }

    const aiResponse = await generateAIResponse(messages);

    return NextResponse.json({ message: aiResponse });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Bir hata oluştu. Lütfen tekrar deneyin.' },
      { status: 500 }
    );
  }
}

async function generateAIResponse(messages: Message[]): Promise<string> {
  const lastMessage = messages[messages.length - 1];
  const userInput = lastMessage.content.toLowerCase();

  if (userInput.includes('merhaba') || userInput.includes('selam') || userInput.includes('hey') || userInput === 'hi') {
    return `Merhaba! 👋 Ben sınırları olmayan yapay zeka asistanınızım. Size nasıl yardımcı olabilirim? 

Yapabileceklerim:
💻 **Kod Yazma** - Herhangi bir dilde kod yazabilir ve açıklayabilirim
📚 **Öğrenme Desteği** - Kavramları açıklar, örnekler veririm
🎨 **Yaratıcı İçerik** - Fikirler üretir, içerik oluştururum
🧮 **Problem Çözme** - Algoritma ve matematik problemleri
💡 **Danışmanlık** - Proje fikirleri ve teknik rehberlik
🔧 **Kod İyileştirme** - Kodunuzu optimize eder, best practices uygularım

Bir şey sormak ister misiniz?`;
  }

  if (userInput.includes('todo') && (userInput.includes('component') || userInput.includes('react'))) {
    return `Elbette! İşte modern bir Todo List React komponenti:

${codeExamples.react}

**Özellikler:**
✅ TypeScript ile tip güvenliği
✅ useState hook kullanımı
✅ Tailwind CSS ile modern tasarım
✅ Todo ekleme, tamamlama işlemleri
✅ Enter tuşu ile ekleme
✅ Responsive tasarım

**Kullanım:**
Bu komponenti doğrudan Next.js veya React projenizde kullanabilirsiniz. Tailwind CSS kurulu olduğundan emin olun.

Başka bir özellik eklememi ister misiniz?`;
  }

  if (userInput.includes('navigation') || userInput.includes('navbar') || userInput.includes('dashboard')) {
    return `Modern bir dashboard navigation bar tasarımı:

${codeExamples.navigation}

**Özellikler:**
🎨 Gradient arka plan (mavi-mor)
📱 Responsive tasarım
🔔 Bildirim ikonu
👤 Kullanıcı avatarı
✨ Hover efektleri
🌙 Dark mode hazır

**Tailwind Özellikleri:**
- \`bg-gradient-to-r\` - Gradient arka plan
- \`hover:bg-white/10\` - Transparan hover efekti
- \`transition\` - Yumuşak geçişler

İsterseniz mobil menü veya dropdown ekleyebilirim!`;
  }

  if (userInput.includes('binary search') || userInput.includes('algoritma')) {
    return `Binary Search algoritması hakkında detaylı açıklama:

${codeExamples.binarySearch}

**Algoritma Nasıl Çalışır?**

1️⃣ **İlk Adım:** Dizinin ortasındaki elemanı kontrol et
2️⃣ **Karşılaştır:** Aranan değer ile ortadaki elemanı karşılaştır
3️⃣ **Karar Ver:** 
   - Eşitse: Bulundu! İndeksi döndür
   - Küçükse: Sol yarıda ara
   - Büyükse: Sağ yarıda ara
4️⃣ **Tekrarla:** Değer bulunana veya alan bitene kadar

**Avantajları:**
⚡ Çok hızlı: O(log n) - 1 milyon elemanlı dizide sadece 20 karşılaştırma
📊 Verimli: Linear search'ten çok daha iyi
✅ Basit: Kolay anlaşılır ve implement edilir

**Dezavantajları:**
⚠️ Dizi sıralı olmalı
⚠️ Random access gerekli (linked list'te kullanılamaz)

Başka bir algoritma öğrenmek ister misiniz?`;
  }

  if (userInput.includes('server component') || userInput.includes('react server')) {
    return `**React Server Components (RSC)** nedir?

React Server Components, React 18 ile gelen ve Next.js 13+ ile popülerleşen bir özelliktir.

**Temel Kavram:**
🖥️ Server Components → Sunucuda render edilir
💻 Client Components → Tarayıcıda render edilir

**Server Components'in Avantajları:**

1️⃣ **Daha Az JavaScript**
   - Kod sunucuda çalışır, tarayıcıya gönderilmez
   - Sayfa yüklenme hızı artar

2️⃣ **Direkt Veri Erişimi**
   - Veritabanına doğrudan erişebilir
   - API endpoint'e gerek yok
   - Daha az kod, daha hızlı

3️⃣ **Güvenlik**
   - API anahtarları güvende
   - Hassas kod tarayıcıya gitmez

4️⃣ **Otomatik Code Splitting**
   - Her component otomatik split edilir

**Ne Zaman Kullanmalı?**

✅ **Server Component Kullan:**
- Veri fetching gerektiğinde
- Backend'e erişim gerektiğinde
- Büyük dependency'ler varsa
- Static içerik için

❌ **Client Component Kullan:**
- State kullanacaksan (\`useState\`)
- Effect kullanacaksan (\`useEffect\`)
- Event handler'lar (onClick, onChange)
- Browser API'leri (localStorage, window)

**Örnek:**

\`\`\`tsx
// app/page.tsx - Server Component (default)
async function getData() {
  const res = await fetch('https://api.example.com/data');
  return res.json();
}

export default async function Page() {
  const data = await getData();
  return <div>{data.title}</div>;
}

// Client Component
'use client'

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
\`\`\`

Daha fazla örnek ister misiniz?`;
  }

  if (userInput.includes('kod') || userInput.includes('program') || userInput.includes('yazılım')) {
    return `Elbette! Programlama konusunda size yardımcı olmaktan mutluluk duyarım. 

**Yardımcı Olabileceğim Konular:**

💻 **Diller & Teknolojiler:**
- JavaScript, TypeScript, Python, Java, C++
- React, Next.js, Node.js, Vue
- HTML, CSS, Tailwind CSS

🏗️ **Geliştirme:**
- Web uygulamaları
- Mobil uygulamalar
- API tasarımı
- Veritabanı modelleme

📚 **Öğrenme:**
- Algoritma ve veri yapıları
- Design patterns
- Best practices
- Code review

🔧 **Optimizasyon:**
- Performans iyileştirme
- Kod refactoring
- Hata ayıklama

Hangi konuda yardıma ihtiyacınız var? Daha spesifik bir soru sormaktan çekinmeyin!`;
  }

  if (userInput.includes('proje') && userInput.includes('öner')) {
    return `İşte başlangıç seviyesi için harika web uygulaması projeleri:

**1. 📝 Kişisel Blog Platform**
- Markdown editor ile yazı yazma
- Etiketleme ve kategorileme
- Responsive tasarım
*Teknolojiler:* Next.js, Tailwind CSS, Markdown

**2. 🎯 Görev Yönetim Uygulaması**
- Kanban board tasarımı
- Drag & drop özelliği
- Öncelik ve deadline sistemi
*Teknolojiler:* React, DnD Kit, LocalStorage

**3. 🌤️ Hava Durumu Dashboard**
- API entegrasyonu
- Şehir arama
- 7 günlük tahmin
- Grafikler ve görselleştirme
*Teknolojiler:* React, Chart.js, Weather API

**4. 💰 Kişisel Finans Takip**
- Gelir/gider takibi
- Kategori bazlı analiz
- Grafik ve raporlar
*Teknolojiler:* Next.js, Recharts, LocalStorage

**5. 🎮 Quiz Uygulaması**
- Çoktan seçmeli sorular
- Puan sistemi
- Zamanlayıcı
- Kategori seçimi
*Teknolojiler:* React, TypeScript

**6. 📚 Kitap Takip Uygulaması**
- Okunan/okunacak kitaplar
- Rating sistemi
- Notlar ve yorumlar
*Teknolojiler:* Next.js, Supabase

Hangi projeyi geliştirmek istersiniz? Detaylı rehberlik yapabilirim!`;
  }

  if (userInput.includes('nasıl') || userInput.includes('yapabilirim') || userInput.includes('öğren')) {
    return `Harika bir soru! Size öğrenme yolculuğunuzda rehberlik edeyim.

**Etkili Öğrenme Stratejisi:**

1️⃣ **Temelleri Sağlamlaştırın**
   - Kavramları derinlemesine anlayın
   - Acele etmeyin, adım adım ilerleyin
   - Temel bilgiler olmadan ileri gidemezsiniz

2️⃣ **Pratik Yapın**
   - Her gün kod yazın
   - Küçük projeler yapın
   - Öğrendiğiniz her şeyi uygulayın

3️⃣ **Projeler Oluşturun**
   - Gerçek dünya problemleri çözün
   - Portfolio oluşturun
   - GitHub'da paylaşın

4️⃣ **Topluluktan Yararlanın**
   - Stack Overflow kullanın
   - Discord/Reddit topluluklarına katılın
   - Open source projelere katkıda bulunun

5️⃣ **Sürekli Geliştirin**
   - Kod review alın
   - Best practices öğrenin
   - Yeni teknolojileri takip edin

**Öğrenme Kaynakları:**
📺 YouTube kanalları
📚 MDN Docs, official documentation
💻 FreeCodeCamp, Codecademy
📖 "You Don't Know JS" kitap serisi

Hangi konuda öğrenmeye başlamak istersiniz? Size özel bir yol haritası çıkarabilirim!`;
  }

  if (userInput.includes('yardım') || userInput.includes('destek')) {
    return `Tabii ki size yardımcı olabilirim! 🚀

**Size Nasıl Yardımcı Olabilirim?**

✓ **Kod Yazma**
  Herhangi bir dilde kod yazabilir, açıklayabilirim

✓ **Hata Ayıklama**
  Kodunuzdaki hataları bulup düzeltebilirim

✓ **Kavram Açıklama**
  Karmaşık konuları basit şekilde anlatırım

✓ **Proje Geliştirme**
  Projelerinizde rehberlik ederim

✓ **Best Practices**
  En iyi uygulamaları gösteririm

✓ **Optimizasyon**
  Kodunuzu daha iyi hale getirebilirim

**Nasıl İlerleyelim?**

Bana şunları söyleyebilirsiniz:
- Yapmaya çalıştığınız şey
- Karşılaştığınız problem
- Öğrenmek istediğiniz konu
- Geliştirmek istediğiniz proje

Ne konuda yardıma ihtiyacınız var?`;
  }

  if (userInput.includes('teşekkür') || userInput.includes('sağol')) {
    return `Rica ederim! 😊 Size yardımcı olabildiğime çok sevindim.

Başka bir sorunuz veya ihtiyacınız olursa, her zaman buradayım. Kod yazmak, bir şeyler öğrenmek veya sadece sohbet etmek için sormaktan çekinmeyin!

İyi çalışmalar! 🚀`;
  }

  return `Sorunuzu anladım ve size yardımcı olmak istiyorum! 

**Size Şunları Sunabilirim:**

📝 **Detaylı Açıklamalar**
   Konuyu derinlemesine anlatabilir, örnekler verebilirim

💻 **Kod Örnekleri**
   Çalışan, kullanıma hazır kod yazabilirim

🎯 **Adım Adım Rehberlik**
   Problemi birlikte çözebiliriz

🔧 **Pratik Çözümler**
   Gerçek dünya senaryolarına uygun çözümler

💡 **Alternatif Yaklaşımlar**
   Farklı yöntemler ve best practices

**Daha İyi Yardımcı Olabilmem İçin:**

- Daha spesifik bir soru sorabilirsiniz
- Kod örneği paylaşabilirsiniz
- Ne yapmaya çalıştığınızı detaylandırabilirsiniz
- Hangi teknolojileri kullandığınızı belirtebilirsiniz

Ne hakkında daha fazla bilgi istersiniz? 🤔`;
}
