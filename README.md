# PHP + Composer + React (Vite) Starter Template

A minimal, beginner-friendly starter template combining PHP backend with React frontend, ready to run out of the box.

## 📁 Project Structure

```
project/
  ├── composer.json          # PHP dependencies and autoloading
  ├── public/                # Web root directory
  │   ├── index.php         # Main entry point
  │   ├── api/              # API endpoints
  │   │   └── hello.php     # Sample API endpoint
  │   └── assets/           # React build output (generated)
  ├── react/                # React frontend source
  │   ├── package.json      # Node dependencies
  │   ├── vite.config.js    # Vite configuration
  │   ├── index.html        # HTML template
  │   └── src/              # React source code
  │       ├── main.jsx      # React entry point
  │       ├── App.jsx       # Main App component
  │       ├── App.css       # App styles
  │       └── index.css     # Global styles
  └── src/                  # PHP source (for PSR-4 autoloading)
```

## 🚀 Quick Start

### Prerequisites

- PHP 7.4 or higher
- Composer
- Node.js 16+ and npm

### Installation Steps

#### 1. Install PHP Dependencies

```bash
composer install
```

#### 2. Install React Dependencies

```bash
cd react
npm install
```

#### 3. Build React App

```bash
npm run build
```

This compiles your React app and outputs it to `public/assets/`.

#### 4. Start PHP Server

Go back to the project root and start PHP's built-in server:

```bash
cd ..
php -S localhost:8000 router.php
```

Or alternatively:

```bash
php -S localhost:8000 -t public public/index.php
```

#### 5. Open in Browser

Navigate to [http://localhost:8000](http://localhost:8000)

You should see the React app displaying a message fetched from the PHP API!

## 🛠️ Development Workflow

### Option 1: Production Mode (Recommended for Testing)

1. Build React: `cd react && npm run build`
2. Start PHP server: `php -S localhost:8000 router.php`
3. Visit: http://localhost:8000

### Option 2: Development Mode (Hot Reload)

For React development with hot module replacement:

1. Start PHP server: `php -S localhost:8000 router.php`
2. In another terminal: `cd react && npm run dev`
3. Visit: http://localhost:5173 (Vite dev server with API proxy)

The Vite dev server will proxy API calls to the PHP backend at `localhost:8000`.

## 📡 API Endpoints

### GET /api/hello

Sample endpoint that returns JSON.

**Response:**

```json
{
  "message": "Hello from PHP backend!",
  "timestamp": "2024-12-11 10:30:45",
  "status": "success"
}
```

## 🎨 Customization

### Adding New API Endpoints

1. Create a new PHP file in `public/api/`
2. Example: `public/api/users.php`
3. Access it at: `/api/users`

### Modifying React App

1. Edit files in `react/src/`
2. Rebuild: `npm run build` (or use dev mode)
3. Refresh browser

### Adding PHP Classes

1. Create classes in the `src/` directory
2. Use namespace `App\YourClass`
3. Composer will autoload them via PSR-4

## 📦 Build for Production

```bash
cd react
npm run build
```

Deploy the following to your server:

- `composer.json` and `composer.lock`
- `public/` directory (including built assets)
- `vendor/` directory (or run `composer install --no-dev` on server)
- `src/` directory (if using custom PHP classes)

Configure your web server (Apache/Nginx) to point to the `public/` directory.

## 🧹 Clean Build

To rebuild from scratch:

```bash
# Clean React build
rm -rf public/assets/*

# Rebuild
cd react
npm run build
```

## 🤝 Contributing

Feel free to fork, modify, and use this template for your projects!

## 📝 License

MIT License - feel free to use this template for any purpose.

---

**Happy Coding! 🚀**
