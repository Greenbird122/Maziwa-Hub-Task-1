# BIT3120 Deliveries API — Task 1

## 1. Clone and install

```bash
git clone https://github.com/Greenbird122/Maziwa-Hub-Task-1.git
cd Maziwa-Hub-Task-1
npm install
```

`npm install` will create/update `package-lock.json`.

## 2. Create the environment file

Create a `.env` file in the project root:

```env
JWT_SECRET_KEY=replace_with_a_long_random_secret
```

Do not commit `.env` to Git.

## 3. Generate a JWT token

```bash
node jwt-token.js
```

Copy the printed token. In Postman, add this header to protected requests:

```text
Authorization: Bearer <paste-token-here>
```

## 4. Run the defective app — Task 1(b)

```bash
npm run defect
```

Server runs at:

```text
http://localhost:3000
```

Send these three Postman requests:

1. `GET http://localhost:3000/api/deliveries` — no Authorization header.
2. `POST http://localhost:3000/api/deliveries` — Authorization header + JSON body:
   ```json
   { "farmerId": 12, "litres": 20 }
   ```
3. `POST http://localhost:3000/api/deliveries` — Authorization header + JSON body:
   ```json
   { "farmerId": 12, "litres": -5 }
   ```

Stop the server with `Ctrl+C` before starting the fixed app.

## 5. Run the fixed app — Task 1(c)

```bash
npm start
```

Send the same three requests again.

Expected fixed results:

| Request | Expected result |
|---|---|
| `GET /api/deliveries` without token | `401 Unauthorized` |
| `POST /api/deliveries` with token and `{"farmerId":12,"litres":20}` | `201 Created` with saved delivery JSON |
| `POST /api/deliveries` with token and `{"farmerId":12,"litres":-5}` | `400 Bad Request` with error JSON |

## 6. Project structure

```text
BIT3120-projects/
├── app.js
├── app-defect.js
├── jwt-token.js
├── package.json
├── package-lock.json
├── .env
├── data-access/
│   └── store.js
├── middleware/
│   └── auth.js
├── controllers/
│   └── deliveryController.js
└── routes/
    └── deliveries.js
```


```

## 9. Quick command summary

```bash
npm install
node jwt-token.js
npm run defect     # Task 1(b)
# Ctrl+C
npm start          # Task 1(c)
```

Do not run `app-defect.js` and `app.js` at the same time; both listen on port `3000`.