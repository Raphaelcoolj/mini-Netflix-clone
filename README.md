# 🎬 Netflix Clone: From Scratch to Production

Welcome to the Netflix Clone repository! This document serves as a complete walkthrough detailing exactly how this application was engineered and developed by me and an AI I used as an agent

## 📦 Packages Used and Their Roles

1. **`next` (v14.2.14)**: The core framework providing App Router, SSR, Middleware, and API routing.
2. **`react` & `react-dom` (v18.2.0)**: The foundational UI library for building our component structure.
3. **`tailwindcss` (v3.4.1)**: The utility-first CSS framework used to build our custom, highly responsive dark-mode UI.
4. **`lucide-react`**: Provides highly polished, scalable vector icons (Play, ThumbsUp, Plus, Bell, Search, X).
5. **`next-auth` (v4.24.11)**: Manages our secure authentication flow, session state, and route protection.
6. **`mongoose`**: The MongoDB ODM used to interact with our database, define schemas (`User` and `Rating`), and run complex queries.
7. **`cypress` & `jest`**: Our robust Testing architecture for end-to-end user journeys and individual React Component unit testing.

---

## 🛠 Step-by-Step Implementation Guide

### 1. Initial Infrastructure and Tailwind
We started by generating a blank Next.js 14 application using the App Router. We configured `globals.css` to enforce a standard Netflix dark-mode aesthetic (black background, red accents) universally. We added Tailwind variants dynamically to support hover states and clean opacity transitions.

### 2. UI Front-end Skeleton (Components)
- **`Navbar.tsx`**: We built a sticky navigation bar utilizing a React `useEffect` hook to detect scroll depth. If the user scrolls down, the transparent background immediately fades to black (`bg-black`) to ensure text readability over the content. We utilized `next/link` for hyperlinking to genres.
- **`Hero.tsx`**: Using the TMDB `NetflixOriginals` API, we grab an array of movies and `Math.random()` a single movie to serve as the massive backdrop banner. We implemented gradient overlays so the text drops naturally into the dark background.
- **`Row.tsx`**: This component receives a standard TMDB API `/discover` link, fetches an array of specific genre movies, and maps them out horizontally with `overflow-x-scroll`. We appended Tailwind's `scrollbar-hide` mechanics to keep the UI clean.
- **`Modal.tsx`**: The core engagement UI. When a user clicks a movie inside `Row.tsx`, it populates a React Context Provider (`ModalContext`) with the movie payload and flips the visibility boolean to True.

### 3. Authentication & Sessions
- **`mongoose.ts`**: We created a connection utility that caches our MongoDB connection payload, preventing exhausting hot-reload connections in Next.js development.
- **`hash.ts`**: To strictly avoid relying on heavy dependencies like `bcrypt`, we leveraged Node.js native `crypto.pbkdf2Sync` to implement military-grade salted password hashing.
- **`[...nextauth]/route.ts`**: Configured the NextAuth Credentials provider. It extracts the raw password from the user login screen, hashes it via our `hash` utility, queries the `User` Mongoose Document, and compares the salts. If successful, it establishes a JWT session token.
- **`middleware.ts`**: Protects the root layouts (`/`) so unauthenticated users are forced into `/login`.

### 4. Ratings and The Recommendation Engine
- **`actions/rating.ts`**: We utilized Next.js Server Actions to securely mutate data on the backend. When a user clicks the "Thumbs Up" button in `Modal.tsx`, it directly executes the server-side code without needing an API route, saving their specific movie genre IDs into an indexed MongoDB `Rating` Document.
- **`lib/recommendations.ts`**: The masterpiece of the application. It fetches the logged-in user's historic "Thumbs Up" ratings from MongoDB, tallies the most heavily populated TMDB `genre_ids` they enjoy, limits to their Top 2 genres, directly queries TMDB for those specific genres, filters out the movies they've *already* rated, and then returns this heavily personalized array directly into the `page.tsx` as a brand new visual `<Row>`.

### 5. Media & Trailers
Both the `Hero` Banner and the detailed `Modal` check TMDB's relative `/videos` endpoint for official 1080p YouTube trailers! We dynamically parse between `tv` and `movie` requests dynamically by referencing `first_air_date` metadata to prevent TMDB 404s! When clicked, it renders a fully responsive YouTube `iframe`, overlaying the UI and automatically initiating playback.

### 6. Global Search functionality
The Navigation bar sports a gorgeous active input element! When submitted, it pushes query constraints to `/search` directly, natively leveraging TMDB's Multi-search endpoints to load massive result grids mapping correctly exactly effectively elegantly flawlessly!
