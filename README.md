### ⚠️ Update - December 24, 2026

This project used to run on Glitch (RIP 🥀). I have now rewritten it completely to use Bun and Express 5. You can always start your own moka on [moka.pub](https://moka.pub), but you can fork this repo and use my server code if you want to self-host it. I personally host it on Railway now.

The core app that is moka (the file `moka.html`) itself can be used offline on the browser. Just open your browser, then `Ctrl/Cmd + O` and open `moka.html`. There's info on what moka is and where to find the user manual in the original readme below.

### Instructions to run this server on localhost

> [!IMPORTANT]
> This project runs on Bun (1.5.0 at the time this readme is written). You need to have Bun installed on your machine.

1. Install the dependencies: `bun install`
1. Duplicate `.env.example` and rename it to `.env`. Then follow the [setup instruction](#setup-instruction) below. Leave the `PORT` variable at 3000.
1. Now you can run `bun run server.ts` to start the server. In terminal, you should see "Your app is listening on port 3000".
1. Open http://localhost:3000
1. Click **login** to go to the login page. Enter your password.
1. Make some edits and click **publish**. If you're authenticated, you should see a pop-up alert that said "published" indicating that your changes have been saved to moka. If you're not logged in, you will still see the edit button on every page and enter the edit mode. But when you hit **publish**, it will be rejected because the request is not authenticated.

---
---
---

# moka-express

A server built using Express to run Moka, a small wiki engine contained in a single file. Moka is made by m15o, originally hosted at [moka.pub](https://moka.pub). I made this server so I can host it myself. You can [fork this repo](https://github.com/chartaseus/moka-express) to have your own server to run Moka.

## Setup instruction

Open the `.env` file and add your own secret variables:

- Variable name: `SECRET`, value: I recommend to generate a random long string as the value. Open a REPL and enter `require('crypto').randomBytes(32).toString('base64');` or use an online tool such as [this](https://www.w3schools.com/tools/tool_token_generator.php) to generate a minimum of 32 bytes of secure token. This will be used to generate session data. If you change this value, it will invalidate all existing sessions (a.k.a log you out everywhere). [Learn more](https://expressjs.com/en/resources/middleware/session.html#secret)
- Variable name: `PASSWORD_HASH`, value: the **hash** of a password of your choosing. You will need to log in with a password in order to publish your edits to moka. We need to match this password with a value stored in the server to know if your password is correct, but we won't store the plain password in the `.env`, for extra security (in case it ever got committed to the repo or something). That's why we will match the hash instead. The simplest way to generate the hash of your password is using an online tool such as [this](https://www.w3schools.com/tools/tool_bcrypt.php). When storing the hash value in the `.env`, be sure to precede all  `$` with a forward slash `\`, for example: `\$2a\$10\$y1...` otherwise it wouldn't be read correctly.

Once you set them up, you should see the welcome page in the preview. To learn how to use Moka, read the [manual](https://moka.pub/manual).

## This is a WIP 🙈

- If the login link redirects you to the home page of your site (or seems to do nothing), it means you're already logged in. Ideally, I need to make this clearer.

Last updated: December 24, 2026
