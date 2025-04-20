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
  path: __dirname + "/.data/sessions", // saves session data to .data directory so they're private and not copied over on remixes
};
const store = new FileStore(fileStoreOptions);

// http://expressjs.com/en/starter/static-files.html
app.use(express.static(__dirname + "/public"));

app.set("trust proxy", 4); // trust my IP
app.use(
  session({
    secret: process.env.SECRET,
    cookie: { maxAge: 86400 * 1000, secure: true },
    saveUninitialized: false,
    resave: false,
    store,
  })
);

app.get("/login", (req, res) => {
  if (req.session.authenticated) {
    return res.redirect("/");
  }

  res.sendFile(__dirname + "/auth/login.html")
});

// somehow needs these two functions to parse username & password from pintu.html
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.post("/masuk", (req, res, next) => {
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
  console.log("creating writable");
  const writable = fs.createWriteStream(__dirname + "/public/index.html");
  try {
    // this error is called asynchronously, couldn't make this work yet
    // it prints to console but can't send response
    // writable.on("error", (error) => {
    //   console.log("writable error event emitted");
    //   res.status(500).end();
    // });

    console.log("writing...");
    writable.write(req.body.file);
    writable.end(() => console.log("done!"));
    res.end();
  } catch (error) {
    // only catching synchronous errors for now
    console.log("oopsie!");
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
