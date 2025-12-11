# 🚀 Complete Running Instructions

## Quick Setup (First Time Only)

### Step 1: Install PHP Dependencies
```bash
composer install
```

### Step 2: Install React Dependencies
```bash
cd react
npm install
```

---

## 🎯 How to Run the Project

You have **TWO options** depending on what you're working on:

### **Option A: Production Mode** (Recommended for testing the full stack)

This runs the built React app served by PHP.

**Steps:**

1. **Build the React app** (only needed when you change React code):
   ```bash
   cd react
   npm run build
   cd ..
   ```

2. **Start the PHP backend server**:
   ```bash
   php -S localhost:8000 router.php
   ```

3. **Open your browser**:
   - Navigate to: http://localhost:8000
   - You should see the React app with data from PHP API

4. **To stop**: Press `Ctrl+C` in the terminal

---

### **Option B: Development Mode** (For active React development)

This runs Vite's dev server with hot reload for React, while PHP handles API requests.

**Steps:**

1. **Terminal 1 - Start PHP backend**:
   ```bash
   php -S localhost:8000 router.php
   ```

2. **Terminal 2 - Start React dev server**:
   ```bash
   cd react
   npm run dev
   ```

3. **Open your browser**:
   - Navigate to: http://localhost:5173 (Vite dev server)
   - React changes reload instantly
   - API calls are proxied to PHP at localhost:8000

4. **To stop**: Press `Ctrl+C` in both terminals

---

## 🧪 Testing the API Endpoints

### Available Endpoints:

1. **GET /api/hello**
   - Returns a welcome message and timestamp
   - Automatically called when the page loads

2. **GET /api/user**
   - Returns sample user data
   - Click "Fetch User Data" button to test

### Testing in Browser:

1. **Visit**: http://localhost:8000 (or http://localhost:5173 in dev mode)

2. **You should see**:
   - Welcome message from `/api/hello` displayed automatically
   - A button to fetch user data from `/api/user`
   - Click the button to see user information

### Testing with cURL:

```bash
# Test hello endpoint
curl http://localhost:8000/api/hello

# Test user endpoint
curl http://localhost:8000/api/user
```

### Testing in Browser DevTools:

```javascript
// Open browser console and test directly
fetch('/api/hello').then(r => r.json()).then(console.log)
fetch('/api/user').then(r => r.json()).then(console.log)
```

---

## 📁 Project Structure

```
php-composer-react/
├── router.php              ← Routes all requests
├── composer.json           ← PHP dependencies
├── public/                 ← Web root
│   ├── index.php          ← Main entry point
│   ├── api/               ← API endpoints
│   │   ├── hello.php      ← GET /api/hello
│   │   └── user.php       ← GET /api/user
│   └── assets/            ← Built React files (after npm run build)
└── react/                 ← React source
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx        ← Main component (calls both APIs)
        └── ...
```

---

## 🎨 What Each Endpoint Does

### `/api/hello`
- **Purpose**: Simple greeting endpoint
- **Response**:
  ```json
  {
    "message": "Hello from PHP backend!",
    "timestamp": "2024-12-11 22:00:00",
    "status": "success"
  }
  ```

### `/api/user`
- **Purpose**: Returns user profile data
- **Response**:
  ```json
  {
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "developer"
    },
    "timestamp": "2024-12-11 22:00:00",
    "status": "success"
  }
  ```

---

## 🔧 Common Issues & Solutions

### Issue: API returns 404
**Solution**: Make sure you're using `router.php`:
```bash
php -S localhost:8000 router.php
```
NOT: `php -S localhost:8000 -t public`

### Issue: React shows old content
**Solution**: Rebuild React:
```bash
cd react
npm run build
cd ..
```
Then restart PHP server.

### Issue: "Failed to fetch from API"
**Solutions**:
1. Make sure PHP server is running
2. Check browser console for errors
3. Test API directly: `curl http://localhost:8000/api/hello`

### Issue: Port 8000 already in use
**Solution**: Use a different port:
```bash
php -S localhost:8080 router.php
```
Then update Vite proxy in `react/vite.config.js`

---

## 📝 Next Steps - Adding Your Own Routes

### Add a New API Endpoint:

1. **Create** `public/api/your-endpoint.php`:
   ```php
   <?php
   header('Content-Type: application/json');
   
   $response = ['data' => 'your data'];
   echo json_encode($response);
   ```

2. **Access** at: `/api/your-endpoint`

### Call from React:

```javascript
fetch('/api/your-endpoint')
  .then(r => r.json())
  .then(data => console.log(data))
```

---

## 🎉 You're All Set!

Choose your mode:
- **Testing/Production**: Run Option A
- **Active Development**: Run Option B

Happy coding! 🚀

