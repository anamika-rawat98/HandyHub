import axios from 'axios';

const aiClient = axios.create({
  baseURL: process.env.AI_SERVICE_URL || "http://localhost:4002",
  timeout: 30000
});

export default aiClient;