# Task 34 - To-Do List API (Express.js)

This is the actual implementation of the APIs i planned earlier for the
To-Do list app. Made using express js. No database, just storing tasks
in an array in memory (so data resets if server restarts, thats fine for
this assignment).

## Routes

| Method | Endpoint              | What it does                     |
|--------|------------------------|-----------------------------------|
| POST   | /tasks                 | add a new task                    |
| GET    | /tasks                 | get all tasks                     |
| GET    | /tasks/:id             | get one task by id                |
| PUT    | /tasks/:id             | update a task (title/completed)   |
| DELETE | /tasks/:id             | delete a task                     |
| PATCH  | /tasks/:id/complete    | mark task complete/incomplete     |

### Example request bodies

Add task (POST /tasks):
```json
{ "title": "buy milk" }
```

Update task (PUT /tasks/:id):
```json
{ "title": "buy bread", "completed": true }
```

Toggle complete (PATCH /tasks/:id/complete):
```json
{ "completed": true }
```

## How to Run Locally

1. Make sure Node.js is installed
2. Open terminal in this folder
3. Run:
```
npm install
```
4. Then start the server:
```
node server.js
```
5. Server runs on `http://localhost:3000`

You can test the routes using Postman or Thunder Client (vs code extension)
since most routes need POST/PUT/DELETE which you cant test directly in
browser except GET routes.

## Notes

- Used `express.json()` middleware so we can read json data sent in request body
- Task ids are generated using `Date.now()`, kept it simple
- This does not have a frontend connected yet, just testing the api directly
