# Portfolio

The personal portfolio of [**Olasubomi Olubisi**](https://github.com/firstaxel). Built with Next.js 15, GSAP, and Lenis, it features scroll-driven animations, animated page transitions, smooth scrolling, and a working contact form.

**Live Site:** [olasubomi.is-a.dev](https://olasubomi.is-a.dev)

## Features

- Scroll-driven GSAP animations using ScrollTrigger
- Smooth scrolling powered by Lenis
- Animated page transitions using next-transition-router
- Custom cursor with interactive hover states
- Film grain overlay, marquee strips, and dynamic interactive background
- Contact form backed by Nodemailer with validation and spam checks
- Vercel Analytics and Google Analytics integration
- Fully typed with TypeScript

## Getting Started

**Prerequisites:** Node.js 18+ and npm.

```bash
git clone https://github.com/firstaxel/Portfolio.git
cd Portfolio
npm install
```

Create a `.env.local` file in the root:

```env
GMAIL_APP_PASSWORD=your_gmail_app_password
NEXT_PUBLIC_GA_ID=your_google_analytics_id
DATABASE_URL=postgres://user:password@host:5432/database
PAYLOAD_SECRET=replace_with_a_long_random_secret
```

The portfolio uses Payload CMS for its editable content. Start the app and open `/admin` to create the first administrator. Import the existing portfolio content into the database with:

```bash
npm run payload:seed
```

This command is safe to rerun: it fills missing starter content and leaves existing settings and projects unchanged. Then edit the **Portfolio Settings** global and **Projects** collection in `/admin`; public pages show published project content. Generate Payload types with `npm run payload:types`.

Project and tech stack images can be selected from Payload's Media collection. Existing `/public` image paths remain available in each image URL field.

Start the development server:

```bash
npm run dev
```

## Scripts

| Command            | Description               |
| ------------------ | ------------------------- |
| `npm run dev`      | Start development server  |
| `npm run build`    | Create production build   |
| `npm run start`    | Serve production build    |
| `npm run lint`     | Run ESLint                |
| `npm run lint:fix` | Run ESLint with auto-fix  |
| `npm run format`   | Format code with Prettier |

## Project Structure

```
src/
├── app/                  # App Router pages, layouts, and API routes
│   ├── api/              # Backend handlers (contact form)
│   └── projects/         # Individual project pages
├── components/
│   ├── canvas/           # Canvas background components
│   ├── project/          # Project detail components
│   ├── providers/        # Lenis smooth scroll provider
│   ├── sections/         # Page sections (Banner, About, Projects, Contact)
│   ├── shared/           # Navbar, Footer, Preloader, Custom Cursor
│   └── ui/               # Animated text and button components
├── lib/                  # Metadata, navigation config, project data
└── utils/                # Utility functions
```

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

Licensed under the MIT License. See [LICENSE](LICENSE) for details.
