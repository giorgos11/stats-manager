This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A package manager: npm, yarn, pnpm, or bun

### Installation

**Important for Windows users:** If you encounter build errors or "page not found" issues:

1. **Delete existing node_modules and lock files (keep bun.lock if using bun):**
   ```bash
   # On Windows (PowerShell or CMD)
   rmdir /s /q node_modules
   # Only delete bun.lock if NOT using bun
   del package-lock.json
   del yarn.lock
   ```

2. **Install dependencies (choose one):**

   **Option A: Using Bun (recommended - project has bun.lock):**
   ```bash
   bun install
   ```
   This will use the existing `bun.lock` file and install all dependencies including `@mui/icons-material`.

   **Option B: Using npm:**
   ```bash
   npm install
   ```
   This will install all dependencies and generate a `package-lock.json` file.

   **Option C: Using yarn:**
   ```bash
   yarn install
   ```
   This will install all dependencies and generate a `yarn.lock` file.

### Running the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
