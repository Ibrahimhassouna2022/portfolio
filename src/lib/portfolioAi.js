/**
 * Portfolio AI assistant
 * - Default: answers from local knowledge (CV + portfolio) — no API key needed
 * - Optional: set VITE_GEMINI_API_KEY for smarter Gemini answers (client demo)
 *   For production, move the key to a backend/serverless function.
 */

function normalize(text) {
  return text.toLowerCase().replace(/[؟?!.،,]/g, ' ').replace(/\s+/g, ' ').trim();
}

function pickRelevantChunks(question, knowledge) {
  const q = normalize(question);
  const lines = knowledge.split('\n').map((l) => l.trim()).filter(Boolean);
  const keywords = q.split(' ').filter((w) => w.length > 2);

  const scored = lines
    .map((line) => {
      const l = normalize(line);
      let score = 0;
      for (const k of keywords) {
        if (l.includes(k)) score += 1;
      }
      return { line, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((x) => x.line);

  return scored.length ? scored.join('\n') : knowledge.slice(0, 900);
}

function localAnswer(question, knowledge) {
  const q = normalize(question);
  const chunks = pickRelevantChunks(question, knowledge);

  if (/(email|ايميل|إيميل|mail|contact|تواصل|رقم|phone|هاتف)/.test(q)) {
    return 'You can reach Ibrahim at:\n• Email: ibrahimhassona785@gmail.com\n• Phone: 0593280628\n• LinkedIn: linkedin.com/in/ibrahim-hassoua-b364013aa\n• GitHub: github.com/Ibrahimhassouna2022';
  }

  if (/(who|مين|من هو|about|عنك|نفسك)/.test(q)) {
    return 'Ibrahim Falah Hassouna is a Full-Stack Developer from Gaza, Palestine. He graduated from the Islamic University of Gaza in Software Development with Excellent honors. He builds scalable apps with Laravel backends and JavaScript frontends, and has experience leading backend work at BBD Agency.';
  }

  if (/(skill|مهارات|technologies|تقنية|stack)/.test(q)) {
    return 'Main skills:\n• Backend: PHP, Laravel, Node.js, Express, REST APIs, JWT, RBAC\n• Databases: MySQL, MongoDB, Redis, SQLite\n• Frontend: JavaScript, React, Next.js, Tailwind\n• Tools: Git/GitHub, Docker, Linux/SSH, Jira';
  }

  if (/(experience|خبرة|work|شغل|وظيف|bbd|qafza|aristo)/.test(q)) {
    return 'Recent experience:\n1) Backend Developer Intern & Team Lead at BBD Agency — Laravel APIs, team leadership, auth & schemas.\n2) Full-Stack Developer at Aristo Sof — Laravel + JavaScript apps, Jira/agile, database design.';
  }

  if (/(project|مشاريع|portfolio|gradly|operation|ecommerce|e-commerce)/.test(q)) {
    return 'Featured projects:\n• Gradly API — AI/LLM backend with CI/CD & VPS deployment\n• SaaS Messaging / Volunteer system — Laravel 12, RBAC, Redis, AWS EC2\n• OperationGPT — AI-powered microservices APIs\n• E-commerce Platform — Laravel 12, multi-language, AI shopping, Docker';
  }

  if (/(cv|resume|سيرة|تحميل)/.test(q)) {
    return 'You can download Ibrahim\'s CV from the Download CV button on the homepage (Ibrahim-Hassouna-CV.docx).';
  }

  if (/(hire|متاح|available|freelance|فرص)/.test(q)) {
    return 'Ibrahim is available for freelance and full-stack opportunities. Use the Contact section or email ibrahimhassona785@gmail.com.';
  }

  return `Based on Ibrahim's CV & portfolio:\n\n${chunks}\n\nIf you need something more specific (skills, projects, contact), ask directly.`;
}

async function geminiAnswer(question, knowledge) {
  const key = import.meta.env.VITE_GEMINI_API_KEY;
  if (!key) return null;

  const prompt = `You are Ibrahim Hassouna's portfolio assistant.
Answer ONLY using this knowledge. If unknown, say you don't have that info and suggest contacting him.
Reply in the same language as the user question. Be concise and helpful.

KNOWLEDGE:
${knowledge}

QUESTION:
${question}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  if (!res.ok) return null;
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
}

export async function answerFromKnowledge(question, knowledge) {
  try {
    const smart = await geminiAnswer(question, knowledge);
    if (smart) return smart;
  } catch {
    // fall back to local
  }
  return localAnswer(question, knowledge);
}
