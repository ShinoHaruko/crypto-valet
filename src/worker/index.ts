import { Hono } from "hono";
import { cors } from "hono/cors";
import {
  exchangeCodeForSessionToken,
  getOAuthRedirectUrl,
  authMiddleware,
  deleteSession,
  MOCHA_SESSION_TOKEN_COOKIE_NAME,
} from "@getmocha/users-service/backend";
import { getCookie, setCookie } from "hono/cookie";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const app = new Hono<{ Bindings: Env }>();

app.use("*", cors());

// Generate a random 12-character security key
function generateSecurityKey(): string {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < 12; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

// Generate a mock wallet address
function generateWalletAddress(): string {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  let result = '0x';
  for (let i = 0; i < 40; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Generate a secure wallet password
function generateWalletPassword(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  let result = '';
  for (let i = 0; i < 16; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// OAuth endpoints
app.get('/api/oauth/google/redirect_url', async (c) => {
  const redirectUrl = await getOAuthRedirectUrl('google', {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  return c.json({ redirectUrl }, 200);
});

app.post("/api/sessions", async (c) => {
  const body = await c.req.json();

  if (!body.code) {
    return c.json({ error: "No authorization code provided" }, 400);
  }

  const sessionToken = await exchangeCodeForSessionToken(body.code, {
    apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
    apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
  });

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: true,
    maxAge: 60 * 24 * 60 * 60, // 60 days
  });

  return c.json({ success: true }, 200);
});

app.get("/api/users/me", authMiddleware, async (c) => {
  return c.json(c.get("user"));
});

app.get('/api/logout', async (c) => {
  const sessionToken = getCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME);

  if (typeof sessionToken === 'string') {
    await deleteSession(sessionToken, {
      apiUrl: c.env.MOCHA_USERS_SERVICE_API_URL,
      apiKey: c.env.MOCHA_USERS_SERVICE_API_KEY,
    });
  }

  setCookie(c, MOCHA_SESSION_TOKEN_COOKIE_NAME, '', {
    httpOnly: true,
    path: '/',
    sameSite: 'none',
    secure: true,
    maxAge: 0,
  });

  return c.json({ success: true }, 200);
});

// User profile endpoints
const UserProfileSchema = z.object({
  name: z.string(),
  country: z.string(),
  age: z.number().min(18),
  gender: z.string(),
});

app.get("/api/profile", authMiddleware, async (c) => {
  const user = c.get("user");
  
  const profile = await c.env.DB.prepare(
    "SELECT * FROM user_profiles WHERE user_id = ?"
  ).bind(user!.id).first();

  return c.json(profile);
});

app.post("/api/profile", authMiddleware, zValidator('json', UserProfileSchema), async (c) => {
  const user = c.get("user");
  const data = c.req.valid('json');
  
  // Check if profile already exists
  const existingProfile = await c.env.DB.prepare(
    "SELECT id FROM user_profiles WHERE user_id = ?"
  ).bind(user!.id).first();

  const securityKey = generateSecurityKey();
  const walletAddress = generateWalletAddress();
  const walletPassword = generateWalletPassword();

  if (existingProfile) {
    // Update existing profile
    await c.env.DB.prepare(
      "UPDATE user_profiles SET name = ?, country = ?, age = ?, gender = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?"
    ).bind(data.name, data.country, data.age, data.gender, user!.id).run();
  } else {
    // Create new profile
    await c.env.DB.prepare(
      "INSERT INTO user_profiles (user_id, name, country, age, gender, security_key, wallet_address, wallet_password) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(user!.id, data.name, data.country, data.age, data.gender, securityKey, walletAddress, walletPassword).run();
  }

  // Get the updated profile
  const profile = await c.env.DB.prepare(
    "SELECT * FROM user_profiles WHERE user_id = ?"
  ).bind(user!.id).first();

  return c.json(profile);
});

// Portfolio endpoints
app.get("/api/portfolio", authMiddleware, async (c) => {
  const user = c.get("user");
  
  const cryptos = await c.env.DB.prepare(
    "SELECT * FROM crypto_holdings WHERE user_id = ? ORDER BY crypto_name"
  ).bind(user!.id).all();

  const nfts = await c.env.DB.prepare(
    "SELECT * FROM nft_holdings WHERE user_id = ? ORDER BY nft_name"
  ).bind(user!.id).all();

  const cryptoTotal = cryptos.results.reduce((sum: number, crypto: any) => sum + (crypto.current_value_usd || 0), 0);
  const nftTotal = nfts.results.reduce((sum: number, nft: any) => sum + (nft.current_value_usd || 0), 0);
  const totalBalance = cryptoTotal + nftTotal;

  return c.json({
    totalBalance,
    cryptos: cryptos.results,
    nfts: nfts.results,
    cryptoTotal,
    nftTotal
  });
});

export default app;
