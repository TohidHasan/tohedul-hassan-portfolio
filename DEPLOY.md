# Publish on Vercel

## 1. Push the code to GitHub

```powershell
gh auth login
gh repo create portfolio --public --source . --remote origin --push
```

The first command opens your browser to sign in to GitHub. Choose GitHub.com, then HTTPS.
The second creates `github.com/TohidHasan/portfolio` and uploads the code.

## 2. Import it into Vercel

1. Go to https://vercel.com/signup and choose **Continue with GitHub**. The Hobby plan is free for personal, non-commercial sites.
2. On the dashboard, choose **Add New**, then **Project**.
3. Find `portfolio` and choose **Import**. If it is not listed, use the link there to give Vercel access to the repository.
4. Leave the settings alone. Vercel detects Vite and fills them in:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Environment variables: none needed
5. Choose **Deploy**.

The project name decides your free address, such as `your-project-name.vercel.app`. If the name is taken, Vercel adds a suffix. You can change it under **Settings > Domains**.

## 3. Publish changes

Every push to `main` goes live automatically:

```powershell
git add .
git commit -m "Update experience"
git push
```

Pushing any other branch creates a private preview link, so you can check a change first.

## 4. Add your own domain (optional)

Buy a domain from any registrar, then open **Settings > Domains** in the Vercel project and add it. Vercel shows the DNS records to copy to your registrar, and sets up HTTPS for you.

After the domain changes, redeploy once so link previews use the new address.

## If something goes wrong

- **Build failed:** open the deployment and read the build log. Run `npm run build` locally to see the same error.
- **Old link preview on LinkedIn:** paste your address into https://www.linkedin.com/post-inspector/ to refresh it.
