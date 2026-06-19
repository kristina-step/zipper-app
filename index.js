import express from "express";
import zlib from "zlib";

const app = express();

app.use(express.raw({
  type: "*/*",
  limit: "10mb"
}));

app.get("/login", (req, res) => {
  res.type("text/plain");
  res.send("kristina_step_");
});

app.post("/zipper", (req, res) => {
  const input = Buffer.isBuffer(req.body) ? req.body : Buffer.from("");
  zlib.gzip(input, (err, result) => {
    if (err) return res.status(500).end();
    res.setHeader("Content-Type", "application/octet-stream");
    res.end(result);
  });
});

app.listen(process.env.PORT || 3000);
