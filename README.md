# Funnixy

Premium single-vendor eCommerce starter for a nutrition and wellness brand, built with a mobile-first Next.js storefront and an Express + MongoDB backend.

## Stack

- Frontend: Next.js App Router, React, Tailwind CSS v4
- Backend: Node.js, Express, MongoDB, Mongoose
- Auth: JWT
- Payments: Razorpay / Stripe / COD ready architecture
- State: React Context for cart, wishlist, auth session

## Folder Structure

```text
Funnixy/
├── client/
│   ├── app/                  # Next.js routes
│   ├── components/           # Reusable UI blocks
│   ├── context/              # Cart/auth/wishlist state
│   └── lib/                  # API client + fallback data
├── server/
│   └── src/
│       ├── config/           # DB connection
│       ├── controllers/      # Request handlers
│       ├── data/             # Seed product data
│       ├── middleware/       # JWT/admin guards
│       ├── models/           # Mongoose schemas
│       └── routes/           # API routes
└── package.json              # Workspace scripts
```

## Included Pages

- Home
- Shop / product listing
- Product detail
- Cart
- Checkout
- Login / register / forgot password
- User dashboard
- Wishlist
- About / Contact / Privacy Policy / Terms / Refund Policy
- Basic admin views for products, orders, and users

## Included Backend Features

- Product catalog API
- JWT login/register flow
- Coupon validation
- Order placement with basic inventory decrement
- Wishlist sync endpoint
- Admin-protected product, order, and user routes
- Mongo seed script with 3 launch products and starter coupons

## Sample Products

- Apple Cider Vinegar Effervescent Tablets
- Glutathione + Biotin Effervescent Tablets
- Liver Detox Effervescent Tablets

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create env files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env.local
```

3. Set up MongoDB.

If you use MongoDB Compass, note that Compass is only a GUI client. It does not itself run the MongoDB database server. You need either:

- a local MongoDB server running on your machine, or
- a MongoDB Atlas cloud database

### Option A: Local MongoDB + Compass

Install and start MongoDB locally:

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

Keep this in `server/.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/funnixy
```

Then open MongoDB Compass and connect using:

```text
mongodb://127.0.0.1:27017
```

After seeding, you will see the `funnixy` database appear automatically in Compass.

### Option B: MongoDB Atlas + Compass

If you do not want to run MongoDB locally:

1. Create a free cluster in MongoDB Atlas
2. Create a database user
3. Allow your IP address in Atlas network access
4. Copy the Atlas connection string
5. Put that string into `server/.env` as `MONGODB_URI`

Example:

```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/funnixy?retryWrites=true&w=majority
```

You can paste the same Atlas connection string into Compass to browse the data.

4. Seed the database:

```bash
npm run seed
```

What this does:

- creates the `funnixy` database if it does not already exist
- inserts the 3 sample products
- inserts starter coupons
- creates the default admin user

Collections such as `products`, `users`, `orders`, and `coupons` are created automatically during this step. You do not need to create tables or collections manually.

5. Start both apps:

```bash
npm run dev
```

6. Open:

- Storefront: `http://localhost:3000`
- API: `http://localhost:5000/api`

## MongoDB Compass Quick Check

After running `npm run seed`, open Compass and connect to your MongoDB server.

If you are using local MongoDB:

```text
mongodb://127.0.0.1:27017
```

Then:

1. Click the `funnixy` database
2. Open collections like `products`, `users`, and `coupons`
3. Confirm sample data is visible

If you do not see the `funnixy` database yet, it usually means:

- MongoDB server is not running
- `npm run seed` has not been executed yet
- `MONGODB_URI` in `server/.env` is pointing somewhere else

## Default Admin

- Email: `admin@funnixy.com`
- Password: `Admin@123`

## Notes For Production

- Replace static legal copy with reviewed policy text.
- Wire the checkout payment buttons to live Razorpay and Stripe SDK flows.
- Add image upload/storage for admin product management.
- Add server-side validation, rate limiting, and password reset email delivery.
- Add category, bundle, subscription, and offer schemas as the catalog expands.
