# Environment and secret setup (Backend)

This file explains how to replace the placeholder values in `.env.example` and keep secrets safe.

1) Never commit your `.env` file.
   - The repository already contains `.gitignore` with `.env` listed. Keep it there.

2) Creating Razorpay test keys
   - Sign up / log in at https://dashboard.razorpay.com
   - In the dashboard, go to Settings → API Keys (or Developers → API Keys).
   - Create a new key pair in "Test" mode. Razorpay will show a Key ID and Key Secret.
   - Copy them into your local `.env` as `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`.

   Example (do NOT paste real keys into the repo):
   RAZORPAY_KEY_ID=rzp_test_yourkeyid
   RAZORPAY_KEY_SECRET=rzp_test_yoursecret

3) Mail provider (testing options)
   - Mailtrap (recommended for testing):
     - Sign up at https://mailtrap.io
     - Create an inbox, copy the SMTP credentials and put them into `MAIL_USER` and `MAIL_PASS`.

   - Gmail (less recommended for automated apps):
     - If you use a personal Gmail address, enable 2FA and create an App Password (https://support.google.com/accounts/answer/185833)
     - Use the app password (16-character) as `MAIL_PASS` and your gmail address as `MAIL_USER`.

4) Rotating or revoking leaked keys
   - If any secret was committed or leaked, go to the provider (Razorpay, Mailtrap, Google) and revoke/rotate keys immediately.

5) Optional: remove secrets from git history (if you previously committed them)
   - Use `git filter-repo` or the BFG Repo-Cleaner to remove the `.env` content from history, then rotate the keys.

6) Quick local setup
   - Copy the example file and edit values:

     cp .env.example .env

   - (Windows PowerShell) use:

     Copy-Item .env.example .env

   - Start the server as usual (check `package.json` scripts):

     npm install; npm start

If you want, I can generate a new Razorpay test key pair for you — but I can't create or rotate real account secrets from here. Instead, follow step 2 to create them quickly, or tell me if you'd like me to draft example values you can paste into `.env` for local testing.
