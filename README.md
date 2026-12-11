# Tahqiq — a museum of the transmitted word

An independent critical reader of the hadith canon. It holds **65,838 reports in twelve collections**, in Arabic
and — where the record holds one — English, with each report's chain of transmission, the scholars' gradings, and
the translators' insertions marked. Eight rooms examine where the record came from, how it was transmitted, and
what can and cannot be shown about it.

The site runs on **Vercel or another Next.js server host without a database**. The whole library is included in
`data/library/` and is the default on Vercel. It is also used on other hosts when no `DATABASE_URL` is set.

---

## Contents

| Room | What is there |
|---|---|
| `/collections` | The Archive: every collection, book, section and report |
| `/origins` | Six inquiries into where the record's corruption begins |
| `/transmission` | The machinery of the isnād, with figures counted from the library |
| `/chronology` | 632 to the present, every step measured from the Prophet's death |
| `/file` | Summary of findings, the scan, 25 exhibits, the register of flagged reports |
| `/forensics` | The methods, and what they cannot show |
| `/case` | The argument in nine parts, with the tradition's replies |
| `/method` | Sources, licences and the rule behind every figure |

---

## Run it locally

Requires **Node.js 20.9 or newer** (Node 22 recommended).

```bash
npm ci
npm run dev          # http://localhost:3000
```

No environment variables are needed. The library is read from `data/library/`.

```bash
npm run build && npm start   # production build
npm run lint                 # eslint
npm run typecheck            # tsc --noEmit
```

---

## Where the data comes from

Two open datasets, and nothing else:

