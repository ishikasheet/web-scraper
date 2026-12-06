# Web Scraper (MERN) - CSE 3395 Minor Project

## Run the frontend only (no database needed)
    cd client && npm install && npm run dev      # http://localhost:5173
Reports are then saved in the browser (localStorage).

## Run the full stack
1. Start MongoDB in Docker
       docker pull mongo:7
       docker run -d --name mongo-webscraper -p 27017:27017 -v webscraper_data:/data/db mongo:7
2. Load sample data
       docker cp docker/seed.js mongo-webscraper:/seed.js
       docker exec -it mongo-webscraper mongosh /seed.js
3. Start the API
       cd server && cp .env.example .env && npm install && npm start    # http://localhost:5000
4. Start the frontend (second terminal)
       cd client && npm install && npm run dev

## Deploy on Render
1. Push this repository to GitHub and create a Render Blueprint from it.
2. Set the Blueprint Path to `web-scraper/render.yaml`.
3. Set `MONGODB_URI` to a hosted MongoDB connection string when prompted. Render generates `JWT_SECRET`.
4. Deploy the `web-scraper` service. The Blueprint builds the client and serves it from the API server.

Do not commit `server/.env`; configure production values in the Render dashboard.
