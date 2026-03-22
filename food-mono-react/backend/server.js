const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let foods = [
  { id: 1, name: 'Burger', price: 5 },
  { id: 2, name: 'Pizza', price: 8 },
  { id: 3, name: 'Fried Chicken', price: 6 }
];

let orders = [];

app.get('/foods', (req, res) => {
  res.json(foods);
});

app.post('/order', (req, res) => {
  const order = req.body;
  order.id = orders.length + 1;
  orders.push(order);
  res.json({ message: 'Order placed!', order });
});

app.get('/orders', (req, res) => {
  res.json(orders);
});

app.listen(5000, () => console.log('Backend running on port 5000'));
