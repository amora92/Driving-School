# Apex Drive School Northampton

Production-ready Next.js website for a Northampton, UK driving school. Public visitors can view services, pricing, instructors, articles, gallery images, and submit enquiries. Only the driving school admin team can sign in, create articles, upload images, and manage content.

## Tech stack

- Next.js App Router, TypeScript, React
- Tailwind CSS
- MongoDB Atlas with the native MongoDB driver
- JWT admin sessions in secure HTTP-only cookies
- Zod validation for forms and API payloads
- Markdown articles rendered to sanitised HTML
- Cloudinary image uploads with file type and size validation
- Netlify deployment using the current automatic OpenNext adapter setup

## Folder structure

```txt
src/app                  App Router pages and route handlers
src/app/api/admin        Admin-only APIs
src/components/public    Public layout and forms
src/components/admin     Admin dashboard UI
src/lib                  Auth, MongoDB, schemas, storage, sanitisation
src/scripts              Seed scripts
middleware.ts            Admin route/API protection
netlify.toml             Netlify build settings
```

## Environment variables

Copy `.env.example` to `.env.local` for local development and set the same values in Netlify.

```txt
NEXT_PUBLIC_SITE_URL=
USE_MONGODB_IN_DEV=
MONGODB_URI=
MONGODB_DB=
AUTH_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_FOLDER=
ADMIN_EMAIL=
ADMIN_NAME=
ADMIN_PASSWORD=
```

Generate `AUTH_SECRET` with `openssl rand -base64 32` or another cryptographically strong secret generator.

## MongoDB Atlas setup

1. Create a MongoDB Atlas project and cluster.
2. Create a database user with read/write access for this app.
3. Add your local IP and Netlify outbound access according to your Atlas network policy.
4. Set `MONGODB_URI` to the Atlas connection string.
5. Set `MONGODB_DB` to `apex_drive_school` or your preferred database name.

Collections used:

- `AdminUsers`
- `Articles`
- `GalleryImages`
- `ContactMessages`
- `DrivingLessons`

The seed script also verifies the production indexes. To refresh indexes without creating an admin, run `yarn db:indexes`.

## Image upload provider setup

This project uses Cloudinary.

1. Create a Cloudinary account.
2. Copy the cloud name, API key, and API secret into your environment variables.
3. Set `CLOUDINARY_FOLDER` to a folder such as `apex-drive-school`.
4. Admin uploads accept JPG, PNG, WebP, and AVIF images up to 4MB.

The public gallery reads from MongoDB. The admin upload route sends validated files to Cloudinary, then saves the returned secure URL as a gallery image.

## Netlify deployment

Current Netlify docs state that modern Next.js is supported with automatic OpenNext adapter detection. This project follows that setup with:

```toml
[build]
  command = "yarn build"
  publish = ".next"
```

Deploy steps:

1. Push the repo to GitHub, GitLab, or Bitbucket.
2. In Netlify, import the repository.
3. Confirm build command `yarn build` and publish directory `.next`.
4. Add all environment variables from `.env.example`.
5. Deploy.

`netlify.toml` pins Node to `20.19.0` so modern dependencies and the Next.js build run consistently.

References:

- Netlify Next.js overview: https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/
- Netlify framework build settings: https://docs.netlify.com/build/frameworks/overview/
- OpenNext Netlify adapter: https://opennext.js.org/netlify

## Local development

```bash
yarn install
yarn dev
```

Open `http://localhost:3000`.

Useful commands:

```bash
yarn build
yarn lint
yarn seed:admin
yarn db:indexes
```

## Local development performance

Use Node `20.19.0` locally to match Netlify and the dependency engine requirements. The project is currently in `D:\Web Dev Business Development\Driving School`; if Next.js reports a slow filesystem, move the repo to a shorter fast local path such as `C:\dev\driving-school` or `D:\dev\driving-school`.

Avoid running local dev from OneDrive, Dropbox, Google Drive, network shares, or folders heavily scanned by antivirus. If your security policy allows it, exclude the project folder from real-time scanning.

Useful dev commands:

```bash
npm run clean
npm run dev
npm run dev:webpack
npm run dev:clean
npm run dev:webpack:clean
```

`npm run clean` deletes `.next` and `node_modules/.cache`. Use it when dev mode gets stuck, when Turbopack logs repeated cache compaction errors, or after switching between Turbopack and Webpack.

Turbopack is the default through `npm run dev`. If you see repeated `Compaction failed: Another write batch or compaction is already active` messages on Windows, use `npm run dev:webpack` as the stable local fallback.

Public pages use fallback article/gallery content in development by default so the first page compile does not pull MongoDB into the route. Set `USE_MONGODB_IN_DEV=true` only when you need to test live public MongoDB reads locally.

