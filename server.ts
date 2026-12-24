import express, { type Express } from "express";

const app: Express = express();

app.get("/", (req, res) => res.sendFile(`${__dirname}/views/moka.html`));

app.listen(process.env.PORT, () => {
  console.log(`Your app is listening on port ${process.env.PORT}`);
});
