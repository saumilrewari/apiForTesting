# API For Testing

A practice REST API with **all HTTP methods** to learn and practice API testing.

## HTTP Methods Covered

| Method | Purpose | Example Use |
|--------|---------|-------------|
| **GET** | Retrieve data | Fetch all users or a single user by ID |
| **POST** | Create new resource | Add a new user or product |
| **PUT** | Full replace | Replace entire resource (all fields) |
| **PATCH** | Partial update | Update only specific fields |
| **DELETE** | Remove resource | Delete a user or product |
| **HEAD** | Get headers only | Check existence without body (like GET but no response body) |
| **OPTIONS** | Get allowed methods | CORS preflight, discover what methods are supported |

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start the server

```bash
npm start
```

The API runs at **http://localhost:3000**

### 3. Import into Postman

- Open Postman
- File → Import → Select `postman_collection.json`
- All requests are organized by HTTP method

## Endpoints

| Resource | Collection (list all) | Single item (by ID) |
|----------|------------------------|---------------------|
| **Users** | `GET /users` | `GET /users/:id` |
| **Products** | `GET /products` | `GET /products/:id` |

All methods (GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS) work on these endpoints.

## Practice Exercises for Junior QA

### Level 1: Basic CRUD
1. **GET** all users and verify the response structure
2. **POST** a new user and verify 201 status and returned object
3. **GET** the new user by ID to confirm it was created
4. **PATCH** the user (change email only) and verify partial update
5. **DELETE** the user and verify 200 response

### Level 2: Edge Cases
1. **GET** `/users/999` — expect 404 Not Found
2. **DELETE** non-existent resource — expect 404
3. **POST** with invalid/missing required fields — observe validation behavior
4. **PUT** vs **PATCH** — create a user, then use PUT (full replace) vs PATCH (partial) and compare

### Level 3: Headers & Metadata
1. **HEAD** `/users` — verify no body, check `X-Total-Count` header
2. **HEAD** `/users/1` — verify 200 for existing, 404 for non-existing
3. **OPTIONS** `/users` — verify `Allow` header lists: GET, POST, HEAD, OPTIONS
4. **OPTIONS** `/users/1` — verify PUT, PATCH, DELETE are allowed

### Level 4: Automation
- Write tests in Postman (Tests tab) using `pm.test()` and `pm.expect()`
- Export and run with Newman: `npx newman run postman_collection.json`
- Try REST Assured, Karate, or pytest-requests for code-based API tests

## Quick cURL Examples

```bash
# GET all users
curl http://localhost:3000/users

# GET single user
curl http://localhost:3000/users/1

# POST create user
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"role\":\"User\"}"

# PUT replace user
curl -X PUT http://localhost:3000/users/1 -H "Content-Type: application/json" -d "{\"name\":\"Updated\",\"email\":\"up@example.com\",\"role\":\"Admin\"}"

# PATCH partial update
curl -X PATCH http://localhost:3000/users/1 -H "Content-Type: application/json" -d "{\"email\":\"new@example.com\"}"

# DELETE user
curl -X DELETE http://localhost:3000/users/3

# HEAD (headers only)
curl -I http://localhost:3000/users

# OPTIONS (allowed methods)
curl -X OPTIONS http://localhost:3000/users -v
```

## Data Persistence

Data is stored in `db.json`. Changes from POST, PUT, PATCH, and DELETE are saved to this file. You can reset the data by restoring the original `db.json` from the project.

## License

MIT
