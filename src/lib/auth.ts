import { cookies } from "next/headers";

const COOKIE_NAME = "sa7ti_admin";
const TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || "dev-secret";
}

function getPassword(): string {
  return process.env.ADMIN_PASSWORD || "sa7ti2026";
}

async function hmacSign(payload: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payload)
  );
  const bytes = new Uint8Array(signature);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

async function hmacVerify(
  payload: string,
  signature: string
): Promise<boolean> {
  const expected = await hmacSign(payload);
  if (expected.length !== signature.length) return false;
  let result = 0;
  for (let i = 0; i < expected.length; i++) {
    result |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  return result === 0;
}

export function checkPassword(input: string): boolean {
  const password = getPassword();
  if (input.length !== password.length) return false;
  let result = 0;
  for (let i = 0; i < password.length; i++) {
    result |= input.charCodeAt(i) ^ password.charCodeAt(i);
  }
  return result === 0;
}

export async function createSession(): Promise<void> {
  const expires = Date.now() + TTL_SECONDS * 1000;
  const payload = `admin:${expires}`;
  const signature = await hmacSign(payload);
  const token = `${payload}.${signature}`;

  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: TTL_SECONDS,
  });
}

export async function destroySession(): Promise<void> {
  (await cookies()).delete(COOKIE_NAME);
}

export async function verifySession(): Promise<boolean> {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return false;

  const dotIndex = token.lastIndexOf(".");
  if (dotIndex === -1) return false;

  const payload = token.slice(0, dotIndex);
  const signature = token.slice(dotIndex + 1);

  const valid = await hmacVerify(payload, signature);
  if (!valid) return false;

  const expires = parseInt(payload.split(":")[1], 10);
  return Date.now() < expires;
}

export async function verifySessionFromCookieValue(
  cookieValue: string | undefined
): Promise<boolean> {
  if (!cookieValue) return false;

  const dotIndex = cookieValue.lastIndexOf(".");
  if (dotIndex === -1) return false;

  const payload = cookieValue.slice(0, dotIndex);
  const signature = cookieValue.slice(dotIndex + 1);

  const valid = await hmacVerify(payload, signature);
  if (!valid) return false;

  const expires = parseInt(payload.split(":")[1], 10);
  return Date.now() < expires;
}
