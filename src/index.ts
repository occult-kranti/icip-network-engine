import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'icip-network-engine' });
});

// Graph endpoints placeholder
app.get('/api/v1/graph/company/:id/network', (req, res) => {
  res.json({ message: 'Company network - implementation pending', companyId: req.params.id });
});

app.get('/api/v1/graph/person/:id/network', (req, res) => {
  res.json({ message: 'Person network - implementation pending', personId: req.params.id });
});

app.listen(PORT, () => {
  console.log(`ICIP Network Engine running on port ${PORT}`);
});
