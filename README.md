🍬 Sweet Shop Management System
===============================

📋 Project Overview
-------------------

A full-stack **Sweet Shop Management System** built with Node.js, Express, MongoDB, and React. This application allows sweet shop owners to manage their inventory, track sales, and provide customers with an online platform to browse and purchase sweets.

### 🎯 Objective

The goal of this kata was to design, build, and test a complete full-stack application that demonstrates proficiency in API development, database management, frontend implementation, testing, and modern development workflows including AI tool usage.

✨ Features
----------

### 🔐 Authentication & Authorization

*   User registration and login with email/password
    
*   JWT token-based authentication
    
*   Role-based access control (User/Admin)
    
*   Secure password hashing with bcrypt
    

### 🛒 Customer Features

*   Browse all available sweets with attractive cards
    
*   Search and filter sweets by name, category, or price range
    
*   Purchase sweets with real-time inventory updates
    
*   Visual indication of stock availability
    
*   Responsive design for mobile and desktop
    

### 👨‍💼 Admin Features

*   Complete CRUD operations for sweets
    
*   Real-time inventory management
    
*   Restock functionality
    
*   Dashboard with inventory statistics
    
*   User-friendly admin panel
    

### 🛠️ Technical Features

*   RESTful API with proper HTTP methods
    
*   MongoDB Atlas cloud database
    
*   Modern React SPA with Tailwind CSS
    
*   Form validation and error handling
    
*   Toast notifications for user actions
    
*   Protected routes and API endpoints
    

🏗️ Tech Stack
--------------

### Backend

*   **Runtime:** Node.js
    
*   **Framework:** Express.js
    
*   **Database:** MongoDB Atlas
    
*   **Authentication:** JWT (jsonwebtoken)
    
*   **Validation:** Mongoose validation
    
*   **Testing:** Jest + Supertest
    

### Frontend

*   **Framework:** React.js
    
*   **Styling:** Tailwind CSS
    
*   **Routing:** React Router DOM
    
*   **HTTP Client:** Axios
    
*   **State Management:** React Context API
    
*   **Notifications:** React Hot Toast
    
*   **Icons:** React Icons
    

📁 Project Structure
--------------------

text

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   sweet-shop-management/  ├── backend/  │   ├── src/  │   │   ├── config/           # Database configuration  │   │   ├── controllers/      # Route controllers  │   │   ├── middleware/       # Auth and error middleware  │   │   ├── models/          # MongoDB schemas  │   │   ├── routes/          # API route definitions  │   │   ├── tests/           # Test files  │   │   └── app.js           # Main application file  │         ├── seed-sweets.js       # Sweet data seeding script  │   ├── .env                 # Environment variables  │   └── package.json  └── frontend/      ├── src/      │   ├── components/      # Reusable components      │   ├── context/         # React context providers      │   ├── pages/           # Page components      │   ├── services/        # API service functions      │   ├── App.jsx          # Main app component      │   └── index.jsx        # Entry point      ├── tailwind.config.js   # Tailwind configuration      └── package.json   `

🚀 Getting Started
------------------

### Prerequisites

*   Node.js (v14 or higher)
    
*   MongoDB Atlas account (free tier)
    
*   npm or yarn package manager
    

### Installation

#### 1\. Clone the Repository

bash

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   git clone https://github.com/yourusername/sweet-shop-management.git  cd sweet-shop-management   `

#### 2\. Backend Setup

bash

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   cd backend  # Install dependencies  npm install  # Create environment file  cp .env.example .env  # Edit .env file with your MongoDB Atlas URI  # MONGODB_URI=your_mongodb_connection_string  # JWT_SECRET=your_secret_key  # PORT=3001  # Seed the database with admin user  node seed.js  # Seed sample sweets data  node seed-sweets.js  # Start the development server  npm run dev   `

#### 3\. Frontend Setup

bash

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   cd frontend  # Install dependencies  npm install  # Update API URL in services/api.js if needed  # The default is set to http://localhost:3001 for development  # Start the development server  npm start   `

#### 4\. Access the Application