- **[hadith-api](https://github.com/fawazahmed0/hadith-api)** — The Unlicense. Arabic, English, book divisions and
  gradings for the Six Books, Mālik's *Muwaṭṭaʾ* and three anthologies.
- **[Open-Hadith-Data](https://github.com/mhashim6/Open-Hadith-Data)** — Open Database License 1.0. Arabic only,
  without gradings or book divisions, for Aḥmad's *Musnad* and al-Dārimī's *Sunan*, shown in sections of 500.

Nothing is scraped from sunnah.com: its terms do not allow it, and this site has not done it. What is and is not in
the library is set out collection by collection at `/collections#coverage`.

### Two ways to serve the library

1. **Snapshot (default, no database).** `data/library/` holds every report, book and the scan figures. It
   is 18 MB. Nothing needs to be installed or migrated.
2. **PostgreSQL (optional).** On a local or self-hosted server, set `DATABASE_URL` to use PostgreSQL instead.
   On Vercel, set both `DATABASE_URL` and `TAHQIQ_USE_DATABASE=1` to opt in. The schema creates itself on
   start-up, and the loader imports missing collections from the datasets.

```bash
# once, to use a database:
export DATABASE_URL=postgresql://user:pass@host:5432/db
npm run db:push        # create the tables (the app also does this itself on start-up)

# after the library has imported, refresh the committed snapshot so stateless hosts get the latest:
npm run db:snapshot
```

Set `TAHQIQ_STATIC=1` to force the snapshot even when `DATABASE_URL` is present.

---

## Deploy it

### Upload the source to GitHub

Download the latest **project source** and extract it first. Work in the folder that directly contains `package.json`,
not its parent folder or the ZIP file. Keep the full source tree, including `.gitignore`, `.github/`, `src/` (with the
local fonts), `public/`, `scripts/`, `package-lock.json`, `vercel.json`, and all of `data/library/`. Do not commit
`.env`, `.env.local`, `node_modules/`, or `.next/`; the included `.gitignore` excludes them.

#### Update the repository already connected to Vercel

1. In GitHub Desktop, open your local copy of that repository. If it is only on GitHub, choose **File → Clone Repository** and select it.
2. Select the branch Vercel builds (usually `main`). If Desktop shows **Pull origin**, pull before copying files.
3. Open the cloned folder using **Repository → Show in Explorer/Finder**. Copy the **contents** of the extracted source into the app folder in that clone, replacing files with the same names. Keep the clone’s `.git` directory. Include hidden files such as `.gitignore` and `.github/`. If the app is at the repository root, `package.json` should sit directly beside `.git`.
4. In Desktop, verify that `vercel.json` uses the latest install command, then commit with a summary such as `Update Tahqiq deployment` and click **Push origin**. If the branch is protected, use a new branch and merge a pull request instead.
5. Open the repository on GitHub and confirm the files are on the correct branch. The current `vercel.json` uses `npm install --include=dev`, not `npm ci`. Once GitHub shows the new commit, Vercel should build that commit if the repository and branch are connected.

#### GitHub Desktop (new repository)

1. Install [GitHub Desktop](https://desktop.github.com/) and sign in to your GitHub account.
2. Choose **File → Add Local Repository**, then select the folder containing `package.json`. If Desktop says the
   folder is not a Git repository, choose **Create a repository** in that same folder. Check the path so you do not
   create an empty nested folder. Do not initialize a new README or replace the existing `.gitignore` or license.
3. If Desktop lists uncommitted files, review them and click **Commit to main** (or the current branch). A summary
   like `Initial Tahqiq upload` is fine.
4. Click **Publish repository**. Give it a name such as `tahqiq`. Leave **Keep this code private** checked unless
   you want the source to be public, then confirm. If the project is already connected to the correct repository,
   use **Push origin** instead.
5. Click **View on GitHub**. Confirm that `package.json` and `vercel.json` are visible at the repository root and
   that `data/library/hadiths/` contains the `.json.gz` files. The GitHub Actions workflow runs checks without a
   database. This uploads the source; it does not turn on GitHub Pages or deploy to Vercel.

#### Command line (for a new repository)

Create an empty repository on [GitHub](https://github.com/new). Leave **Add a README**, `.gitignore` and license
unset; the source already has those files. Run the following from the extracted project folder, substituting the
HTTPS URL shown on the empty repository’s page:

```bash
git init -b main
git add .
git status --short   # verify the archive is staged and no secrets/build outputs are listed
git commit -m "Initial Tahqiq upload"
git remote add origin https://github.com/YOUR-USERNAME/tahqiq.git
git push -u origin main
```

If the remote repository already has commits, use the update instructions above rather than forcing a push.
To regenerate a clean source ZIP from this workspace, run `python3 scripts/export-source.py /path/to/tahqiq-source.zip`.
This requires Python 3.9+ and Node.js. It checks the archive, excludes secrets and generated files, and keeps the project files at the ZIP’s top level.

### Vercel (recommended: no database needed)

1. [Upload the source to GitHub](#upload-the-source-to-github) first.
2. Sign in at [vercel.com/new](https://vercel.com/new), connect GitHub, and **Import** your repository. If the repo
   is missing from the list, grant the Vercel GitHub app access to that repository.
3. Confirm these settings and click **Deploy**:

   | Setting | Value |
   |---|---|
   | Framework Preset | **Next.js** |
   | Root Directory | Folder containing `package.json` and `vercel.json`, usually the repo root (`.`) |
   | Install and Build Commands | Leave overrides off. `vercel.json` uses npm's regular install, checks the bundled archive, then builds. A valid `package-lock.json` is used when present; CI still requires the committed lockfile. |
   | Output Directory | Automatic; do not set it to `out` or `public` |
   | Environment Variables | Leave empty for the bundled archive |

4. Once the deployment is **Ready**, open its `.vercel.app` URL and go to `/api/health`. A fresh deployment using the
   bundle should report `ok: true`, `dataSource: snapshot`, 12 collections, and 65,838 reports. Then open
   `/hadith/bukhari/1` to confirm an individual report loads.

On an **existing** Vercel project, push your updated files to the branch Vercel builds. In the new deployment’s
**Source** section, compare its Git commit to the latest commit on GitHub. Do not click **Redeploy** on an older
commit and expect it to use the new files. The new Build Logs should show the install command beginning with
`npm install --include=dev`, rather than `npm ci`. If not, check the commit, root directory and saved install override.

This deployment reads the bundled archive without credentials. Remove any leftover sandbox `DATABASE_URL` and
Docker-only `DOCKER_BUILD` settings. With Vercel system environment variables enabled (the default), they are
ignored for a normal archive deployment. `TAHQIQ_STATIC=1` forces the archive on any host, even if Vercel system
variables are disabled. No database setup, migration, or external font service is needed.

If you prefer deploying from a terminal, run `npx vercel@latest --prod` from the app folder and follow the login
and project prompts. `.vercelignore` excludes local secrets and build files. For a local check of the archive files,
run `node scripts/check-snapshot.mjs`.

### Netlify

1. **Add new site → Import an existing project**, choose the repository.
2. `netlify.toml` is included (Next.js plugin, Node 22). Deploy.

### Render, Railway, Fly, Koyeb, a VPS, a NAS (Docker)

A `Dockerfile` and `render.yaml` are included.

```bash
docker build -t tahqiq .
docker run -p 3000:3000 tahqiq        # http://localhost:3000/api/health
```

On Render: **New → Web Service**, connect the repository; the included `render.yaml` sets the build and health check.
On any Node host: `npm ci && npm run build && npm start`, with `PORT` respected automatically.

### GitHub Pages, and other static-only hosts

Next.js server features (route handlers, dynamic routes rendered on demand) do not exist on GitHub Pages, and the
archive has ~66,000 report pages, which no static host should be asked to build. **Use Vercel, Netlify or a Node
host** for the full site. GitHub Pages is fine only for a teaser page, which this repository does not include.

(Cloudflare Pages can host it with the [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare) adapter, which
provides the Node runtime Next.js needs. Cloudflare Workers/Pages is otherwise not a drop-in target.)

---

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| Build fails on an old Node version | Use Node 22 or later locally and a supported Node version on Vercel. |
| Vercel still runs `npm ci` | That is not the current install command. Push the updated `vercel.json`, open the deployment for that commit, and turn off an old Install Command override. Check the Root Directory points to the folder containing `package.json` and `vercel.json`. |
| GitHub CI says the npm lockfile is missing or out of sync | Restore both package files from the same Tahqiq export. If you intentionally changed dependencies, run `npm install --package-lock-only` locally and commit the updated lockfile alongside `package.json`. |
| Build Logs show only `Run "npm help ci"` or `[BUILD_UTILS_SPAWN_1]` | Scroll up to the first `npm error code` and the lines directly below it, before `Usage:`. The final line only says the install command failed. |
| `Archive preflight failed` or an archive file is missing | Check the Root Directory and restore all of `data/library/`. Push the original `.json.gz` files, not just pointers to them. |
| `/api/health` returns 500 with `database` | Disable `TAHQIQ_USE_DATABASE` on Vercel and redeploy with the snapshot, or fix the connection string if you intend to use PostgreSQL. |
| Deployment is Ready but a page shows a render error | Check `/api/health`, then open the **Runtime Logs** for that deployment. A minified React error alone does not identify the cause. |
| Build fails before deployment | Open **Deployments → select the failed build → Build Logs** and look for the first error. |
| A collection is still importing | In database mode the loader fetches the sources. In snapshot mode all collections are bundled already. |

The health endpoint reports which source is in use:

```json
{ "ok": true, "dataSource": "snapshot", "collections": 12, "reports": 65838 }
```

---

## Licences

- **Code:** MIT (see `LICENSE`).
- **Texts:** hadith-api (The Unlicense) and Open-Hadith-Data (ODbL 1.0). This site contains information from
  Open-Hadith-Data, made available under the Open Database License.
- The argument made on the site is its own, and is presented with the tradition's replies beside it.

*Project inspired by Fajr and Alexis.*
