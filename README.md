### ⚠️ Update - November 20, 2025

This project used to run on Glitch (RIP 🥀). I archived this here in case someone finds it useful. I've made a few update to get it working on localhost on my machine, but since I don't have any place to host it online (and the dependencies, catering to Glitch's spec, are outdated) I don't use this code anymore. You can always start your own moka on [moka.pub](https://moka.pub), but you can use my server code if you want to self-host it.

I have since made a Val Town project (a "val") with the same functionalities as this server. Check it out [here](https://parchment.val.run). I've also made [a template you can remix](https://www.val.town/x/foliage/mokaServer) and run on your own Val Town account.

The core app that is moka (the file `moka.html`) itself can be used offline on the browser. Just open your browser, then `Ctrl/Cmd + O` and open `moka.html`. There's info on what moka is and where to find the user manual in the original readme below.

### Instructions to run this server on localhost

> [!IMPORTANT]
> 1. This project runs on Node JS 16.
> 
>     If you installed Node with `nvm`, run `nvm ls` to see which versions you have installed. The version in use will be marked with an arrow. If Node 16 already exists, run `nvm use 16` and you're good to go. If you don't already have Node 16, run `nvm install 16` before `nvm use 16` to use Node 16. You can run `nvm ls` again, or `node -v`, to make sure you're using the desired Node version.
> 1. I was able to use the file-system-based `session-file-store` to store session data because Glitch provided a **private** `.data` folder in the file system. You will have to choose another store if you're planning to host it online. See the[`express-session` documentation](https://expressjs.com/en/resources/middleware/session.html#compatible-session-stores) to find a session store that suits your setup.

1. Install the dependencies: `npm install`
1. Duplicate `.env.example` and rename it to `.env`. Then follow the [setup instruction](#setup-instruction) below. Leave the `PORT` variable at 3000.
1. Now you can run `npm start` to start the server. In terminal, you should see "Your app is listening on port 3000".
1. Open http://localhost:3000
1. Click **login** to go to the login page. Enter your password.
1. Make some edits and click **publish**. If you're authenticated, you should see a pop up alert that said "Published!" indicating that your changes have been saved to moka. If you're not logged in, you will still see the edit button on every page and enter the edit mode. But when you hit **publish**, it will be rejected because the request is not authenticated.

---
---
---

# moka-express

A server built using Express to run Moka, a small wiki engine contained in a single file. Moka is made by m15o, originally hosted at [moka.pub](https://moka.pub). I made this server so I can host it myself. You can [remix the template](https://glitch.com/edit/#!/remix/moka-express) to have your own server to run Moka.

## Setup instruction

Open the `.env` file and add your own secret variables:

- Variable name: `SECRET`, value: I recommend to generate a random long string as the value. This will be used to generate session data. If you change this value, it will invalidate all existing sessions (a.k.a log you out everywhere). [Learn more](https://expressjs.com/en/resources/middleware/session.html#secret)
- Variable name: `PASSWORD`, value: a password of your choosing. You will enter this to the login form in order to publish your edits to moka.

Once you set them up, you should see the welcome page in the preview. To learn how to use Moka, read the [manual](https://moka.pub/manual).

## This is a WIP 🙈

- I don't have a logout mechanism yet. Right now if you want to log out you can clear your site's cookies on your browser.
- If the login link redirects you to the home page of your site (or seems to do nothing), it means you're already logged in. Ideally, I need to make this clearer.

Last updated: April 20, 2025
