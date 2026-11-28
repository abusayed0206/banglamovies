import "dotenv/config";
import { open, unlink } from "node:fs/promises";

const { TRAKT_CODE, TRAKT_CLIENT_ID, TRAKT_CLIENT_SECRET, REDIRECT_URI } = process.env;
const outputPath = ".env.trakt.local";

async function exchangeToken() {
  if (!TRAKT_CODE || !TRAKT_CLIENT_ID || !TRAKT_CLIENT_SECRET) {
    throw new Error("Set TRAKT_CODE, TRAKT_CLIENT_ID and TRAKT_CLIENT_SECRET before running this script.");
  }

  const output = await open(outputPath, "wx", 0o600);
  let saved = false;
  try {
    const response = await fetch("https://api.trakt.tv/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: TRAKT_CODE,
        client_id: TRAKT_CLIENT_ID,
        client_secret: TRAKT_CLIENT_SECRET,
        redirect_uri: REDIRECT_URI || "urn:ietf:wg:oauth:2.0:oob",
        grant_type: "authorization_code",
      }),
    });
    if (!response.ok) throw new Error(`Trakt token exchange returned HTTP ${response.status}.`);

    const { access_token, refresh_token } = await response.json();
    const isToken = (value) => typeof value === "string" && /^[A-Za-z0-9._~-]+$/.test(value);
    if (!isToken(access_token) || !isToken(refresh_token)) {
      throw new Error("Trakt returned an invalid token response.");
    }
    await output.writeFile(`TRAKT_ACCESS_TOKEN=${access_token}\nTRAKT_REFRESH_TOKEN=${refresh_token}\n`);
    saved = true;
  } finally {
    await output.close();
    if (!saved) await unlink(outputPath);
  }
  console.log(`Trakt credentials saved to ${outputPath}.`);
}

exchangeToken().catch((error) => {
  console.error(error.code === "EEXIST"
    ? `${outputPath} already exists. Move it before requesting new credentials.`
    : /^Set TRAKT_CODE|^Trakt token exchange returned HTTP|^Trakt returned an invalid token response/.test(error.message)
      ? error.message
      : "Trakt token exchange failed.");
  process.exitCode = 1;
});
