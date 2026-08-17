const http = require("node:http");

const port = Number(process.env.PORT) || 3000;
const host = "0.0.0.0";

const html = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Práctica de Entrega Continua con Node.js y Docker" />
    <title>Hola Mundo | Entrega Continua</title>
    <style>
      :root {
        color-scheme: dark;
        font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background: #020617;
        color: #e2e8f0;
      }

      * { box-sizing: border-box; }

      body {
        min-height: 100vh;
        margin: 0;
        display: grid;
        place-items: center;
        padding: 24px;
        background: radial-gradient(circle at top, #1d4ed8 0%, #0f172a 45%, #020617 100%);
      }

      main {
        width: min(720px, 100%);
        padding: 48px;
        border: 1px solid rgba(148, 163, 184, 0.25);
        border-radius: 24px;
        background: rgba(15, 23, 42, 0.88);
        box-shadow: 0 24px 80px rgba(2, 6, 23, 0.6);
      }

      .badge {
        display: inline-block;
        margin-bottom: 18px;
        padding: 8px 14px;
        border-radius: 999px;
        background: rgba(59, 130, 246, 0.18);
        color: #bfdbfe;
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      h1 {
        margin: 0;
        color: #f8fafc;
        font-size: clamp(3rem, 10vw, 5.5rem);
        line-height: 0.95;
      }

      h2 {
        margin: 18px 0 30px;
        color: #93c5fd;
        font-size: clamp(1.25rem, 4vw, 2rem);
      }

      dl {
        display: grid;
        grid-template-columns: max-content 1fr;
        gap: 12px 20px;
        margin: 0 0 30px;
      }

      dt { color: #94a3b8; }
      dd { margin: 0; font-weight: 650; }

      .status {
        margin: 0;
        padding: 18px;
        border-left: 4px solid #22c55e;
        border-radius: 12px;
        background: rgba(34, 197, 94, 0.1);
        color: #bbf7d0;
      }

      @media (max-width: 560px) {
        main { padding: 32px 24px; }
        dl { grid-template-columns: 1fr; gap: 4px; }
        dd { margin-bottom: 10px; }
      }
    </style>
  </head>
  <body>
    <main>
      <span class="badge">Electiva II</span>
      <h1>Hola Mundo</h1>
      <h2>Práctica de Entrega Continua</h2>

      <dl>
        <dt>Estudiante</dt>
        <dd>César Enmanuel Ogando Perdomo</dd>

        <dt>Tecnologías</dt>
        <dd>Node.js y Docker</dd>
      </dl>

      <p class="status">La aplicación se está ejecutando correctamente.</p>
    </main>
  </body>
</html>`;

const server = http.createServer((request, response) => {
  if (request.method === "GET" && request.url === "/") {
    response.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store"
    });
    response.end(html);
    return;
  }

  if (request.method === "GET" && request.url === "/health") {
    response.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    });
    response.end(JSON.stringify({
      status: "ok",
      application: "practica-entrega-continua"
    }));
    return;
  }

  response.writeHead(404, {
    "Content-Type": "application/json; charset=utf-8"
  });
  response.end(JSON.stringify({
    status: "error",
    message: "Ruta no encontrada"
  }));
});

server.listen(port, host, () => {
  console.log(`Aplicación disponible en http://localhost:${port}`);
});

const shutdown = () => {
  console.log("Cerrando la aplicación...");
  server.close(() => process.exit(0));
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
