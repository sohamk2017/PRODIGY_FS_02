# Employee Management System - Setup Guide

## Prerequisites

This application requires:
- MongoDB database (local or cloud)
- Node.js 18+
- npm or yarn

## Environment Variables

Create a `.env.local` file in your project root with the following variables:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/employee-mgmt

# JWT Secret (change this to a secure random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Node Environment
NODE_ENV=development
```

### For Production:
- Use a secure MongoDB connection string (MongoDB Atlas, AWS, etc.)
- Generate a strong JWT_SECRET: `openssl rand -base64 32`
- Set `NODE_ENV=production`

## Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.local` template above
   - Update with your MongoDB connection string and JWT secret

3. **Run development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

4. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Creating the First Admin User

Since the app uses MongoDB, you'll need to create an admin user to log in. You have two options:

### Option 1: Using MongoDB Direct (Local Development)

If using MongoDB Compass or MongoDB Shell:

```javascript
// Insert admin user with password "password123"
// The password will be automatically hashed by the app
db.admins.insertOne({
  email: "admin@example.com",
  password: "password123", // Will be hashed before saving
  createdAt: new Date()
})
```

### Option 2: Using the Application

1. Modify the login route temporarily to allow user creation
2. Or use MongoDB Atlas UI to insert the admin document

## Features

### Authentication
- JWT-based authentication with httpOnly cookies
- Secure password hashing using bcrypt
- Protected routes that redirect to login

### Employee Management
- **Create** employees with all required fields
- **Read** employee list with search and filtering by department
- **Update** employee information
- **Delete** employees with confirmation

### Dashboard
- View key statistics (total employees, departments, average salary)
- Quick links to employee management
- Responsive design

## API Endpoints

All endpoints require authentication (valid JWT token in httpOnly cookie).

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/check` - Check authentication status

### Employees
- `GET /api/employees` - Get all employees (with search & filter)
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## File Structure

```
├── app/
│   ├── api/                    # API routes
│   │   └── auth/               # Authentication routes
│   │   └── employees/          # Employee CRUD routes
│   ├── dashboard/              # Dashboard page
│   ├── employees/              # Employees management page
│   ├── login/                  # Login page
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page (redirect)
├── components/
│   ├── dashboard-stats.tsx     # Stats component
│   ├── employee-form.tsx       # Add/Edit employee form
│   ├── employee-table.tsx      # Employee list table
│   ├── login-form.tsx          # Login form
│   └── sidebar.tsx             # Sidebar navigation
├── context/
│   └── auth-context.tsx        # Authentication context
├── lib/
│   ├── auth.ts                 # Auth utilities
│   ├── db.ts                   # Database connection
│   ├── jwt.ts                  # JWT utilities
│   └── models.ts               # Mongoose schemas
└── proxy.ts                    # Route middleware
```

## Troubleshooting

### "MongoDB connection failed"
- Ensure MongoDB is running locally or check your cloud connection string
- Verify `MONGODB_URI` is correct in `.env.local`

### "JWT verification failed"
- Clear browser cookies and log in again
- Ensure `JWT_SECRET` matches between login and API routes

### "Email already exists"
- The email must be unique for each employee
- Try using a different email

### "Unauthorized" errors
- Ensure you're logged in (valid session cookie)
- Check if the JWT token has expired (7 days)

## Notes

- The app uses Next.js 16 with the App Router
- UI components are built with shadcn/ui and Tailwind CSS
- Validations are performed on both client and server side
- All passwords are hashed using bcrypt with salt rounds of 10

## Next Steps

1. Set up your MongoDB database
2. Configure environment variables
3. Create an admin user
4. Run the application
5. Start managing your employees!
