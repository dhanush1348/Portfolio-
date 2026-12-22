# Dhanush Reddy — portfolio

    npm install
    npm run dev      # local preview
    npm run build    # production files in dist/

## Change the text
Everything is in `src/content/portfolio.js`.

## Artwork
The character and background load from Cloudinary. If a character image cannot
load, the stylised photo in `public/art/` appears instead. To use the photo
version on purpose, edit `art` at the bottom of `src/content/portfolio.js`.
To host the city background yourself, save it as `public/art/hero-background.jpg`
and prepend `'art/hero-background.jpg'` to `art.background`.

## Still to add
Repository links for three projects (`repo:` in the content file).

The Quality Control section is a simulation on made-up data.
