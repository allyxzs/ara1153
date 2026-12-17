
import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { demo, grafico, plan } from "./apoio.ts";
import { PAGINA } from "./pagina.ts";
const PORTA = 11530;
const cmd = process.argv[2] || "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1153 1.0.0");
else if (cmd === "demo") console.log(JSON.stringify(demo()));
else if (cmd === "support") {
  const data = JSON.parse(readFileSync(process.argv[3] || "exemplo/apoio.json", "utf8"));
  console.log(JSON.stringify(plan(data.tasks || [])));
} else if (cmd === "grafico") {
  if (process.argv[3]) writeFileSync(process.argv[3], grafico()); else process.stdout.write(grafico());
} else if (cmd === "serve") {
  createServer((req, res) => {
    if (req.url === "/api/health") { res.writeHead(200, {"Content-Type": "application/json"}); res.end(JSON.stringify({ ok: true, agente: "ara1153", porta: PORTA })); }
    else if (req.url === "/api/demo") { res.writeHead(200, {"Content-Type": "application/json"}); res.end(JSON.stringify(demo())); }
    else if (req.url === "/api/support" && req.method === "POST") {
      let body = ""; req.on("data", (c) => body += c);
      req.on("end", () => { res.writeHead(200, {"Content-Type": "application/json"});
        try { res.end(JSON.stringify(plan(JSON.parse(body).tasks || []))); }
        catch { res.writeHead(400); res.end(JSON.stringify({ error: "invalid json" })); } });
    } else { res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"}); res.end(PAGINA); }
  }).listen(PORTA, "127.0.0.1", () => console.log("ARA 1153 at http://127.0.0.1:" + PORTA));
} else console.log("Usage: ara1153 [demo|support <file>|grafico [file]|serve|--version]");
