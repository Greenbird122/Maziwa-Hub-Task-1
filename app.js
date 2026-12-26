const express = require('express');
const app = express();

const {requireLogin} =require('./middleware/auth');
const deliveryRoutes =require('./routes/deliveries');

app.use(express.json());
app.use(requireLogin);

app.use('/api/deliveries', deliveryRoutes)

app.listen(3000);