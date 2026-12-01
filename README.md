# NEXT TOPPER — Educational Notes Website

A responsive static website for Class 9 and Class 10 study notes.

## Files
- `index.html` — website structure
- `styles.css` — blue-and-white responsive design
- `resources.js` — notes/PDF catalogue (edit this to add resources)
- `script.js` — search, filters and mobile menu
- `pdfs/` — place your PDF files here

## Preview on your computer
Open `index.html` in a web browser. For a local development server, you can use VS Code's Live Server extension.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload all files and folders from this project (keep the folder structure).
3. Open repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the deployment to finish. GitHub will show your published website URL in Settings → Pages.

## Add your own PDF notes
1. Put the PDF in the `pdfs` folder. Use a simple filename, e.g. `class-9-motion-notes.pdf`.
2. Open `resources.js`.
3. Add an object inside the `resources` array, for example:

```js
{
  class: "9",
  subject: "Science",
  title: "Motion — Chapter Notes",
  description: "Your original notes on motion.",
  file: "pdfs/class-9-motion-notes.pdf",
  available: true,
  type: "PDF"
}
```

Use one of these subject names exactly: `Science`, `Mathematics`, `Social Science`, `English`.
Use class `"9"` or `"10"`.

## Important before publishing
- Replace or expand the sample notes with your own original or properly licensed material. Do not upload copyrighted coaching PDFs, textbook scans, teacher notes or other people's material without permission.
- The sample Electricity PDF is a short original starter resource, not a complete syllabus guide.
- This is a static website: it does not have an admin dashboard or upload form. Add PDFs by uploading files to your repository and editing `resources.js`.
- Do not add AdSense code until the site is eligible and approved. Approval is not guaranteed.
- Check the current GitHub Pages terms and usage limits before using it for an ad-supported/commercial website. GitHub Pages has restrictions on using the service primarily as free hosting for an online business or commercial site. If your main purpose is advertising revenue, choose a host whose current terms permit that use.
- AdSense applicants must be at least 18. If you are under 18, a parent or guardian must apply using their own account and take responsibility for it.
