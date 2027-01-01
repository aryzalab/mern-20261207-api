# Node.js with Express

## Node

- It is a JavaScript runtime environment.
- Runtime environment: A program that runs another program
- Runs JavaScript in local machine
- Built on C++
- Uses, powered by Google chrome v8 engine
- Used to build servers, API, real time apps, micro-services
- Used by Uber, LinkedIn, Netflix, Trello

## Architecture

- Single threaded
- Event loop
- Non-blocking I/O operation

## Asynchronous Programming

- Non-blocking operation
- Callback
- Promise
  - Async-await
- Callback -> Promise

# Express.js

- It is a Node.js API/Backend framework
- It simplifies the HTTP module of Node.js
- Used to build API (Application program interface)
- Fast, unopinionated, minimalist

## API

- REST API (Representational State Transfer)
- Format: JSON

## JSON

- JSON.parse(): JSON -> Object
- JSON.stringfy(): Object -> JSON

## HTTP Methods

- GET: Read
- POST: Create
- PUT: Update
- DELETE: Delete
- PATCH: Partial update

## Layered Architecture

1. API Layer (Presentation layer)
  - Routes
  - Controllers
  - Middlewares

2. Business logic layer
  - Services

3. Persistance layer
  - Repositories
  - Models

4. Database layer

==================================

- MongoDB, mongoose
- Postman
