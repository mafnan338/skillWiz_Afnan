# SkillKwiz

SkillKwiz is a Next.js marketing site for a skill-assessment platform. It presents the brand, a homepage carousel, a product video, client testimonials, and browser-only sign-in and registration flows.

Login, signup, and OTP steps run in the browser. Nothing is saved to a server, and there is no live assessment or reporting API.

## Features

- Responsive layout with a branded header, desktop navigation, and a mobile menu
- Four-slide banner carousel: Skill Assessment, Quiz Excellence, Learning Journey, and Hiring Simplified, with previous/next controls, indicators, and autoplay
- Homepage video that shows a real frame, then plays with controls
- “What is SkillKwiz?” and “Why SkillKwiz?” sections, including Framer Motion entrance animations
- Testimonials carousel
- Homepage sign-in and employee/employer signup, with required-field and email checks and a thank-you dialog
- Sample downloads for Forgot Password and View Report (plain-text files, not live reports)

## Tech stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion

## Project structure

```text
app/                  App Router pages: /, /about, /blog, /services
components/           Header, carousel, video, forms, and page sections
public/images/        Logo, carousel artwork, and homepage video
public/downloads/     Sample password-help and candidate-report files
docs/screenshots/     Screenshots of this implementation
```

## Prerequisites

- Node.js 18.18 or later
- npm

## Installation

From this folder (the one that contains `package.json`):

```bash
npm install --legacy-peer-deps
```

`--legacy-peer-deps` is required. `react-day-picker@8` does not accept the installed `date-fns` 4.x release.

## Local development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Import the Git repository in Vercel.
2. Set the project root to the folder that contains this `package.json`.
3. Set the install command to `npm install --legacy-peer-deps`.
4. Leave the build command as `npm run build`.
5. No environment variables are required.

Images are served from `public` with Next.js image optimization turned off.

## Screenshots

Screenshots below are from this implementation.

### Homepage

![SkillKwiz homepage with the Skill Assessment banner and video](docs/screenshots/homepage.png)

### Banner carousel

![Quiz Excellence carousel slide with previous, next, and slide indicators](docs/screenshots/banner-carousel.png)

### Why SkillKwiz

![Why SkillKwiz cards for the skill library and secure testing](docs/screenshots/why-skillkwiz.png)

### Testimonials

![Testimonials carousel showing a client quote](docs/screenshots/testimonials.png)

### Login

![Homepage sign-in form with email, password, and forgot-password link](docs/screenshots/login.png)

### Signup

![Employee registration form. The page states that details are not saved to a server.](docs/screenshots/signup.png)
