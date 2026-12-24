import express, { type Express } from "express";
import multer from "multer";

const app: Express = express();
const upload = multer();

app.use(express.urlencoded());

app.get("/", (req, res) => res.sendFile(`${__dirname}/views/moka.html`));

app.post("/", upload.none(), async (req, res) => {
  const path = Bun.file(`${__dirname}/views/moka.html`);
  try {
    await Bun.write(path, req.body.file);
    console.log("New edits have been saved");
    res.end();
  } catch {
    console.log("Error writing file");
    res.status(500).end();
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Your app is listening on port ${process.env.PORT}`);
});
