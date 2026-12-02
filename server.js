const http = require("http");
const port = process.env.PORT || 8080;
const name = process.env.SAMPLE_NAME || "sample";
http.createServer((req, res) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", () => {
    console.log(JSON.stringify({ at: new Date().toISOString(), name, method: req.method, path: req.url, body: body.slice(0, 500) }));
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true, name, method: req.method, path: req.url }));
  });
}).listen(port, () => console.log(`${name} listening on :${port}`));
