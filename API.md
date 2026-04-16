# API Documentation - AI Prompt Library

Complete API reference for the Django backend.

---

## Base URL

```
http://localhost:8000
```

---

## Endpoints

### 1. Get All Prompts

**Endpoint:** `GET /prompts/`

**Description:** Retrieve all prompts from the database.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
None

**Response Status:** `200 OK`

**Response Format:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Python List Comprehension",
      "content": "Create a list of squares for numbers 1-10: [x**2 for x in range(1, 11)]",
      "complexity": 3,
      "created_at": "2024-04-16T10:30:00Z",
      "view_count": 5
    },
    {
      "id": 2,
      "title": "Advanced Machine Learning",
      "content": "Implement a transformer model from scratch...",
      "complexity": 9,
      "created_at": "2024-04-16T11:15:00Z",
      "view_count": 2
    }
  ],
  "count": 2
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:8000/prompts/
```

**JavaScript/Fetch Example:**
```javascript
fetch('http://localhost:8000/prompts/')
  .then(response => response.json())
  .then(data => console.log(data));
```

---

### 2. Create a New Prompt

**Endpoint:** `POST /prompts/`

**Description:** Create a new prompt with validation.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "React State Management",
  "content": "Use the useState hook to manage component state in React. Example: const [count, setCount] = useState(0);",
  "complexity": 5
}
```

**Validation Rules:**
- `title`: Required, minimum 3 characters, maximum 255 characters
- `content`: Required, minimum 10 characters
- `complexity`: Required, integer between 1 and 10

**Response Status:** `201 Created`

**Success Response:**
```json
{
  "success": true,
  "message": "Prompt created successfully",
  "data": {
    "id": 3,
    "title": "React State Management",
    "content": "Use the useState hook to manage component state in React. Example: const [count, setCount] = useState(0);",
    "complexity": 5,
    "created_at": "2024-04-16T12:00:00Z",
    "view_count": 0
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "errors": {
    "title": "Title must be at least 3 characters long",
    "complexity": "Complexity must be between 1 and 10"
  }
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:8000/prompts/ \
  -H "Content-Type: application/json" \
  -d '{
    "title": "React State Management",
    "content": "Use the useState hook to manage component state in React. Example: const [count, setCount] = useState(0);",
    "complexity": 5
  }'
```

**JavaScript/Fetch Example:**
```javascript
const data = {
  title: "React State Management",
  content: "Use the useState hook to manage component state in React...",
  complexity: 5
};

fetch('http://localhost:8000/prompts/', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(data)
})
  .then(response => response.json())
  .then(data => console.log(data));
```

**Python Requests Example:**
```python
import requests

data = {
    'title': 'React State Management',
    'content': 'Use the useState hook to manage component state in React...',
    'complexity': 5
}

response = requests.post('http://localhost:8000/prompts/', json=data)
print(response.json())
```

---

### 3. Get a Single Prompt

**Endpoint:** `GET /prompts/<id>/`

**Description:** Retrieve a single prompt by ID. **Note:** This endpoint increments the view count.

**URL Parameters:**
- `id` (integer, required): The ID of the prompt

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
None

**Response Status:** `200 OK`

**Response Format:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Python List Comprehension",
    "content": "Create a list of squares for numbers 1-10: [x**2 for x in range(1, 11)]",
    "complexity": 3,
    "created_at": "2024-04-16T10:30:00Z",
    "view_count": 6
  }
}
```

**Error Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Prompt with ID 999 not found"
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:8000/prompts/1/
```

**JavaScript/Fetch Example:**
```javascript
fetch('http://localhost:8000/prompts/1/')
  .then(response => response.json())
  .then(data => console.log(data));
```

**Python Requests Example:**
```python
import requests

response = requests.get('http://localhost:8000/prompts/1/')
print(response.json())
```

---

## Error Responses

All error responses include a `success: false` field with either an `error` or `errors` object.

### Common Error Codes

| Status | Code | Message | Cause |
|--------|------|---------|-------|
| 400 | Bad Request | Invalid JSON or validation error | Malformed request or missing/invalid fields |
| 404 | Not Found | Prompt with ID X not found | Requesting a prompt that doesn't exist |
| 500 | Server Error | Internal server error | Unexpected server issue |

