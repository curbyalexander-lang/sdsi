# SDSI: Simulation Design as Social Studies Inquiry

The website for SDSI, with the method, tutorials, teaching resources, a link to SDSI Studio, and a Showcase of student simulations.

It is a plain static site (HTML, CSS, and a little JavaScript). There is nothing to install or build.

## What's in this folder

| File or folder | What it is |
| --- | --- |
| `index.html` | Home page |
| `method.html` | The SDSI method: seven phases, how a rule works, lenses, foundations |
| `tutorials.html` | Step-by-step tutorials for students |
| `teaching.html` | Teaching resources |
| `showcase.html` | The Showcase, with a filter by lens |
| `project.html` | One page that shows any project's details (for example `project.html?id=the-hungry-season`) |
| `projects.js` | **The list of Showcase projects.** Edit this file to add projects. |
| `projects/` | One folder per student simulation |
| `assets/` | The site's styles (`style.css`) and scripts (`site.js`) |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Put the site on GitHub Pages

1. On GitHub, create a new repository (for example `sdsi`). Make it **Public**.
2. On the repository page, choose **Add file → Upload files**. Drag in everything inside this folder (not the folder itself), including the `projects` and `assets` folders and `.nojekyll`. Choose **Commit changes**.
   - `.nojekyll` is a hidden file. If your computer hides it, it's fine to skip it.
3. Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, and choose **Save**.
4. After a minute or two, the site is live at `https://YOUR-USERNAME.github.io/sdsi/`. The address appears at the top of the Pages settings.

## Add a project to the Showcase

1. **Make a folder** inside `projects/` with a short name using lowercase letters and hyphens, such as `projects/montgomery-boycott/`.
2. **Add the simulation.** Put the student's HTML file in that folder and rename it `index.html`.
3. **Add a thumbnail.** Take a screenshot of the simulation's first screen, save it as `thumbnail.jpg`, and put it in the same folder. A wide image (about 16:10) works best. If there's no thumbnail, the card still works without a picture.
4. **Add the project to `projects.js`.** Copy one of the existing entries, from `{` to `},`, and paste it at the end of the list, just before the final `];`. Then change the details:
   - `id` must match the folder name exactly.
   - `lens` must be one of `History`, `Civics & government`, `Politics`, `Economics`, or `Geography`.
   - `rules` is the list of rule names from the project's Designer's Notes.
   - `leftOut`, `voices`, `audience`, and `rule` are optional. Delete any you don't need.
   - `rule` puts one of the project's rules on the home page's rule card.
5. **Upload** the new folder and the changed `projects.js` to GitHub (**Add file → Upload files**). The Showcase, the home page, and the new project's page update on their own.

Newest projects appear first. To check your edits before uploading, open `index.html` in a web browser from your computer.

### Common problems

- **The Showcase is empty.** There's a typing mistake in `projects.js`, usually a missing comma between entries or a missing quotation mark. Compare your entry with the one above it.
- **"Project not found."** The `id` in `projects.js` doesn't match the folder name.
- **The game won't load.** The file in the project folder must be named `index.html`.

## Change a link

The SDSI Studio link (`https://claude.ai/artifact/7JEwAUHpmLTHsqPGdEtm9d`) appears in the header and footer of every page and in the text of several pages. The planning doc link appears in `tutorials.html` and `teaching.html`. To change either one, use find and replace across the `.html` files.

## Student work

Each simulation in `projects/` belongs to its designer. Get each student's permission before adding their project and name to the public site.
