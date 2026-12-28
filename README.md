# Hotel Booking App

A full-stack accommodation listing project built with Node.js, Express, MongoDB and EJS as part of my web development learning. Users can browse listings, leave reviews, and manage their own properties.
---

## 🚀 Features

- 🔐 **User Authentication** with Passport.js
- 🏠 **Create, Edit, Delete Listings**
- 🌍 **Search listings by location**
- ⭐ **Rate and Review listings**
- ☁️ **Image uploads using Cloudinary**
- 🗺️ **Interactive map with MapTiler**
- ✅ **Form validation with Joi**
- 💬 **Flash messages for actions**
- Deployment configuration notes for Render

---

## 🛠️ Tech Stack

| Layer     | Technologies                          |
|-----------|----------------------------------------|
| Frontend  | HTML5, CSS3, Bootstrap, EJS            |
| Backend   | Node.js, Express.js                    |
| Database  | MongoDB, Mongoose                      |
| Auth      | Passport.js, express-session           |
| Uploads   | Multer, Cloudinary                     |
| Mapping   | MapTiler                               |
| Validation| Joi                                    |
| Deployment| Render                                 |

---

## 📂 Project Structure

```

HotelBookingApp/
├── models/               # Mongoose schemas
├── routes/               # Express route handlers
├── views/                # EJS templates
│   ├── listings/
│   ├── reviews/
│   └── partials/
├── public/               # Static assets
├── middleware.js         # Custom middleware
├── cloudConfig.js        # Cloudinary config
├── app.js                # Entry point
├── .env                  # Environment variables (ignored)
├── package.json
└── README.md

```

---

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Sarthak-Chauhan-Git/HotelBookingApp.git
cd HotelBookingApp
```

### 2. Install Dependencies

```bash
npm ci
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env` in the root, then supply your own values. MongoDB and the session secret are required for startup; the cloud and map settings enable their respective features. Do not commit your `.env`.

```env
ATLAS_URL=mongodb://127.0.0.1:27017/hotel-app
SECRET=replace_with_your_session_secret
CLOUD_NAME=your_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
MAPTILER_KEY=your_maptiler_key
GEOAPIFY_KEY=your_geoapify_key
PORT=8080
```

### 4. Run the App

```bash
npm start
```

Then open [http://localhost:8080/listings](http://localhost:8080/listings) in your browser (or use the configured PORT). The server starts only after MongoDB connects.

---

## Tests

```bash
npm test
```

Unit tests cover listing/review validation and geocoding configuration without
calling external services. A startup test verifies that missing database/session
settings fail before opening a network connection. A full end-to-end booking
and upload test requires a configured test MongoDB and cloud services.

## 🐞 Common Issues

### ❌ `Cannot find module '../cloudConfig.JS'`

Ensure your filename and import casing match exactly:
✅ `cloudConfig.js`
✅ `require("../cloudConfig.js")`

### ❌ Peer dependency conflict (`cloudinary` & `multer-storage-cloudinary`)

Add this to your `.npmrc` file in root:

```bash
legacy-peer-deps=true
```

Or install dependencies with:

```bash
npm install --legacy-peer-deps
```

---

## ☁️ Deployment (Render)

1. Push your code to a GitHub repository.
2. Create a **Web Service** on [Render](https://render.com/).
3. Set environment variables in the **Dashboard**.
4. Build command:

   ```bash
   npm ci
   ```
5. Start command:

   ```bash
   npm start
   ```

---

## 🙌 Author

Developed with ❤️ by [**Sarthak Chauhan**](https://github.com/Sarthak-Chauhan-Git)

---

## 🛣️ Roadmap

* [ ] Add user-to-user messaging
* [ ] Add payment gateway (e.g. Razorpay/Stripe)
* [ ] Integrate search with filters (budget, location, rating)
* [ ] Convert to React frontend (SPA)
* [ ] PWA support for offline use


