## Task 1: Server and Routes · 6 marks

This is the previous student's `app.js`. The function `requireLogin` blocks any request that has no valid token.

```javascript
const express = require('express');
const app = express();

app.get('/api/deliveries', (req, res) => {
  res.json(deliveries);
});

app.use(express.json());
app.use(requireLogin);

app.post('/api/deliveries', (req, res) => {
  const { farmerId, litres } = req.body;
  if (litres > 0) {
    deliveries.push({ farmerId, litres });
    res.send('Saved');
  }
});

app.listen(3000);
```

**a)** Draw a simple diagram showing what happens when a clerk saves a delivery. Show the browser, the Express server and the database, with the HTTP method, the URL and the response status code on the arrows. Explain each step in one or two sentences. **(2 marks)**

**b)** Run the code and send these three requests using Postman. For each one, write down what happened and explain which line of code caused it. Include screenshots. **(2 marks)**

1. `GET /api/deliveries` without logging in.
2. `POST /api/deliveries` with a token and the body `{"farmerId": 12, "litres": 20}`.
3. `POST /api/deliveries` with a token and the body `{"farmerId": 12, "litres": -5}`.

**c)** Fix the code so that the delivery list needs a login, a wrong litres value returns a clear error message with a suitable status code, and a successful save returns status 201. Move the delivery routes into a separate `routes/deliveries.js` file and the logic into `controllers/deliveryController.js`. Show the three requests again with the new results. **(2 marks)**

---