Dev mode first loads include compilation time and are not production timings. First navigation is always slower than later navigation, but a 30-second first page load usually points to slow filesystem/cache trouble. For real performance numbers, test production mode:

```bash
npm run build
npm run start
```

If you see a hydration warning that mentions `inject_newsvd`, `chrome-extension://`, `Backpack`, or `window.ethereum`, test in Incognito with extensions disabled, a clean Chrome profile, or another browser. Those warnings are usually caused by browser extensions mutating the page before React hydrates.

## Seed the first admin user

Set these variables in `.env.local`:

```txt
ADMIN_EMAIL=admin@apexdriveschool.co.uk
ADMIN_NAME=Apex Admin
ADMIN_PASSWORD=use-a-long-unique-password
```

Then run:

```bash
yarn seed:admin
```

After seeding, visit `/admin/login`. There is no public account registration.

## Admin article workflow

1. Sign in at `/admin/login`.
2. Open `/admin/articles`.
3. Create or edit an article with title, slug, excerpt, body, category, tags, featured image, published status, and publish date.
4. Use the preview panel to check Markdown before publishing.
5. Published articles appear publicly at `/articles` and `/articles/[slug]`.

Article Markdown is converted to HTML and sanitised before storage.

## Admin image workflow

1. Sign in at `/admin/login`.
2. Open `/admin/gallery`.
3. Upload a validated image to Cloudinary.
4. Add title, alt text, category, image URL, and published status.
5. Published images appear publicly at `/gallery`.

## Authentication model

- `AdminUsers` stores bcrypt password hashes.
- Login creates a signed JWT with `jose`.
- The token is stored in a secure, HTTP-only, same-site cookie.
- `middleware.ts` protects `/admin/*` and `/api/admin/*`.
- Every admin write route also checks the admin session server-side.
- Public users can only submit contact enquiries. They cannot create accounts, upload posts, comment, or submit blog content.

## Security notes

- Keep `AUTH_SECRET`, MongoDB credentials, and Cloudinary secrets out of source control.
- Use strong admin passwords and rotate them when team members leave.
- Contact forms use Zod validation, a honeypot field, and simple per-IP rate limiting.
- Article content is sanitised before public rendering.
- Cloudinary uploads are accepted only through authenticated admin APIs.

## Troubleshooting

- Build fails on Netlify: confirm Node `20.19.0`, `yarn build`, `.next`, and all env vars.
- Admin login fails: run `yarn seed:admin`, check `ADMIN_EMAIL`, and verify `AUTH_SECRET` is set.
- Articles do not show publicly: confirm `published` is enabled and the slug is unique.
- Gallery upload fails: check Cloudinary credentials, file type, and 4MB size limit.
- MongoDB connection fails: verify Atlas network access, username/password, and database name.

## Performance checklist

- Run `yarn lint` and `yarn build` before every deploy.
- Test a production build locally with `yarn start` rather than judging performance from `yarn dev`.
- Keep public layouts and content components as server components by default.
- Keep client components limited to interactive islands such as the mobile menu, sticky mobile CTA, contact form, and admin editors.
- Keep admin-only editor code under `/admin` so Markdown editing, uploads, and dashboard JavaScript stay out of the public bundle.
- Keep large static content split by domain. Do not import article bodies or admin-only data into shared public layout components.
- Use static generation or ISR for public pages. Articles, gallery, and the homepage currently revalidate every 5 minutes.
- Keep MongoDB reads for public pages limited, projected, indexed, and wrapped in short timeouts. Sitemap generation must always fall back quickly.
- Add or verify indexes with `yarn db:indexes` after changing article, gallery, admin, or contact queries.
- Use `next/image` for gallery/admin images and fixed dimensions or aspect ratios to avoid layout shift.
- Keep the hero image served as the compressed WebP background, and keep the Open Graph image at 1200x630.
- Compress new gallery imagery before upload where possible. Admin uploads are validated for file type and size, but oversized source images still slow real users.
- Avoid heavy animation patterns, scroll listeners, and public Framer Motion imports. Above-the-fold content should render visible immediately.
- Check Lighthouse/PageSpeed after major changes and aim for 90+ performance, 95+ accessibility, 95+ SEO, and 95+ best practices.
- Check mobile navigation, contact form loading/error states, keyboard focus states, and reduced-motion behaviour before launch.
- Replace social media placeholder URLs in `src/lib/site.ts` before launch.

## Future improvements

- Add appointment booking with calendar availability.
- Add instructor-specific availability and lesson areas.
- Add transactional email for contact enquiries.
- Add image deletion and Cloudinary public ID cleanup.
- Add richer Markdown tooling or a dedicated editor package.
- Add audit logs for admin content changes.
