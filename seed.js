const db = require("./db");

// ===== DATA =====
const lessons = [
  {
    id: 1,
    title: "In ra màn hình",
    explanation: "Trong C#, để hiển thị nội dung ra màn hình, ta dùng Console.WriteLine(). Đây là lệnh cơ bản nhất khi bắt đầu.",
    example: "Console.WriteLine(\"Hello\");",
    note: "Viết đúng Console.WriteLine, có () và dấu ; cuối dòng.",
    task: "Hãy in ra 'Xin chào'",
    rule: "console.writeline;xin chào"
  },
  {
    id: 2,
    title: "In số",
    explanation: "Bạn có thể in số giống như in chữ.",
    example: "Console.WriteLine(10);",
    note: "Số không cần dấu nháy.",
    task: "Hãy in ra số 100",
    rule: "console.writeline;100"
  },
  {
    id: 3,
    title: "Biến là gì",
    explanation: "Biến dùng để lưu dữ liệu để sử dụng lại.",
    example: "int x = 5;",
    note: "int là số nguyên.",
    task: "Tạo biến x = 10 và in ra",
    rule: "int;10;console.writeline"
  },
  {
    id: 4,
    title: "Biến chuỗi",
    explanation: "string dùng để lưu chữ.",
    example: "string name = \"Hau\";",
    note: "Chuỗi phải có dấu \" \"",
    task: "Tạo biến name = 'An' và in ra",
    rule: "string;an;console.writeline"
  },
  {
    id: 5,
    title: "Phép cộng",
    explanation: "Bạn có thể cộng số bằng dấu +",
    example: "int a = 5 + 3;",
    note: "Toán tử + dùng để cộng.",
    task: "Tạo a = 2 + 3 và in ra",
    rule: "int;a=2+3;console.writeline"
  },
  {
    id: 6,
    title: "Nhập dữ liệu",
    explanation: "Console.ReadLine() dùng để nhập dữ liệu từ bàn phím.",
    example: "string name = Console.ReadLine();",
    note: "Dữ liệu nhập vào là string.",
    task: "Nhập tên và in ra",
    rule: "console.readline;console.writeline"
  },
  {
    id: 7,
    title: "If cơ bản",
    explanation: "If dùng để kiểm tra điều kiện.",
    example: "if (x > 5) { Console.WriteLine(\"OK\"); }",
    note: "Nếu đúng thì chạy bên trong {}",
    task: "Nếu x > 0 thì in OK",
    rule: "if;>;console.writeline"
  },
  {
    id: 8,
    title: "If else",
    explanation: "If else cho phép chọn 1 trong 2 hướng.",
    example: "if (x > 0) { } else { }",
    note: "else chạy khi điều kiện sai.",
    task: "Nếu x > 0 in 'Dương', ngược lại in 'Âm'",
    rule: "if;else;console.writeline"
  },
  {
    id: 9,
    title: "Vòng lặp for",
    explanation: "For dùng để lặp lại nhiều lần.",
    example: "for(int i=0;i<5;i++)",
    note: "i++ nghĩa là tăng 1.",
    task: "In số từ 1 đến 5",
    rule: "for;console.writeline"
  },
  {
    id: 10,
    title: "While",
    explanation: "While lặp khi điều kiện còn đúng.",
    example: "while(x < 5)",
    note: "Cẩn thận vòng lặp vô hạn.",
    task: "Dùng while in từ 1 đến 3",
    rule: "while;console.writeline"
  }
];

// ===== CREATE TABLE (nếu chưa có) =====
db.run(`
  CREATE TABLE IF NOT EXISTS lessons (
    id INTEGER PRIMARY KEY,
    title TEXT,
    explanation TEXT,
    example TEXT,
    task TEXT,
    rule TEXT,
    note TEXT
  )
`);

// ===== INSERT =====
db.serialize(() => {
  db.run("DELETE FROM lessons");

  const stmt = db.prepare(`
    INSERT INTO lessons (id, title, explanation, example, task, rule, note)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  lessons.forEach(l => {
    stmt.run(
      l.id,
      l.title,
      l.explanation,
      l.example,
      l.task,
      l.rule,
      l.note
    );
  });

  stmt.finalize();

  console.log("✅ Đã thêm bài học thành công!");
});