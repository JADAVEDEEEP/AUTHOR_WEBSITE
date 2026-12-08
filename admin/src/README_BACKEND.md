> LEGACY FIGMA EXPORT DOCUMENTATION. Some routes and configuration are superseded by the root README.md. Do not deploy from these older instructions.

# Backend API Documentation
## Anubhav Raval Admin System

Complete reference for all backend endpoints and data structures.

---

## 🌐 Base URL

```
https://{projectId}.supabase.co/functions/v1/make-server-496a46c9
```

All endpoints are prefixed with `/make-server-496a46c9/`

---

## 🔐 Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer {accessToken}
```

The token is obtained from the login endpoint and stored in localStorage.

---

## 📡 API Endpoints

### **Authentication Endpoints**

#### `POST /auth/register`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "User Name"
}
```

**Response (Success - 200):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "name": "User Name"
  }
}
```

**Response (Error - 400):**
```json
{
  "error": "Email, password, and name are required"
}
```

**Validation:**
- Email must be valid format
- Password must be at least 6 characters
- Name is required

---

#### `POST /auth/login`

Authenticate a user and receive access token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (Success - 200):**
```json
{
  "message": "Login successful",
  "accessToken": "jwt-token-here",
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "name": "User Name",
    "role": "admin",
    "membershipActive": true,
    "membershipExpiry": "2025-11-17T00:00:00.000Z",
    "redeemedCodes": ["AR-9X72K-DREAM"]
  }
}
```

**Response (Error - 401):**
```json
{
  "error": "Invalid credentials"
}
```

---

#### `GET /auth/me`

Get current authenticated user information.

**Headers Required:**
```
Authorization: Bearer {accessToken}
```

**Response (Success - 200):**
```json
{
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "name": "User Name",
    "role": "admin",
    "membershipActive": true,
    "membershipExpiry": "2025-11-17T00:00:00.000Z",
    "redeemedCodes": ["AR-9X72K-DREAM"],
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Response (Error - 401):**
```json
{
  "error": "Unauthorized"
}
```

---

### **Books Endpoints**

#### `GET /books`

Get all books (public endpoint).

**Response (Success - 200):**
```json
{
  "books": [
    {
      "id": "book-id-1",
      "title": "The Alchemist's Tale",
      "tagline": "A journey of transformation",
      "description": "Full book description...",
      "coverImage": "https://example.com/cover.jpg",
      "categories": ["Fiction", "Fantasy"],
      "buyLinks": [
        {
          "platform": "Amazon",
          "url": "https://amazon.com/..."
        }
      ],
      "releaseDate": "2024-01-15",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

#### `GET /books/:id`

Get a single book by ID.

**Response (Success - 200):**
```json
{
  "book": {
    "id": "book-id-1",
    "title": "The Alchemist's Tale",
    // ... all book fields
  }
}
```

**Response (Error - 404):**
```json
{
  "error": "Book not found"
}
```

---

#### `POST /admin/books`

Create a new book (Admin only).

**Headers Required:**
```
Authorization: Bearer {adminAccessToken}
```

**Request Body:**
```json
{
  "title": "New Book",
  "tagline": "Book tagline",
  "description": "Book description",
  "coverImage": "https://example.com/cover.jpg",
  "categories": ["Fiction", "Adventure"],
  "buyLinks": [
    {
      "platform": "Amazon",
      "url": "https://amazon.com/..."
    }
  ],
  "releaseDate": "2024-06-01"
}
```

**Response (Success - 200):**
```json
{
  "message": "Book created successfully",
  "book": {
    "id": "generated-id",
    // ... all book fields including timestamps
  }
}
```

**Response (Error - 403):**
```json
{
  "error": "Admin access required"
}
```

---

#### `PUT /admin/books/:id`

Update an existing book (Admin only).

**Headers Required:**
```
Authorization: Bearer {adminAccessToken}
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  // ... any fields to update
}
```

**Response (Success - 200):**
```json
{
  "message": "Book updated successfully",
  "book": {
    // ... updated book object
  }
}
```

---

#### `DELETE /admin/books/:id`

Delete a book (Admin only).

**Headers Required:**
```
Authorization: Bearer {adminAccessToken}
```

**Response (Success - 200):**
```json
{
  "message": "Book deleted successfully"
}
```

---

### **Stories Endpoints**

#### `GET /stories`

Get all stories. Results filtered based on user's membership status.

**Headers (Optional):**
```
Authorization: Bearer {accessToken}
```

**Filtering Logic:**
- No auth → Only public stories
- Auth but no membership → Only public stories
- Auth with active membership → All stories (public + premium)

**Response (Success - 200):**
```json
{
  "stories": [
    {
      "id": "story-id-1",
      "title": "A Tale of Wonder",
      "hook": "It all began with a question...",
      "content": "Full story content...",
      "tags": ["inspiration", "creativity"],
      "visibility": "public",
      "published": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

#### `GET /stories/:id`

Get a single story. Checks membership if story is premium.

**Headers (Optional for public stories):**
```
Authorization: Bearer {accessToken}
```

**Response (Success - 200):**
```json
{
  "story": {
    "id": "story-id-1",
    "title": "A Tale of Wonder",
    // ... all story fields
  }
}
```

**Response (Error - 403):**
```json
{
  "error": "Membership required to access this story"
}
```

or

```json
{
  "error": "Active membership required"
}
```

---

#### `POST /admin/stories`

Create a new story (Admin only).

**Headers Required:**
```
Authorization: Bearer {adminAccessToken}
```

**Request Body:**
```json
{
  "title": "New Story",
  "hook": "An engaging opening line...",
  "content": "Full story content here...",
  "tags": ["inspiration", "writing"],
  "visibility": "premium",
  "published": true
}
```

**Response (Success - 200):**
```json
{
  "message": "Story created successfully",
  "story": {
    "id": "generated-id",
    // ... all story fields
  }
}
```

---

#### `PUT /admin/stories/:id`

Update a story (Admin only).

**Headers Required:**
```
Authorization: Bearer {adminAccessToken}
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "visibility": "public",
  // ... any fields to update
}
```

**Response (Success - 200):**
```json
{
  "message": "Story updated successfully",
  "story": {
    // ... updated story object
  }
}
```

---

#### `DELETE /admin/stories/:id`

Delete a story (Admin only).

**Response (Success - 200):**
```json
{
  "message": "Story deleted successfully"
}
```

---

### **Shop/Products Endpoints**

#### `GET /shop`

Get all products (public endpoint).

**Response (Success - 200):**
```json
{
  "products": [
    {
      "id": "product-id-1",
      "title": "Signed Book",
      "price": 29.99,
      "description": "Signed first edition",
      "image": "https://example.com/product.jpg",
      "inventory": 50,
      "category": "Books",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

#### `GET /shop/:id`

Get a single product.

**Response (Success - 200):**
```json
{
  "product": {
    "id": "product-id-1",
    "title": "Signed Book",
    // ... all product fields
  }
}
```

---

#### `POST /admin/shop`

Create a new product (Admin only).

**Request Body:**
```json
{
  "title": "New Product",
  "price": 19.99,
  "description": "Product description",
  "image": "https://example.com/image.jpg",
  "inventory": 100,
  "category": "Merchandise"
}
```

**Response (Success - 200):**
```json
{
  "message": "Product created successfully",
  "product": {
    "id": "generated-id",
    // ... all product fields
  }
}
```

---

#### `PUT /admin/shop/:id`

Update a product (Admin only).

**Request Body:**
```json
{
  "price": 24.99,
  "inventory": 75,
  // ... any fields to update
}
```

**Response (Success - 200):**
```json
{
  "message": "Product updated successfully",
  "product": {
    // ... updated product object
  }
}
```

---

#### `DELETE /admin/shop/:id`

Delete a product (Admin only).

**Response (Success - 200):**
```json
{
  "message": "Product deleted successfully"
}
```

---

### **Membership Code Endpoints**

#### `POST /admin/membership/generate`

Generate new membership codes (Admin only).

**Request Body:**
```json
{
  "duration": "1year",
  "quantity": 5
}
```

**Valid Durations:**
- `"30days"`
- `"6months"`
- `"1year"`
- `"lifetime"`

**Response (Success - 200):**
```json
{
  "message": "5 code(s) generated successfully",
  "codes": [
    {
      "code": "AR-9X72K-DREAM",
      "duration": "1year",
      "status": "unused",
      "assignedTo": null,
      "createdBy": "admin-user-id",
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    // ... more codes
  ]
}
```

---

#### `GET /admin/membership/codes`

Get all membership codes (Admin only).

**Response (Success - 200):**
```json
{
  "codes": [
    {
      "code": "AR-9X72K-DREAM",
      "duration": "1year",
      "status": "used",
      "assignedTo": "user-id",
      "createdBy": "admin-id",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "redeemedAt": "2024-01-15T00:00:00.000Z"
    },
    // ... more codes
  ]
}
```

---

#### `POST /membership/redeem`

Redeem a membership code (Authenticated users).

**Request Body:**
```json
{
  "code": "AR-9X72K-DREAM"
}
```

**Response (Success - 200):**
```json
{
  "message": "Membership activated successfully",
  "membership": {
    "active": true,
    "expiry": "2025-01-01T00:00:00.000Z",
    "duration": "1year"
  }
}
```

**Response (Error - 404):**
```json
{
  "error": "Invalid code"
}
```

**Response (Error - 400):**
```json
{
  "error": "Code has already been used"
}
```

or

```json
{
  "error": "You have already redeemed this code"
}
```

---

#### `GET /membership/status`

Get current user's membership status (Authenticated users).

**Response (Success - 200):**
```json
{
  "membershipActive": true,
  "membershipExpiry": "2025-01-01T00:00:00.000Z",
  "redeemedCodes": ["AR-9X72K-DREAM", "AR-5H32L-LIGHT"]
}
```

---

### **User Management Endpoints**

#### `GET /admin/users`

Get all users (Admin only).

**Response (Success - 200):**
```json
{
  "users": [
    {
      "id": "user-id",
      "email": "user@example.com",
      "name": "User Name",
      "role": "user",
      "membershipActive": true,
      "membershipExpiry": "2025-01-01T00:00:00.000Z",
      "redeemedCodes": ["AR-9X72K-DREAM"],
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    // ... more users
  ]
}
```

---

#### `PUT /admin/users/:id`

Update a user's information (Admin only).

**Request Body:**
```json
{
  "name": "Updated Name",
  "role": "admin",
  // ... any fields to update (except password and id)
}
```

**Response (Success - 200):**
```json
{
  "message": "User updated successfully",
  "user": {
    // ... updated user object
  }
}
```

---

#### `POST /admin/users/:id/membership`

Manually activate or deactivate a user's membership (Admin only).

**Request Body:**
```json
{
  "active": true,
  "duration": "1year"
}
```

**Duration only required if `active: true`**

**Response (Success - 200):**
```json
{
  "message": "Membership activated successfully",
  "user": {
    // ... updated user object with new membership status
  }
}
```

---

### **Dashboard/Stats Endpoints**

#### `GET /admin/stats`

Get dashboard statistics (Admin only).

**Response (Success - 200):**
```json
{
  "stats": {
    "totalBooks": 15,
    "totalStories": 42,
    "totalProducts": 8,
    "totalCodes": 100,
    "usedCodes": 35,
    "totalUsers": 250,
    "activeMembers": 78
  }
}
```

---

### **Health Check**

#### `GET /health`

Check if the server is running.

**Response (Success - 200):**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

---

## 🔒 Authorization Middleware

### **requireAuth**

Verifies that the request includes a valid JWT token.

**Used on:**
- `/auth/me`
- `/stories` (for filtering)
- `/stories/:id` (for premium content)
- `/membership/redeem`
- `/membership/status`

### **requireAdmin**

Verifies that the user has admin role.

**Used on:**
- All `/admin/*` endpoints
- Create, update, delete operations
- User management
- Code generation
- Stats endpoint

---

## 📋 Data Models

### **User**
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
  membershipActive: boolean;
  membershipExpiry: string | null;
  redeemedCodes: string[];
  createdAt: string;
}
```

### **Book**
```typescript
interface Book {
  id: string;
  title: string;
  tagline: string;
  description: string;
  coverImage: string;
  categories: string[];
  buyLinks: Array<{
    platform: string;
    url: string;
  }>;
  releaseDate: string;
  createdAt: string;
  updatedAt: string;
}
```

### **Story**
```typescript
interface Story {
  id: string;
  title: string;
  hook: string;
  content: string;
  tags: string[];
  visibility: "public" | "premium";
  published: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### **Product**
```typescript
interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string;
  inventory: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}
```

### **MembershipCode**
```typescript
interface MembershipCode {
  code: string; // Format: AR-XXXXX-WORD
  duration: "30days" | "6months" | "1year" | "lifetime";
  status: "unused" | "used";
  assignedTo: string | null;
  createdBy: string;
  createdAt: string;
  redeemedAt?: string;
}
```

---

## 🛠️ Error Responses

All errors follow this format:

```json
{
  "error": "Error message description"
}
```

### **Common HTTP Status Codes**

- `200` - Success
- `400` - Bad Request (validation error, missing fields)
- `401` - Unauthorized (not logged in, invalid token)
- `403` - Forbidden (logged in but insufficient permissions)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error (server-side issue)

---

## 🧪 Testing with cURL

### **Register**
```bash
curl -X POST https://{projectId}.supabase.co/functions/v1/make-server-496a46c9/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

### **Login**
```bash
curl -X POST https://{projectId}.supabase.co/functions/v1/make-server-496a46c9/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### **Get Books**
```bash
curl https://{projectId}.supabase.co/functions/v1/make-server-496a46c9/books
```

### **Create Book (Admin)**
```bash
curl -X POST https://{projectId}.supabase.co/functions/v1/make-server-496a46c9/admin/books \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {accessToken}" \
  -d '{"title":"Test Book","tagline":"A test","description":"Testing"}'
```

---

## 📝 Notes

- All timestamps are in ISO 8601 format
- IDs are generated using timestamp + random string
- JWT tokens don't expire by default (managed by Supabase)
- Membership expiry is checked in real-time
- Code redemption is atomic (prevents race conditions)

---

## 🎯 Rate Limiting

Currently, there's no rate limiting implemented. For production, consider:
- Adding rate limits per IP
- Throttling authentication attempts
- Limiting bulk operations

---

This documentation covers all backend endpoints and data structures. For frontend integration examples, see `/utils/api.ts`.
