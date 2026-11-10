# CILO site — image map (drop-in guide)

Every photo on the site reads from a **fixed path** under
`public/assets/images/cilo/`. **To change a photo, replace the file at the same
path with the same filename** — no code changes.

- Photos are **JPG**, about 1800 px on the long edge (hero: 2200 px), saved at
  roughly 75% quality. Bigger files work but slow the site down.
- Every photo is shown as `cover`: it fills its frame and the edges are
  cropped, so keep the subject near the centre.
- Phone photos must have their rotation baked in (export them, or open and
  re-save) so they do not show sideways.

## Folder structure

```
public/assets/images/cilo/
├── hero/      hero-1 … hero-4.jpg          home page hero (cycles through all four)
├── services/  build-1 … build-4.jpg        /services → Build (cycles)
│              create-1 … create-4.jpg      /services → Create (cycles)
│              grow-1 … grow-4.jpg          /services → Grow (cycles)
├── work/      <project>.jpg                project cover
│              <project>/01.jpg, 02.jpg …   project gallery
├── team/      team-band.jpg                home page team block
│              studio-1 … studio-3.jpg      /team "on set" photos
└── about/     about-1 … about-4.jpg        /about drifting strip; home page
```

## What goes where

| File | Appears on |
|---|---|
| `hero/hero-1…4.jpg` | Home — the large photo beside the headline. The four cross-fade in order. |
| `services/build-1…4.jpg` | /services — pinned photo beside **Build**. `build-1` and `build-3` also appear on /about and home. |
| `services/create-1…4.jpg` | /services — pinned photo beside **Create**. `create-1` is also the first sliding photo on home. |
| `services/grow-1…4.jpg` | /services — pinned photo beside **Grow**, and the /services hero. |
| `work/<project>.jpg` | The project's cover: home "Selected Work", the /work list and hero, and the top of the project page. |
| `work/<project>/NN.jpg` | The gallery on that project's page. |
| `team/team-band.jpg` | Home — photo beside "The team behind CILO". |
| `team/studio-1…3.jpg` | /team — the two "on set" photos and the wide band above the footer. |
| `about/about-1…4.jpg` | /about — drifting strip. `about-2` is the small photo on home's services block; `about-3` is the second sliding photo on home. |
| `work/kitchen-surfaces/01.jpg` | Also the photo beside the form on /contact. |

## Projects

A project is one Markdown file plus its photos:

- `src/content/projects/<project>.md` — title, category, summary, colour
  (`tone`), scope list, and the story. Each `## Heading` in the story becomes a
  heading on the left with its paragraphs on the right.
- `public/assets/images/cilo/work/<project>.jpg` — the cover. Put its size in
  `coverWidth` / `coverHeight`.
- `public/assets/images/cilo/work/<project>/` — gallery photos. List each one
  under `gallery:` with a short description (`alt`) and its `width` / `height`.

To add a project, copy an existing `.md`, change the name, and add the photos
under the same name. To change the order, edit `order:`.

## Team portraits

`src/pages/team.astro` has an empty `members` list. Add
`{ name, role, photo }` entries (portraits are 4:5, saved in `team/`) and the
page switches from the list of roles to a portrait grid.
