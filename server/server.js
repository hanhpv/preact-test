import express from "express";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const templatesDir = path.join(rootDir, "templates");
const distDir = path.join(rootDir, "dist");

const app = express();
const port = process.env.PORT || 3000;
const host = process.env.HOST || "127.0.0.1";

app.use("/assets", express.static(path.join(distDir, "assets")));

async function renderTemplate(templateName, appRoot) {
  const templatePath = path.join(templatesDir, templateName);
  const template = await readFile(templatePath, "utf8");
  return template.replace("<!-- APP_ROOT -->", appRoot);
}

app.get("/", async (_req, res, next) => {
  try {
    const html = await renderTemplate("index.html", '<div id="app"></div>');
    res.type("html").send(html);
  } catch (error) {
    next(error);
  }
});

app.get("/users", async (_req, res, next) => {
  try {
    const html = await renderTemplate("users.html", '<div id="app"></div>');
    res.type("html").send(html);
  } catch (error) {
    next(error);
  }
});

app.get("/users/:id/edit", async (req, res, next) => {
  try {
    const html = await renderTemplate(
      "user_edit.html",
      `<div id="app" data-user-id="${req.params.id}"></div>`
    );
    res.type("html").send(html);
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).send("Internal Server Error");
});

app.listen(port, host, () => {
  console.log(`Server running at http://${host}:${port}`);
});
