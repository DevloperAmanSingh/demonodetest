const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  const xForwardedFor = req.headers["x-forwarded-for"];
  const clientIp = Array.isArray(xForwardedFor)
    ? xForwardedFor[0]
    : (xForwardedFor || "").split(",")[0].trim() || req.socket.remoteAddress;
  const requestLog = {
    timestamp: new Date().toISOString(),
    ip: clientIp,
    method: req.method,
    url: req.url,
    httpVersion: req.httpVersion,
    headers: req.headers,
    socket: {
      remoteAddress: req.socket.remoteAddress,
      remotePort: req.socket.remotePort,
      localAddress: req.socket.localAddress,
      localPort: req.socket.localPort
    }
  };
  console.log(JSON.stringify(requestLog));

  if (req.url === "/health" && req.method === "GET") {
    const body = JSON.stringify({ status: "ok" });
    res.writeHead(200, {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(body)
    });
    res.end(body);
    return;
  }

  if (req.url === "/" && req.method === "GET") {
    const body = "Hello from sample Node.js backend";
    res.writeHead(200, {
      "Content-Type": "text/plain",
      "Content-Length": Buffer.byteLength(body)
    });
    res.end(body);
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not Found" }));
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
