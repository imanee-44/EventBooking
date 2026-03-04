# SUMMIT - Morocco Events Platform

A modern, responsive event booking application for discovering and booking events across Morocco.

## Features
- Browse events by category (Technology, Arts, Sports, Business, Entertainment, etc.)
- User authentication and profile management
- Event booking system
- Payment integration (Mastercard, Visa, PayPal)
- Admin panel for event management
- Responsive design with modern UI

## Tech Stack
- **Backend**: PHP 8.x with MySQL
- **Frontend**: Angular 17+
- **Database**: MySQL 8.x
- **Styling**: Modern CSS with gradients and animations

## Project Structure
```
EventBooking/
├── backend/          # PHP API
│   ├── api/         # API endpoints
│   ├── config/      # Configuration files
│   ├── models/      # Database models
│   └── database/    # Database setup
├── frontend/        # Angular application
│   └── src/
│       ├── app/
│       ├── assets/
│       └── styles/
└── database/        # SQL scripts
```

## Setup Instructions

### Backend Setup
1. Install PHP 8.x and MySQL
2. Navigate to `backend/` directory
3. Import database: `mysql -u root -p < ../database/schema.sql`
4. Configure database in `backend/config/database.php`
5. Start PHP server: `php -S localhost:8000`

### Frontend Setup
1. Install Node.js and npm
2. Navigate to `frontend/` directory
3. Install dependencies: `npm install`
4. Start dev server: `ng serve`
5. Open browser: `http://localhost:4200`

## Default Credentials
- Admin: admin@eventbooking.ma / admin123
- User: user@eventbooking.ma / user123

## License
MIT License
