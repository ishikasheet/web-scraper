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
