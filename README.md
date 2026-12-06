# Anjali Birthday Website 🎂

A responsive birthday greeting built with plain HTML, CSS, and JavaScript. It has a birthday surprise, animated details, a meme gallery, and a custom browser-tab icon.

## Run locally

Open `index.html` in a browser. Keep the image files in the same folder as `index.html`; the page references them by filename.

## Publish with GitHub Pages

1. Create a GitHub repository named `anjali-birthday-website`.
2. Upload the contents of this project folder to the repository root, including `index.html`, `style.css`, `script.js`, `favicon.svg`, and all image files.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/(root)`, then save.
6. After GitHub Pages finishes publishing, open the URL shown in the Pages settings: `https://SHIVAMcode584.github.io/anjali-birthday-website/`.

Alternatively, from this folder, initialize and push the project with Git:

```sh
git init
git add .
git commit -m "Create Anjali birthday website"
git branch -M main
git remote add origin https://github.com/SHIVAMcode584/anjali-birthday-website.git
git push -u origin main
```

## Personalize it

- Change the sign-off and birthday message in `index.html`.
- Update the colors and layout in `style.css`.
- The date badge uses the visitor's local day and month with 2008 as the year; change the `birthdayDate` line in `script.js` if needed.
