const axios = require("axios");
const cheerio = require("cheerio");

async function crawlCSharp() {
  const url = "https://www.w3schools.com/cs/index.php";

  const { data } = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  });

  const $ = cheerio.load(data);

  let lessons = [];

  $("#leftmenuinnerinner a").each((i, el) => {
    const title = $(el).text().trim();
    const href = $(el).attr("href");

    if (href && href.includes("cs_")) {
      lessons.push({
        title,
        link: "https://www.w3schools.com/cs/" + href
      });
    }
  });

  return lessons;
}

module.exports = crawlCSharp;