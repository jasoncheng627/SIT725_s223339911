# SIT725 Task 4.2P – Campus Lost and Found with a database

This task builds on 3.2P. The found items are now stored in a MongoDB database instead of a fixed array in `server.js`. The Express server reads and writes the items through Mongoose, and the web page gets them from the server's REST API.

## Requirements
- Node.js (v18 or later)
- MongoDB Community Server running locally on `mongodb://127.0.0.1:27017`

## How to run
```
git clone https://github.com/jasoncheng627/SIT725_s223339911.git
cd SIT725_s223339911/4.2P
npm install
npm run seed     # puts sample found items into the database
npm run start
```
Then open http://localhost:3000

To use a different database, set the `MONGO_URI` environment variable before running `npm run seed` and `npm run start`.

## Data model (`items` collection)
| Field | Type | Notes |
|---|---|---|
| name | String | required |
| category | String | Electronics, Bags, Bottles, Cards and keys, Clothing or Other |
| description | String | optional |
| foundLocation | String | required, where on campus it was found |
| dateFound | Date | required |
| collectionDesk | String | required, where the owner can collect it |
| status | String | Available (default) or Collected |
| image | String | optional path to a photo |

## API endpoints
- GET `/api/items` – all items with status Available, newest first
- GET `/api/items?category=Bags` – available items in one category
- POST `/api/items` – save a new found item (JSON body with the fields above)

## Project structure
```
server.js           – Express server, MongoDB connection and API routes
models/item.js      – Mongoose schema and model for a found item
seed.js             – inserts sample items into the database
public/index.html   – page with the item cards, category filter and hand-in form
public/js/scripts.js – calls the API, shows the cards and submits the form
public/css/styles.css
```
