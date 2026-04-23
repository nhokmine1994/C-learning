const axios = require("axios");
const cheerio = require("cheerio");

async function parseLesson(url) {
  const { data } = await axios.get(url, {
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  });

  const $ = cheerio.load(data);

  const title = $("h1").first().text().trim();

  const description = $("#main").find("p").first().text().trim();

  let code = $("#main").find(".w3-code").first().text().trim();

  if (!code) {
    code = $("#main").find("pre").first().text().trim();
  }

  if (!code) {
    code = "Không có code";
  }

  return {
    title,
    description,
    code
  };
}

module.exports = parseLesson;