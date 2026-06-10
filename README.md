# 🧙 Harry Potter REST API

A RESTful API built with Node.js and Express, serving data from the Harry Potter universe including houses, spells, characters and a Sorting Hat feature.

## 🔗 Live Demo
Coming soon — deploying to Render.com

## 📡 Endpoints

| Endpoint | Description |
|---|---|
| `GET /api/houses` | All Hogwarts houses |
| `GET /api/houses/:id` | Single house by ID |
| `GET /api/spells` | All spells |
| `GET /api/spells/random` | Random spell |
| `GET /api/characters` | All characters |
| `GET /api/characters?house=Gryffindor` | Filter by house |
| `POST /api/sort` | Get sorted into a house |

## 🛠️ Tech Stack
- Node.js
- Express.js
- CORS

## 🚀 Run Locally
```bash
npm install
node index.js
```
Then visit http://localhost:3000

## 👩‍💻 Author
Joyee Chakraborty — [Portfolio](https://ck-joyee.github.io)
