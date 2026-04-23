const db = require("./db");

db.serialize(() => {
  db.run("ALTER TABLE lessons ADD COLUMN rule TEXT");
  db.run("ALTER TABLE lessons ADD COLUMN note TEXT");

  console.log("✅ Đã thêm cột rule + note");
});