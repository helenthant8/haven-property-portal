# Haven web app

React and TypeScript single-page application built with Vite. The interface uses Tailwind CSS 4, shadcn/ui conventions (preset `b6sUdwFcm`), and local SVG sample imagery.

```sh
npm install
cp .env.example .env
npm run dev
```

The frontend calls the API at `http://localhost:4000/api/v1` by default. Set `VITE_API_BASE_URL` in `.env` to point at another API origin. `npm run build` creates a production bundle in `dist/`.
