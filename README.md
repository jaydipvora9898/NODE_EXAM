# Culinary Recipe Sharing API Documentation

This project is a REST API for a recipe sharing platform with JWT authentication, role-based access control, and multiuser support.

## Base URL
`http://localhost:5000/api`

---

## 1. Authentication (`/auth`)

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| POST | `/register` | Register a new user (admin/user) | Public |
| POST | `/login` | Login user and get JWT token | Public |
| GET | `/logout` | Logout user and clear cookie | Public |

---

## 2. Recipes (`/recipes`)

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| GET | `/` | Get all recipes (populated with author & comments) | Public |
| POST | `/` | Create a new recipe | Protected (User/Admin) |
| GET | `/myrecipes` | Get all recipes created by the logged-in user | Protected (User/Admin) |
| GET | `/:id` | Get details of a single recipe | Public |
| PUT | `/:id` | Update a recipe | Protected (Owner/Admin) |
| DELETE | `/:id` | Delete a recipe | Protected (Owner/Admin) |

---

## 3. Comments (`/comments`)

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| POST | `/:recipeId` | Add a comment to a specific recipe | Protected (User/Admin) |
| DELETE | `/:id` | Delete a specific comment | Protected (Owner/Admin) |

---

## 4. Models & Relationships

- **User**: Stores username, hashed password, role, and a reference to their recipes.
- **Recipe**: Stores title, description, ingredients, instructions, author (ref to User), and comments (ref to Comments).
- **Comment**: Stores text, author (ref to User), and recipe (ref to Recipe).

## Authentication Details
- Uses **JWT (JSON Web Token)** for authentication.
- Tokens are sent via **Cookies** and the response body.
- Role-based access ensures only authorized users can perform specific actions.
