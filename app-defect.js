const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
require('dotenv').config();
const jwt_secret=process.env.JWT_SECRET_KEY;

const { deliveries } = require('./data-access/store');

app.get('/api/deliveries', (req, res) => {
  res.status(200).json(deliveries);
});

app.use(express.json());
// Blocks a request with no valid token

function requireLogin(req,res,next){
    const header = req.headers.authorization || ''
    const [scheme,token] = header.split(' ');

    if (scheme !== 'Bearer' || !token){
        return res.status(401).json({
            error:'You must have a valid token.Please try again with a good token.'
        });
    }
    try{
        req.user =jwt.verify(token, jwt_secret);
        return next();
    }catch(err){
        return res.status(401).json({
            error:"Your token is invalid or has expired"
        });
    }
}
app.use(requireLogin);

app.post('/api/deliveries', (req, res) => {
  const { farmerId, litres } = req.body|| {};
  if (litres > 0) {
    deliveries.push({ farmerId, litres });
    res.send('Saved');
  }
});

app.listen(3000);