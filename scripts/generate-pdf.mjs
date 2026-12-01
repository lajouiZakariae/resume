import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

process.env.PUPPETEER_CACHE_DIR ??= resolve(".puppeteer-cache");
const { default: puppeteer } = await import("puppeteer");

const baseUrl = process.env.RESUME_BASE_URL ?? "http://localhost:3000";
const port = new URL(baseUrl).port || "3000";
let server;
let browser;

async function isServerReady() {
  try {
    const response = await fetch(`${baseUrl}/en`);
    return response.ok;
  } catch {
    return false;
  }
}

try {
  if (!(await isServerReady())) {
    server = spawn(
      process.execPath,
      ["node_modules/next/dist/bin/next", "dev", "--port", port],
      { stdio: "inherit", windowsHide: true },
    );

    let ready = false;
    for (let attempt = 0; attempt < 90; attempt += 1) {
      if (server.exitCode !== null) {
        throw new Error(
          "Next.js exited before the resume site became available.",
        );
      }
      if (await isServerReady()) {
        ready = true;
        break;
      }
      await delay(1000);
    }

    if (!ready) {
      throw new Error(`Timed out waiting for Next.js at ${baseUrl}.`);
    }
  }

  await mkdir("resume", { recursive: true });
  const edgePath =
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
  browser = await puppeteer.launch({
    headless: true,
    ...(process.env.PUPPETEER_EXECUTABLE_PATH
      ? { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH }
      : existsSync(edgePath)
        ? { executablePath: edgePath }
        : {}),
  });
  const page = await browser.newPage();

  for (const language of ["fr", "en"]) {
    await page.goto(`${baseUrl}/${language}`, { waitUntil: "networkidle0" });
    await page.pdf({
      path: `resume/zakariae-lajoui-resume-${language}.pdf`,
      format: "A4",
      preferCSSPageSize: true,
      printBackground: true,
    });
    console.log(`Created resume/zakariae-lajoui-resume-${language}.pdf`);
  }
} finally {
  await browser?.close();
  if (server && server.exitCode === null) {
    server.kill();
  }
}
