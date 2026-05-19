const express = require('express');
const morgan = require('morgan');
const brandRoutes = require('./routes/brands');
const vehicleRoutes = require('./routes/vehicles');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(morgan('dev'));
app.use(express.static('public'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'auto-mpg-eval-app' });
});

app.use('/api/brands', brandRoutes);
app.use('/api/vehicles', vehicleRoutes);

// TODO: Add a global error handler. Right now individual files handle errors inconsistently.
app.listen(PORT, () => {
  console.log(`Auto MPG app running at http://localhost:${PORT}`);
});

module.exports = app;
