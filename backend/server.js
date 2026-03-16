require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const campaignRoutes = require('./routes/campaigns');
const uploadRoutes = require('./routes/uploads');
const generateImageRoutes = require('./routes/generate-image');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/campaigns', campaignRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/generate-image', generateImageRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Ad Preview Backend running on http://localhost:${PORT}`);
});
