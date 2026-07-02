# Deployment Guide - Riya Shringar Store

This guide outlines how to build and deploy the **Riya Shringar** web application. Since this is a static single-page React app powered by Vite, it is extremely easy to deploy to various modern cloud hosting providers.

---

## 1. Local Production Build

Before deploying to any provider, you should always test the production build locally to ensure everything compiles correctly.

### Build Step
Run the build script to compile the TypeScript/JavaScript, bundle styles, and optimize assets. The built files will be located in the `dist/` directory:
```bash
npm run build
```

### Preview Step
To test how the production build behaves locally before uploading it, use the preview command:
```bash
npm run preview
```
This starts a local server serving the `dist/` directory (typically at `http://localhost:4173`). Open the URL in your browser to verify the app works as expected.

---

## 2. Recommended Deployment Methods

Choose one of the following hosting solutions based on your preference.

### Option A: Vercel (Recommended & Easiest)

Vercel is the creator of Next.js and has first-class support for Vite projects.

#### Via GitHub/GitLab Integration (Automatic Builds):
1. Push your code to a GitHub, GitLab, or Bitbucket repository.
2. Go to the [Vercel Dashboard](https://vercel.com/dashboard) and log in.
3. Click **Add New** > **Project**.
4. Import your repository.
5. Vercel will automatically detect **Vite** as the framework preset and configure the correct build settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click **Deploy**. Vercel will build and host your project on a free `*.vercel.app` domain (or a custom domain if you connect one). Future pushes to your default branch will trigger automatic deployments.

#### Via Vercel CLI:
If you want to deploy directly from your local terminal without linking a Git repository:
```bash
# Install Vercel CLI globally (if you haven't already)
npm install -g vercel

# Run the deployment command in the project directory
vercel
```
Follow the interactive prompts to log in, link the project, and deploy.

---

### Option B: Netlify

Netlify is another excellent platform for hosting static frontends.

#### Via Netlify Git Integration:
1. Push your code to your Git repository.
2. Log in to [Netlify](https://www.netlify.com/).
3. Click **Add new site** > **Import an existing project**.
4. Select your Git provider and choose the repository.
5. In the build settings, verify:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click **Deploy site**.

#### Via Netlify CLI:
```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Run build to generate the static files
npm run build

# Deploy the 'dist' directory
netlify deploy --dir=dist
```

---

### Option C: Firebase Hosting

Firebase Hosting provides fast and secure hosting for your web app, with integration into the rest of the Firebase ecosystem.

1. Install the Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```
2. Log in to Firebase:
   ```bash
   firebase login
   ```
3. Initialize the project:
   ```bash
   firebase init hosting
   ```
   *Prompts configuration:*
   - **Project Setup**: Associate this directory with a Firebase Project.
   - **Public Directory**: Set this to **`dist`** (Vite builds into `dist`, not `public`).
   - **Configure as a single-page app**: Select **`Yes`** (important for React client-side routing).
   - **Set up automatic builds and deploys with GitHub**: Select `Yes`/`No` depending on your workflow.
4. Deploy the site:
   ```bash
   # Build the project first
   npm run build
   
   # Deploy to Firebase Hosting
   firebase deploy --only hosting
   ```

---

### Option D: GitHub Pages

GitHub Pages is a great free hosting option if your repository is public.

1. **Configure Vite Base Path**:
   If your project is hosted at `https://<username>.github.io/<repo-name>/`, you must update the `base` property in `vite.config.js`:
   ```javascript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'
   import tailwindcss from '@tailwindcss/vite'

   export default defineConfig({
     plugins: [react(), tailwindcss()],
     base: '/<repo-name>/', // Replace with your repository name
   })
   ```
2. Install the `gh-pages` helper package:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add deploy scripts to your `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
4. Run the deploy script:
   ```bash
   npm run deploy
   ```
5. In your GitHub Repository, go to **Settings** > **Pages** and ensure the source branch is set to `gh-pages`.

---

### Option E: Custom Web Server (Nginx, Apache, etc.)

If you have a custom virtual private server (VPS) running Nginx, you can serve the static files from `dist` easily.

#### Sample Nginx Configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        root /var/www/riya-shringar/dist;
        index index.html index.htm;
        try_files $uri $uri/ /index.html;
    }
}
```
*Note: The `try_files` directive is critical for single-page React apps. It ensures that any client-side routes fallback to `index.html` instead of giving a 404 error.*

---

## 3. Important Considerations for this App

- **Local Storage State Persistence**: This application uses `localStorage` to save catalog edits (added products, deleted products, liked products). When you deploy, the site starts with the default predefined inventory products. Any edits made on the `/admin` dashboard will persist only in that specific browser's local storage.
- **Static Assets / Images**: Make sure that any custom images uploaded or added to the `public/` directory (like `/images/kundan_jhumka_1780422022685.png`) are committed to Git so they are correctly built and served by the hosting platform.
