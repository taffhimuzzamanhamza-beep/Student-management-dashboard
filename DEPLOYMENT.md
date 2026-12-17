# Deployment

The application is split into a Vite frontend, an Express API, and MongoDB Atlas.

## Deploy the API to Render

1. In Render, create a Blueprint from this repository and use the included
   `render.yaml`. It sets the service root to `Backend`, installs from the
   lockfile, starts the API, and checks `/api/health`.
2. Set the Blueprint's `MONGO_URI` to your Atlas connection string. Create a
   database user in Atlas, use that user's credentials in the URI, and
   URL-encode special characters in the password.
3. In Atlas Network Access, allow connections from Render. If you do not have
   fixed Render outbound IPs, `0.0.0.0/0` is needed; use strong database
   credentials and least-privilege database access.
4. Render generates `JWT_SECRET`. Keep it private and do not commit it.

The API starts listening only after MongoDB connects, so a failed database
connection is reported as a failed deployment instead of a misleading healthy
service.

## Deploy the frontend to Vercel

1. Import the same repository into Vercel and set the project root directory to
   `Frontend`.
2. Use `npm run build` as the build command and `dist` as the output directory.
   The included `Frontend/vercel.json` sends client-side routes to the Vite app.
3. Add the environment variable `VITE_API_URL` with the deployed Render API URL
   followed by `/api`, for example `https://your-api.onrender.com/api`.
4. Redeploy after setting or changing the environment variable. Vite embeds it
   at build time.

Login, registration, and the rest of the app use this same API URL. For local
development, the default remains `http://localhost:5000/api`.

## Local setup

Copy `Backend/.env.example` to `Backend/.env`, fill in the Atlas URI and a
private JWT secret, then run `npm install` and `npm start` from `Backend`.
In another terminal, run `npm install` and `npm run dev` from `Frontend`.

The backend requires Node.js 20.19.0 or newer. Keep all real environment files
and credentials out of Git.
