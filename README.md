# Royal Robotics · FRC Team 9562

**The official website for Bishop P. F. Reding Catholic Secondary School’s FIRST Robotics Competition team in Milton, Ontario.**

[Visit frc9562.ca](https://frc9562.ca/) · [Competition results](https://frc-events.firstinspires.org/team/9562) · [Instagram](https://www.instagram.com/frc9562_hcdsb) · [YouTube](https://www.youtube.com/@frc9562_hcdsb)

![Royal Robotics students with the Team 9562 robot at a competition](public/images/home-page/hero-img.jpg)

[About the team](#about-the-team) · [Explore the website](#explore-the-website) · [Local development](#local-development) · [Deployment](#deployment)

## About the team

Royal Robotics is a student-led team that designs, builds, and programs robots for the FIRST Robotics Competition (FRC). Students take a robot from concept to competition while developing practical skills in engineering, software, business, and media. Teachers, mentors, sponsors, and community partners help make that work possible. [About Royal Robotics](https://frc9562.ca/about)

Six subteams share the work across a season.

| Subteam | What they do |
| --- | --- |
| Awards & Outreach | Build sponsor relationships, organize fundraising, and manage the team budget. |
| Strategy | Scout other teams, analyze matches, and develop competition plans. |
| Engineering | Design, fabricate, and assemble the robot. |
| Electrical | Wire and troubleshoot motors, sensors, controllers, and power systems. |
| Programming | Develop autonomous routines, vision systems, and driver controls. |
| Media | Produce photography and video, run social channels, and maintain the website. |

### Competition highlights

| Season | Highlights |
| --- | --- |
| [2024 · CRESCENDO](https://frc-events.firstinspires.org/2024/team/9562) | In its rookie season, the team built **The Bishop** and earned the Rookie All Star Award at Centennial College and Rookie Inspiration Awards at Waterloo and the Ontario Provincial Championship’s Technology Division. |
| [2025 · REEFSCAPE](https://frc-events.firstinspires.org/2025/team/9562) | The team built **The Reef Ripper** and earned the Industrial Design Award at the Humber Polytechnic district event. |
| [2026 · REBUILT](https://frc-events.firstinspires.org/2026/team/9562) | The team earned the Innovation in Control Award at the Niagara College district event. |

## Explore the website

| Page | What you’ll find |
| --- | --- |
| [Home](https://frc9562.ca/) | An introduction to FIRST, the subteams, student stories, and sponsors. |
| [About](https://frc9562.ca/about) | The team’s mission, student leadership, robot designs, and awards. |
| [Donate](https://frc9562.ca/donate) | Sponsorship tiers and instructions for contributing through HCDSB’s SchoolCashOnline. Contributions help cover competition fees, materials, tools, and technology. |
| [Mentor](https://frc9562.ca/mentor) | Mentoring opportunities and an application for volunteers with experience in areas such as programming, design, electrical systems, or project management. |
| [Contact](https://frc9562.ca/contact) | A general inquiry form, the school phone number, and directions. |

## Local development

The site uses **Next.js 15** with the App Router, **React 19**, **TypeScript**, and **Tailwind CSS 4**. GSAP and ScrollTrigger power scroll-based animation, with Motion for transitions and Lenis for smooth scrolling. The contact and mentor forms use React Hook Form and Zod. Nodemailer handles email delivery on the server.

Use Node.js 22 and Yarn 4.12.0. The project declares its Yarn version in [`package.json`](package.json) and locks dependencies in [`yarn.lock`](yarn.lock). The following commands assume Yarn is available on your PATH. The site fetches its typefaces from Google Fonts during compilation.

```bash
git clone --branch react https://github.com/frc9562/frc9562.ca.git
cd frc9562.ca
yarn install --immutable
yarn dev
```

Open [localhost:3000](http://localhost:3000). You can preview the site without email credentials.

| Command | What it does |
| --- | --- |
| `yarn dev` | Starts the development server with live updates. |
| `yarn tsc --noEmit` | Checks TypeScript without emitting JavaScript. |
| `yarn build` | Creates the production build. |
| `yarn start` | Serves the production build on port 3000. |
| `yarn lint` | Runs Biome with write enabled, then TypeScript. This script requires Bun for `bunx`. |
| `yarn format` | Formats files in place with Biome. This script also requires Bun. |

The lint and format scripts currently encounter a configuration mismatch between Biome 2 and the older settings in [`biome.json`](biome.json). The standalone TypeScript check works independently.

### Contact and mentor email

Both forms submit to `POST /api/contact`. To enable email delivery, add the following to an untracked `.env.local` file at the repository root. Set the same server-side variables in the hosting environment for production.

```dotenv
EMAIL_USER=your-smtp-account@example.com
EMAIL_PASS=your-smtp-password-or-app-password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
```

Use the SMTP account approved for the site. The host and port shown are the application defaults. The route sends both kinds of submission to the recipient configured in [`src/app/api/contact/route.ts`](src/app/api/contact/route.ts), so confirm that destination before testing delivery. Restart the development server after editing `.env.local`.

### Where to make changes

| Path | What lives there |
| --- | --- |
| [`src/app/`](src/app/) | Page routes and layouts, global styles, and the contact API route. |
| [`src/content/site.ts`](src/content/site.ts) | Team leads, sponsor tiers and logos, awards, robot profiles, testimonials, and contact details. |
| [`src/components/home/`](src/components/home/) | Sections used on the homepage. |
| [`src/components/layout/`](src/components/layout/) | Site navigation and footer. |
| [`src/components/shared/`](src/components/shared/) | Shared forms, calls to action, team leadership, and page headers. |
| [`src/components/motion/`](src/components/motion/) | Shared animation components, including scroll effects and page transitions. |
| [`public/images/`](public/images/) | Site-ready photos, sponsor logos, and branding. |
| [`scripts/optimize-images.mjs`](scripts/optimize-images.mjs) | Rebuilds `public/images/` from local originals in `assets-src/images/`. It replaces the output directory, so run it with the full source image set. |

When updating the site for a new season, start with the shared content file and place any new photos or logos under `public/images/`. Preview the affected pages at mobile and desktop widths, and check image descriptions, keyboard navigation, and reduced-motion behaviour when those areas change.

## Deployment

The app runs on a Next.js server. The server handles form submissions and optimizes images on demand, so deploy it with a server runtime to keep both features available.

To preview a production build locally, run `yarn build` followed by `yarn start`. For a container preview, use the repository’s [Dockerfile](Dockerfile).

```bash
docker build -t frc9562-website .
docker run --rm -p 3000:3000 frc9562-website
```

To enable email in the container, add `--env-file .env.local` to the `docker run` options. When a Git tag is pushed, the [GitHub Actions workflow](.github/workflows/ci.yml) builds and publishes the image to GitHub Container Registry with both the Git tag and `latest` as image tags.

## Contact and credits

Royal Robotics is based at Bishop P. F. Reding Catholic Secondary School, 1120 Main St E, Milton, ON L9T 6H7. The school can be reached at **(905) 875-0124**. For questions about joining, sponsoring, or volunteering with the team, use the [contact page](https://frc9562.ca/contact).

The Media subteam maintains the website. Thank you to the students, teachers, mentors, and sponsors who make the program possible. [Royal Robotics on GitHub](https://github.com/frc9562)
