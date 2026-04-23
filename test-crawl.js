const crawl = require("./crawler");
const parse = require("./parser");
const lessonGen = require("./lesson");
const db = require("./db");

crawl().then(async data => {
  for (let i = 0; i < 10; i++) {
    const raw = await parse(data[i].link);
    const lesson = lessonGen(raw);

    db.run(
      "INSERT INTO lessons (title, explanation, example, task, quiz) VALUES (?, ?, ?, ?, ?)",
      [lesson.title, lesson.explanation, lesson.example, lesson.task, lesson.quiz]
    );
  }

  console.log("Đã lưu xong!");
  db.all("SELECT * FROM lessons", (err, rows) => {
  console.log(rows);
});
});