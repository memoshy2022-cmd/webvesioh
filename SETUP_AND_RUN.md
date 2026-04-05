# Setup and Running Vesioh Web App

## What was Fixed

1. **Authentication Flow**: Updated login to call custom backend `/api/auth/login` endpoint
2. **Logging**: Added comprehensive logging throughout the app:
   - Server-side: Registration and login attempts, database queries, and authentication steps
3. **User Roles**: Implemented complete role-based system (buyer, seller, service-provider, rider)
4. **Website**: Fully functional marketplace with role-specific navigation and content

## Running the Server

```bash
cd /Users/pauloladele/vesioh

# Install dependencies (if not done)
npm install

# Start the server
npm start
# or
node server.js
```

The server will start on `http://localhost:5050` and log:
```
✅ Server running on http://localhost:5050
📊 Database: Supabase
🗄️  URL: https://pfkycszeqyrysapovain.supabase.co
```

## Accessing the Website

Open your browser and go to: `http://localhost:5050`

The website includes:
- **Marketplace**: Browse products and services
- **User Authentication**: Login/register with role selection
- **Role-Based Features**: Different experiences for buyers, sellers, service providers, and riders
- **Responsive Design**: Works on desktop, tablet, and mobile

## Testing User Roles

1. **Register** with different roles:
   - **Buyer**: Shop for products and book services
   - **Seller**: List items for sale
   - **Service Provider**: Offer professional services
   - **Rider**: Handle deliveries

2. **Login** and see role-specific navigation and content

## API Endpoints

- **POST /api/auth/register** - Register new user with role
- **POST /api/auth/login** - Login user (returns user data with role)
- **GET /api/health** - Server health check
- **GET /api/products** - Get marketplace products
- **GET /api/services** - Get available services

## Environment Variables

Make sure your `.env` file has:
```
SUPABASE_URL=https://pfkycszeqyrysapovain.supabase.co
SUPABASE_KEY=sb_publishable_5vcUqIm2F5NOqf1ESZSu3w_esDGEhjm
PORT=5050
```
