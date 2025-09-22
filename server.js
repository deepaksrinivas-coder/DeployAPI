const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const recipesRouter = require('./routes/recipes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/api/recipes', recipesRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
