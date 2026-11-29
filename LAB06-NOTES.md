# Lab 06 Fullstack Prints React Part 1

Run `npm install`, then `npm run dev` and open port 3000 in Codespaces. `npm start` also runs the app. No backend or MongoDB connection is used.

## Completed requirements

- Header and product cards using the supplied local JSON and Tachyons styling.
- Ten products per page using useState and useEffect.
- A shared handlePage function for Next and Previous, with bounds checks.
- Previous disabled on the first page and Next disabled at the final page, including a partial final page.
- Tag search above the gallery. Matches partial tag text case-insensitively, trims surrounding whitespace, searches the whole dataset, resets pagination, and restores all products when cleared.
- Product detail route /product/:id, tags, image, artist, likes, and a return link.
- Friendly missing-product and missing-page states.
- Real buttons, search label, descriptive image alternatives, and responsive card widths.

## Verification

`npm test -- --run --threads false` passes nine tests covering pagination boundaries, filtered pagination, clearing searches, empty results, navigation, and missing routes.

`npm run build` succeeds. The supplied Tachyons stylesheet produces a legacy CSS zoom warning; embedding the supplied full product JSON produces a bundle-size advisory. Neither blocks the build.

Create a pull request to the instructor repository and submit the PR URL in Canvas, following the current Canvas instructions rather than the README's older Replit submission paragraph.