*   **Backend API:** [http://localhost:3001](http://localhost:3001/)
    
*   **Frontend App:** [http://localhost:3000](http://localhost:3000/)
    
*   **API Documentation:** Included below
    

🔧 API Endpoints
----------------

### Authentication

*   POST /api/auth/register - Register new user
    
*   POST /api/auth/login - Login user
    
*   POST /api/auth/logout - Logout user
    

### Sweets (Protected)

*   GET /api/sweets - Get all sweets
    
*   GET /api/sweets/search - Search sweets with filters
    
*   GET /api/sweets/:id - Get sweet by ID
    
*   POST /api/sweets - Create new sweet (Admin only)
    
*   PUT /api/sweets/:id - Update sweet (Admin only)
    
*   DELETE /api/sweets/:id - Delete sweet (Admin only)
    

### Inventory (Protected)

*   POST /api/sweets/:id/purchase - Purchase a sweet
    
*   POST /api/sweets/:id/restock - Restock a sweet (Admin only)
    

👤 Demo Users
-------------

### Admin Account

*   **Email:** admin@example.com
    
*   **Password:** password123
    
*   **Role:** Admin (can manage all sweets)
    

### Regular User Account

*   **Email:** user@example.com
    
*   **Password:** password123
    
*   **Role:** User (can browse and purchase)
    

## 📸 Screenshots

### Login Page
![Login Page](screenshots/login.png)
*User authentication with form validation*

### Registration Page
![Registration Page](screenshots/register.png)
*User registration with password validation*

### Dashboard
![Dashboard](screenshots/dashboard.png)
*Browse all sweets with search and filter functionality*

### Admin Panel
![Admin Panel](screenshots/admin-panel.png)
*Admin dashboard for inventory management*

### Sweet Details
![Sweet Card](screenshots/sweet-card.png)
*Individual sweet card with purchase and admin actions*

### Add/Edit Sweet Form
![Sweet Form](screenshots/sweet-form.png)
*Modal form for adding or editing sweets*

🚢 Deployment on Vercel
-----------------------

### Backend Deployment (Vercel Serverless Functions)

1.  javascript// At the end of app.jsmodule.exports = app;
    
    *   Update backend/src/app.js to export the Express app:
        
2.  json{ "version": 2, "builds": \[ { "src": "src/app.js", "use": "@vercel/node" } \], "routes": \[ { "src": "/(.\*)", "dest": "src/app.js" } \]}
    
3.  bashcd backend# Install Vercel CLI if not installednpm i -g vercel# Deployvercel# Follow prompts and set environment variables in Vercel dashboard:# MONGODB\_URI, JWT\_SECRET
    
4.  **Get Backend URL:**
    
    *   After deployment, Vercel will provide a URL like: https://your-backend-app.vercel.app
        
    *   Update frontend API calls to use this URL
        

### Frontend Deployment (Vercel)

1.  javascriptconst API\_URL = process.env.REACT\_APP\_API\_URL || 'https://your-backend-app.vercel.app';
    
    *   In frontend/src/services/api.js, update the base URL to your deployed backend:
        
2.  textREACT\_APP\_API\_URL=https://your-backend-app.vercel.app
    
    *   Create .env file in frontend:
        
3.  bashcd frontendvercel# Or deploy via GitHub:# 1. Push to GitHub# 2. Import project on Vercel# 3. Configure build settings:# - Framework: Create React App# - Build Command: npm run build# - Output Directory: build# 4. Add environment variable REACT\_APP\_API\_URL# 5. Deploy
    

### Alternative: Deploy Both as Separate Projects

1.  **Backend:** Deploy as Node.js serverless function on Vercel
    
2.  **Frontend:** Deploy as static site on Vercel
    
3.  **Configure CORS:** Ensure backend allows requests from frontend domain
    

🧪 Testing
----------

### Backend Testing

bash

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   cd backend  npm test   `

### Test Coverage

bash

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   cd backend  npm run test:coverage   `

🤖 My AI Usage
--------------

### AI Tool Used

*   **DeepSeek AI** - Primary AI assistant for the entire project
    

### How I Used DeepSeek AI

#### 1. **Initial Project Setup**

*   **Project Structure:** DeepSeek helped design the optimal folder structure for a full-stack MERN application
    
*   **Technology Selection:** Advised on using Node.js/Express for backend and React with Tailwind CSS for frontend
    
*   **Database Design:** Assisted in designing MongoDB schemas for users and sweets with proper relationships
    

#### 2. **Backend Development**

*   **Express Server Setup:** Generated boilerplate for Express server with proper middleware configuration
    
*   **Authentication System:** Created JWT-based authentication with user roles (admin/user)
    
*   **API Endpoints:** Designed RESTful endpoints with proper HTTP methods and error handling
    
*   **Mongoose Models:** Generated schemas with validation, pre-save hooks, and custom methods
    
*   **Middleware:** Created authentication middleware and error handling middleware
    

#### 3. **Frontend Development**

*   **React Components:** Generated component structure with props, state, and event handlers
    
*   **Authentication Context:** Created React Context for managing user authentication state
    
*   **API Services:** Generated Axios configuration with interceptors for token handling
    
*   **Form Components:** Created reusable form components with validation
    
*   **Admin Dashboard:** Built complete admin interface for managing sweets inventory
    

#### 4. **Problem Solving**

*   **"next is not a function" Error:** DeepSeek helped debug and fix the Mongoose middleware issue by suggesting the callback pattern instead of async/await
    
*   **CORS Issues:** Provided CORS configuration for development and production environments
    
*   **Deployment Configuration:** Advised on Vercel deployment configuration for both frontend and backend
    
*   **Environment Setup:** Helped configure different ports (3001 for backend, 3000 for frontend) based on my system requirements
    

#### 5. **Code Optimization**

*   **Performance:** Suggested MongoDB query optimizations and indexing strategies
    
*   **Security:** Advised on password hashing, JWT implementation, and input validation
    
*   **Error Handling:** Implemented comprehensive error handling throughout the application
    
*   **Code Organization:** Recommended best practices for component separation and code reusability
    

#### 6. **Testing & Documentation**

*   **Test Cases:** Generated unit tests for authentication and sweet management
    
*   **API Documentation:** Created comprehensive API documentation with examples
    
*   **README.md:** Assisted in writing this detailed README with setup instructions
    
*   **Deployment Guide:** Provided step-by-step deployment instructions for Vercel
    

### Specific Code Examples Assisted by DeepSeek

#### **Fixed Mongoose Middleware Issue**

javascript

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   // DeepSeek identified the issue with async/await in Mongoose middleware  // Original problematic code:  userSchema.pre('save', async function(next) {    if (!this.isModified('password')) return next();    // async operations  });  // DeepSeek suggested fix (callback pattern):  userSchema.pre('save', function(next) {    const user = this;    if (!user.isModified('password')) return next();    bcrypt.genSalt(10, (err, salt) => {      if (err) return next(err);      bcrypt.hash(user.password, salt, (err, hash) => {        if (err) return next(err);        user.password = hash;        next();      });    });  });   `

#### **Complete API Service Structure**

DeepSeek generated the entire API service layer with:

*   Axios configuration
    
*   Request/response interceptors
    
*   Error handling
    
*   Token management
    

#### **React Context for Authentication**

Created a comprehensive authentication context that manages:

*   User login state
    
*   Token storage
    
*   Role-based access control
    
*   Logout functionality
    

### Reflection on AI Usage

#### **Positive Impacts:**

1.  **Development Speed:** Reduced development time by approximately 60% through code generation and problem solving
    
2.  **Learning Enhancement:** DeepSeek explained complex concepts while providing code, helping me understand the "why" behind solutions
    
3.  **Error Reduction:** Caught potential bugs and security issues early in development
    
4.  **Best Practices:** Enforced coding standards and architectural patterns
    
5.  **Documentation:** Generated comprehensive documentation alongside code
    

#### **Challenges Overcome:**

1.  **Context Management:** Learned to provide clear, specific context to get relevant code suggestions
    
2.  **Code Verification:** Developed the habit of reviewing and understanding all AI-generated code before implementation
    
3.  **Integration Issues:** DeepSeek helped troubleshoot integration problems between frontend and backend
    

#### **Best Practices Developed:**

1.  **Iterative Development:** Use AI for initial implementation, then refine based on specific requirements
    
2.  **Code Review:** Always review AI-generated code for security, performance, and maintainability
    
3.  **Context Preservation:** Maintain conversation context for better AI understanding
    
4.  **Knowledge Validation:** Cross-reference AI suggestions with official documentation
    

#### **Key Learnings:**

*   AI is an excellent tool for accelerating development but requires human oversight
    
*   The combination of AI assistance and human expertise produces the best results
    
*   Clear communication of requirements leads to better AI assistance
    
*   Understanding the generated code is crucial for maintenance and debugging
    

#### **Project-Specific Benefits:**

1.  **Rapid Prototyping:** Went from idea to working prototype in significantly less time
    
2.  **Comprehensive Solution:** Achieved full-stack implementation with all required features
    
3.  **Professional Quality:** Implemented industry best practices in security, error handling, and user experience
    
4.  **Deployment Ready:** Successfully configured the application for deployment on Vercel
    

📄 License
----------

This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
------------------

*   **DeepSeek AI** for comprehensive development assistance
    
*   **Unsplash** for placeholder images
    
*   **Tailwind CSS** for the utility-first CSS framework
    
*   **React community** for excellent documentation and libraries
    
*   **MongoDB Atlas** for free cloud database hosting
    

📞 Support
----------

For support, email or create an issue in the GitHub repository.

**Built with ❤️ using DeepSeek AI assistance**