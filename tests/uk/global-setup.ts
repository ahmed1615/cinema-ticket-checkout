import { chromium, FullConfig } from "@playwright/test";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUTH_STATE_DIR = path.resolve(__dirname, "./state");
const AUTH_STATE_PATH = path.resolve(AUTH_STATE_DIR, "uk-auth.json");
const AUTH_STATE_MAX_AGE_MS =
  Number(process.env.AUTH_STATE_MAX_AGE_HOURS ?? 24) * 60 * 60 * 1000;

function isAuthStateValid(filePath: string): boolean {
  if (!fs.existsSync(filePath)) {
    return false;
  }

  try {
    const stats = fs.statSync(filePath);
    return Date.now() - stats.mtimeMs <= AUTH_STATE_MAX_AGE_MS;
  } catch {
    return false;
  }
}

async function generateAuthState(): Promise<void> {
  if (!fs.existsSync(AUTH_STATE_DIR)) {
    fs.mkdirSync(AUTH_STATE_DIR, { recursive: true });
  }

  const browser = await chromium.launch({
    headless: process.env.CI ? true : false,
  });

  const context = await browser.newContext();
  const page = await context.newPage();
  const baseURL = process.env.BASE_URL || "https://stage-web.ocgtest.uk/";

  await page.goto(baseURL, { waitUntil: "networkidle" });

  console.log(
    "Completa el flujo de autenticación manual si es necesario. Esperando hasta 5 minutos...",
  );

  try {
    await page.waitForSelector('h2:has-text("Top Films")', {
      timeout: 300000,
    });
  } catch (error) {
    console.log(
      "No se detectó el selector 'Top Films' en 5 minutos. Completa manualmente el login en el navegador y presiona Enter cuando todo esté listo.",
    );
    await new Promise<void>((resolve) => {
      process.stdin.resume();
      process.stdin.once("data", () => {
        process.stdin.pause();
        resolve();
      });
    });
  }

  await context.storageState({ path: AUTH_STATE_PATH });
  await browser.close();

  console.log("Estado de autenticación guardado en:", AUTH_STATE_PATH);
}

export default async function globalSetup(config: FullConfig): Promise<void> {
  const forceRenew = process.env.FORCE_AUTH_RENEW === "true";

  if (forceRenew || !isAuthStateValid(AUTH_STATE_PATH)) {
    await generateAuthState();
    return;
  }

  console.log("Reutilizando el estado de auth existente:", AUTH_STATE_PATH);
}
