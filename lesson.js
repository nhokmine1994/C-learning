function generateLesson(data) {
  return {
    title: data.title,

    explanation: `Giải thích:
${data.description}`,

    example: data.code,

    task: `Bài tập:
Hãy sửa đoạn code trên để in ra tên của bạn.`,

    quiz: `Câu hỏi:
Đoạn code trên dùng để làm gì?`
  };
}

module.exports = generateLesson;