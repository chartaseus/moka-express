# moka-express

A server built using Express to run Moka, a small wiki engine contained in a single file. Moka is made by m15o, originally hosted at [moka.pub](https://moka.pub). I made this server so I can host it myself. You can [remix the template](https://glitch.com/edit/#!/remix/moka-express) to have your own server to run Moka.

## Setup instruction

Open the `.env` file and add your own secret variables:

- Variable name: `SECRET`, value: I recommend to generate a random long string as the value. This will be used to generate session data. If you change this value, it will invalidate all existing sessions (aka log you out everywhere). [Learn more](https://expressjs.com/en/resources/middleware/session.html#secret)
- Variable name: `PASSWORD`, value: a password of your choosing. You will enter this to the login form in order to publish your edits in the Moka editor.

Once you set them up, you should see the welcome page in the preview. To learn how to use Moka, read the [manual](https://moka.pub/manual).

## This is a WIP 🙈

- I don't have a logout mechanism yet. Right now if you want to log out you can clear your site's cookies on your browser.
- If the login link redirects you to the home page of your site (or seems to do nothing), it means you're already logged in. Ideally, I need to make this clearer.

Last updated: April 20, 2025
