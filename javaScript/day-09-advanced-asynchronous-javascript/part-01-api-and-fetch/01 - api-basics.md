# API Basics

## What is an API?

API stands for Application Programming Interface.

An API defines how software applications
communicate with each other.

Simple language:

API ek messenger hai jo Frontend aur
Backend ke beech data exchange karwata hai.

## Why Do We Need APIs?

Suppose we have a React application.

When a user logs in, user data should come
from the server instead of being hardcoded
inside the frontend.

Frontend and backend communicate through APIs.

## API Request and Response Flow

```plaintext
React Application
        |
        | HTTP Request
        v
       API
        |
        v
     Backend
        |
        v
     Database
        |
        | HTTP Response
        v
React Application
```

## Real-World Example

When a user opens Instagram:

1. The application sends an API request.
2. The backend processes the request.
3. Data is retrieved from the server or database.
4. The server returns photos and videos.
5. The application displays the response.

## What is HTTP?

HTTP stands for HyperText Transfer Protocol.

HTTP is a communication protocol used
to exchange requests and responses
between clients and servers.

## What is an API Request?

An API request is a message sent by a
client to a server asking for data
or requesting an operation.

A request may contain:

- URL
- HTTP Method
- Headers
- Query Parameters
- Request Body

## What is an API Response?

An API response is a message returned
by the server after processing a request.

A response may contain:

- HTTP Status Code
- Response Headers
- Response Body

## Interview Answer

An API is an interface that allows
different software systems to communicate
and exchange information.

In frontend applications, HTTP APIs are
commonly used to retrieve, create, update,
and delete backend data.