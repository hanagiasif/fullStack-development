# HTTP Methods

HTTP methods define the requested operation
to be performed on a resource.

## 1. GET

GET is used to retrieve data from a server.

### Example

```http
GET /users
```

### Response

```json
[
    {
        "id": 1,
        "name": "Asif"
    }
]
```

## 2. POST

POST is commonly used to create a new resource
or submit data to the server.

### Example

```http
POST /users
```

### Request Body

```json
{
    "name": "Asif"
}
```

## 3. PUT

PUT is used to create or replace the
representation of a resource at a known URL.

### Example

```http
PUT /users/1
```

### Request Body

```json
{
    "name": "Asif",
    "age": 30,
    "city": "Bijapur"
}
```

## 4. PATCH

PATCH is used to partially update
an existing resource.

### Example

```http
PATCH /users/1
```

### Request Body

```json
{
    "name": "Ahmed"
}
```

## 5. DELETE

DELETE is used to request removal
of a resource.

### Example

```http
DELETE /users/1
```

## HTTP Methods Summary

| Method | Purpose |
|---|---|
| GET | Read or retrieve data |
| POST | Submit data or create a resource |
| PUT | Create or replace a resource |
| PATCH | Partially update a resource |
| DELETE | Remove a resource |

## Common HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

## Interview Question

What is the difference between PUT and PATCH?

PUT replaces the representation of a resource.

PATCH applies partial modifications to a resource.

## Interview Mnemonic

- GET → Read
- POST → Create or Submit
- PUT → Replace
- PATCH → Partial Update
- DELETE → Remove