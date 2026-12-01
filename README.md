# AEKKAPOB Properties BKK — Frontend

AEKKAPOB Properties BKK is a real estate marketplace for properties in Bangkok, built as a university team project. The web app lets users browse houses and projects, investors submit properties for review, and administrators manage listings and promotions.

## Tech Stack

Next.js, React, TypeScript, Tailwind CSS, and Material UI.

## Run Locally

Install Node.js and npm. Follow the [backend setup guide](https://github.com/KeamKRUB/p1-final-project-backend-aekkapob) to start the API on port `8888`.

```bash
git clone https://github.com/KeamKRUB/p1-final-project-aekkapob.git
cd p1-final-project-aekkapob/project-frontend
npm install
```

Create a `.env.local` file in `project-frontend` with the backend URL.

```env
NEXT_PUBLIC_API_URL=http://localhost:8888
```

Start the development server.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Using the App

- **Visitors** can browse houses and projects and open individual property pages.
- **Investors** can sign in to submit properties for review and manage their submissions.
- **Administrators** can review property submissions and manage listings and promotions from the admin dashboard.
