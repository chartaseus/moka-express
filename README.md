# moka-express

A server built using Express to run Moka, a small wiki engine contained in a single file. Moka is made by m15o, originally hosted at [moka.pub](https://moka.pub). I made this server so I can host it myself. You can remix this project to have your own server to run Moka.

# Setup Instruction

Open the `.env` file and add your own secret variables:

* Variable name: `SECRET`, Value: I recommend to generate a random long string as the value. This will be used to generate session data. If you change this value, it will invalidate all existing sessions (aka log you out everywhere). [Learn more](https://expressjs.com/en/resources/middleware/session.html#secret)
* Variable name: `PASSWORD`, Value: a password of your choosing. You will enter this to the login form in order to publish your edits in the Moka editor.

To learn how to use Moka, read the [manual](https://moka.pub/manual).

## Your Project

On the front-end,

- Edit `views/index.html` to change the content of the webpage
- `public/client.js` is the javacript that runs when you load the webpage
- `public/style.css` is the styles for `views/index.html`
- Drag in `assets`, like images or music, to add them to your project

On the back-end,

- your app starts at `server.js`
- add frameworks and packages in `package.json`
- safely store app secrets in `.env` (nobody can see this but you and people you invite)

Click `Show` in the header to see your app live. Updates to your code will instantly deploy.

## Made by [Glitch](https://glitch.com/)

**Glitch** is the friendly community where you'll build the app of your dreams. Glitch lets you instantly create, remix, edit, and host an app, bot or site, and you can invite collaborators or helpers to simultaneously edit code with you.

Find out more [about Glitch](https://glitch.com/about).

( ᵔ ᴥ ᵔ )
