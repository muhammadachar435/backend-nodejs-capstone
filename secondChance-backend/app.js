const express = require('express');
const app = express();

app.use(express.json());

// Route serving /api/secondchance/search
const searchRoutes = require('./routes/searchRoutes');
app.use('/api/secondchance/search', searchRoutes);

// Other routes
const secondChanceItemsRoutes = require('./routes/secondChanceItemsRoutes');
app.use('/', secondChanceItemsRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Project running on port ${PORT}`);
});

module.exports = app;
