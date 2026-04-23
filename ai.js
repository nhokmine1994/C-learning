const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: "YOUR_API_KEY"
});

async function generateLessonAI(data) {
  const prompt = `
Bạn là gia sư lập trình C#.

Dựa vào nội dung sau:
Title: ${data.title}
Description: ${data.description}
Code: ${data.code}

Hãy tạo:
1. Giải thích ngắn gọn bằng tiếng Việt (dễ hiểu)
2. 1 bài tập đơn giản
3. 1 câu hỏi trắc nghiệm

Trả về dạng JSON:
{
  explanation: "...",
  task: "...",
  quiz: "..."
}
`;

  const res = await client.chat.completions.create({
    model: "gpt-4.1",
    messages: [{ role: "user", content: prompt }]
  });

  return res.choices[0].message.content;
}

module.exports = generateLessonAI;