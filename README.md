# Auth0 Next.js Application

A Next.js application with Auth0 authentication integration.

## Setup Instructions

### 1. Create Auth0 Application

1. Go to [Auth0 Dashboard](https://manage.auth0.com/)
2. Create a new Application (Regular Web Application)
3. Note your Domain, Client ID, and Client Secret

### 2. Configure Auth0 Application Settings

In your Auth0 Application settings, add these URLs:

**Allowed Callback URLs:**
```
http://localhost:3000/api/auth/callback
https://agentic-b40efa92.vercel.app/api/auth/callback
```

**Allowed Logout URLs:**
```
http://localhost:3000
https://agentic-b40efa92.vercel.app
```

**Allowed Web Origins:**
```
http://localhost:3000
https://agentic-b40efa92.vercel.app
```

### 3. Configure Environment Variables

Update `.env.local` for local development:

```bash
AUTH0_SECRET=<generate with: openssl rand -hex 32>
AUTH0_BASE_URL=http://localhost:3000
AUTH0_ISSUER_BASE_URL=https://YOUR_AUTH0_DOMAIN
AUTH0_CLIENT_ID=YOUR_AUTH0_CLIENT_ID
AUTH0_CLIENT_SECRET=YOUR_AUTH0_CLIENT_SECRET
```

For Vercel deployment, set these environment variables in Vercel dashboard or use:

```bash
vercel env add AUTH0_SECRET
vercel env add AUTH0_ISSUER_BASE_URL
vercel env add AUTH0_CLIENT_ID
vercel env add AUTH0_CLIENT_SECRET
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## Deployment

Deploy to Vercel:

```bash
vercel deploy --prod
```

Make sure to add all Auth0 environment variables to your Vercel project settings.
