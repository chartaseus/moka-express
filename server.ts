import bcrypt from "bcryptjs";
import express, {
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import session from "express-session";
import createMemoryStore from "memorystore";
import multer from "multer";

declare module "express-session" {
  interface SessionData {
    authenticated?: boolean;
  }
}

const app: Express = express();
const upload = multer();
const MemoryStore = createMemoryStore(session);
const memoryStoreOptions = {
  checkPeriod: 86400000, // prune expired entries every 24h
};
const store = new MemoryStore(memoryStoreOptions);

app.use(
  session({
    secret: process.env.SECRET as string,
    cookie: (req) => {
      return {
        maxAge: 7 * 24 * 60 * 60 * 1000, // logged in for 7 days
        secure: req.secure || false,
      };
    },
    saveUninitialized: false,
    resave: false,
    store,
  }),
);
app.use(express.urlencoded());

app.get("/", async (req, res) => {
  const mokaInData = `${__dirname}/data/moka.html`;
  const dataExists = await Bun.file(mokaInData).exists();

  if (dataExists) {
    res.sendFile(mokaInData);
  } else {
    res.sendFile(`${__dirname}/views/moka.html`);
  }
});

app.post("/", checkAuth, upload.none(), async (req, res) => {
  const path = Bun.file(`${__dirname}/data/moka.html`);
  try {
    await Bun.write(path, req.body.file);
    console.log("New edits have been saved");
    res.end();
  } catch {
    console.log("Error writing file");
    res.status(500).end();
  }
});

app.get("/login", (req, res) => {
  if (req.session.authenticated) {
    return res.redirect("/");
  }

  res.sendFile(`${__dirname}/views/login.html`);
});

app.post("/login", (req, res, next) => {
  const { password } = req.body;

  req.session.regenerate(async (err) => {
    if (err) return next(err);

    if (typeof password !== "string" || !(await passwordMatches(password))) {
      return res.send("Invalid password");
    }

    req.session.authenticated = true;

    req.session.save((saveErr) => {
      if (saveErr) return next(saveErr);

      return res.redirect("/");
    });
  });
});

app.get("/logout", (req, res, next) => {
  req.session.authenticated = false;
  req.session.save((err) => {
    if (err) next(err);

    req.session.regenerate((err) => {
      if (err) next(err);
      res.redirect("/");
    });
  });
});

function checkAuth(req: Request, res: Response, next: NextFunction) {
  if (req.session.authenticated) {
    return next();
  } else {
    res.status(401).send("unauthenticated");
  }
}

async function passwordMatches(input: string): Promise<boolean> {
  const hash = process.env.PASSWORD_HASH;
  if (!hash) {
    console.error("PASSWORD_HASH is not set");
    return false;
  }
  try {
    return await bcrypt.compare(input, hash);
  } catch (e) {
    console.error("bcrypt compare failed (malformed PASSWORD_HASH?)", e);
    return false;
  }
}

app.listen(process.env.PORT, () => {
  console.log(`Your app is listening on port ${process.env.PORT}`);
});
