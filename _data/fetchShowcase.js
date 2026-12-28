// Fetches showcase games from itch.io at build time
// GitHub Actions should re-build the site at a scheduled interval, so this should always be up to date :)
const fs = require("node:fs");
const Fetch = require("@11ty/eleventy-fetch");

if (fs.existsSync(".env")) 
    process.loadEnvFile(); // uses itch.io API key from .env

const ENTRIES_TO_FETCH = 20;
const SHOWCASE_URL = `https://api.itch.io/collections/2080803/collection-games?per_page=${ENTRIES_TO_FETCH}`;

module.exports = async function () {
    const key = process.env.ITCH_API_KEY;
    const result = await Fetch(SHOWCASE_URL, { duration: "1h", type: "json", fetchOptions: { headers:  { Authorization: `Bearer ${key}` } } });
    for (const { game } of result.collection_games) { // manually get author username from the url and inject it into the json
        game.author = new URL(game.url).hostname.split(".")[0];
    }
    return result;
}