**Error Response Format:**
```json
{
  "success": false,
  "error": "Error message here"
}
```

---

## Request/Response Examples

### Example 1: Create a Prompt with Invalid Data

**Request:**
```bash
curl -X POST http://localhost:8000/prompts/ \
  -H "Content-Type: application/json" \
  -d '{
    "title": "AI",
    "content": "Short",
    "complexity": 15
  }'
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "errors": {
    "title": "Title must be at least 3 characters long",
    "content": "Content must be at least 10 characters long",
    "complexity": "Complexity must be between 1 and 10"
  }
}
```

### Example 2: Get Prompts and Create One

**Step 1: Get all prompts**
```bash
curl http://localhost:8000/prompts/
```

**Step 2: Create a new prompt**
```bash
curl -X POST http://localhost:8000/prompts/ \
  -H "Content-Type: application/json" \
  -d '{
    "title": "JavaScript Async/Await",
    "content": "Master asynchronous programming in JavaScript using async/await syntax for cleaner, more readable code.",
    "complexity": 7
  }'
```

**Step 3: View the new prompt**
```bash
curl http://localhost:8000/prompts/3/
```

---

## Data Models

### Prompt Model

```
{
  id: Integer (auto-generated)
  title: String (required, 3-255 characters)
  content: String (required, 10+ characters)
  complexity: Integer (required, 1-10)
  created_at: DateTime (auto-generated)
  view_count: Integer (calculated from in-memory cache)
}
```

---

## CORS Configuration

The backend is configured to accept requests from:
- http://localhost:4200 (Angular dev server)
- http://127.0.0.1:4200
- http://localhost:8000
- http://127.0.0.1:8000

To modify CORS settings, edit `backend/promptlibrary/settings.py`:

```python
CORS_ALLOWED_ORIGINS = [
    'http://localhost:4200',
    'http://localhost:8000',
    'http://127.0.0.1:4200',
    'http://127.0.0.1:8000',
]
```

---

## Rate Limiting

Currently, **no rate limiting** is implemented. For production use, consider adding rate limiting middleware.

---

## Authentication

Currently, **no authentication** is required. All endpoints are publicly accessible.

For production, consider implementing:
- Token-based authentication (JWT)
- API keys
- OAuth 2.0

---

## Pagination

Currently, **no pagination** is implemented. All prompts are returned in a single response.

For production with many prompts, consider adding:
- Limit/offset pagination
- Cursor-based pagination
- Page number pagination

---

## Webhook Support

Currently **not supported**. Consider adding webhooks for:
- Prompt created
- Prompt updated
- View count changes

---

## Versioning

Currently at **API v1** (no versioning in URL).

For future versions, use:
```
/api/v1/prompts/
/api/v2/prompts/
```

---

## Testing Tools

### Postman

1. Import the following collection:

```json
{
  "info": {
    "name": "AI Prompt Library API"
  },
  "item": [
    {
      "name": "Get All Prompts",
      "request": {
        "method": "GET",
        "url": "http://localhost:8000/prompts/"
      }
    },
    {
      "name": "Create Prompt",
      "request": {
        "method": "POST",
        "url": "http://localhost:8000/prompts/",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\"title\": \"Test\", \"content\": \"Test content here\", \"complexity\": 5}"
        }
      }
    },
    {
      "name": "Get Single Prompt",
      "request": {
        "method": "GET",
        "url": "http://localhost:8000/prompts/1/"
      }
    }
  ]
}
```

### ThunderClient (VS Code Extension)

Create requests directly in VS Code using the ThunderClient extension.

### Bruno API Client

Similar to Postman, Bruno is an open-source API client.

---

## Performance Notes

- View counts are stored in an in-memory Python dictionary
- View counts are **not persisted** across server restarts
- For production, use Redis or a database for view count persistence

---

## Future Enhancements

- [ ] Update/edit existing prompts
- [ ] Delete prompts
- [ ] User authentication and authorization
- [ ] Categories/tags for prompts
- [ ] Search and filtering
- [ ] Sorting (by views, complexity, date)
- [ ] Comments on prompts
- [ ] Rating system
- [ ] Favorite/bookmark prompts
- [ ] Export prompts to PDF or markdown

---

**API Documentation Complete** ✓
