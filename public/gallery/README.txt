MOROCCO WITH IMAD — GALLERY PHOTOS

How to add a photo:
1. Upload the image into this folder (public/gallery) using GitHub → Add file → Upload files.
2. Open gallery.json and add one object for each photo inside the square brackets.
3. Use the exact uploaded filename in the src value.

Example:
[
  {
    "src": "/gallery/marrakech.jpg",
    "alt": "A view of Marrakech",
    "caption": "Marrakech"
  },
  {
    "src": "/gallery/atlas-mountains.jpg",
    "alt": "The Atlas Mountains",
    "caption": "Atlas Mountains"
  }
]

If gallery.json already contains photos, add a comma after the previous object's closing brace before adding the next object. Keep the square brackets. Save by committing the changes to the main branch. Cloudflare Pages will publish the update automatically.

Recommended: JPG, PNG or WebP; use short filenames in English. Do not upload very large originals; resize photos to around 1600 px wide and compress them before uploading.
