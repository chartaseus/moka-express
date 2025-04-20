// server.js
// where your node app starts

const express = require("express");
const app = express();

// file upload
const multer = require("multer");
const upload = multer();
const fs = require("fs");

// authentication
const session = require("express-session");
const FileStore = require("session-file-store")(session);
const fileStoreOptions = {
  // saves session data to .data directory so they're private and not copied over on remixes
  path: __dirname + "/.data/sessions",
};
const store = new FileStore(fileStoreOptions);

// http://expressjs.com/en/starter/static-files.html
// app.use(express.static(__dirname + "/public"));

app.set("trust proxy", 4);
app.use(
  session({
    secret: process.env.SECRET,
    cookie: {
      maxAge: 7 * 24 * 60 * 60 * 1000, // logged in for 7 days
      secure: true,
    },
    saveUninitialized: false,
    resave: false,
    store,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => res.sendFile(__dirname + "/views/moka.html"));

app.get("/login", (req, res) => {
  if (req.session.authenticated) {
    return res.redirect("/");
  }

  res.sendFile(__dirname + "/views/login.html");
});

app.post("/login", (req, res, next) => {
  const { password } = req.body;

  req.session.regenerate((err) => {
    if (err) {
      next(err);
    }

    if (password === process.env.PASSWORD) {
      req.session.authenticated = true;
    }

    req.session.save((saveErr) => {
      if (saveErr) {
        return next(saveErr);
      }

      return res.redirect("/");
    });
  });
});

app.post("/", checkAuth, upload.none(), (req, res) => {
  const writable = fs.createWriteStream(__dirname + "/views/moka.html");
  try {
    writable.write(req.body.file);
    writable.end(() => console.log("New edits saved!"));
    res.end();
  } catch (error) {
    console.log("Error writing file");
    res.status(500).end();
  }
});

function checkAuth(req, res, next) {
  if (req.session.authenticated) {
    return next();
  } else {
    res.status(401).send("unauthenticated");
  }
}

const listener = app.listen(process.env.PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
