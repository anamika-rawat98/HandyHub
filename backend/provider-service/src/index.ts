import express from 'express';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import {readFileSync} from 'node:fs';
import connectDB from './config/db.js';

dotenv.config();

const app = express();

app.use(express.json());
const PORT = Number(process.env.PORT) || 4001;

app.get('/api/health', (req, res) => {
    res.status(200).json({
        service: 'provider',
        status: 'healthy'
    })
});

//Converting swagger json output into js object
const swaggerDocument = JSON.parse(
  readFileSync("./src/config/swagger-output.json", "utf-8"),
);

//Registering Swagger middleware
app.use(
    '/api/docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);

//After successfully conecting the database, start the provider server, otherwise quit unexpectedly.
try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Provider Service is running on port ${PORT}`);
      console.log(`Server: http://localhost:${PORT}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log(`Swagger UI: http://localhost:${PORT}/api/docs`);
    });
} catch(err) {
    console.error('Failed to start Provider Service', err);
    process.exit(1);
}

