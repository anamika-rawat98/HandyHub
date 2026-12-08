import express from 'express';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import {readFileSync} from "node:fs";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || 4002;

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.status(200).json({
        service: 'AI',
        status: 'healthy'
    })
});

//Convert the swagger json output file to javascript object
const swaggerDocument = JSON.parse(
    readFileSync('./src/config/swagger-output.json', 'utf-8')
);

//Register Swagger Middleware
app.use("/api/docs", 
    swaggerUi.serve, 
    swaggerUi.setup(swaggerDocument));

app.listen(PORT, () => {
    console.log(`AI service is running on PORT ${PORT}`);
    console.log(`Server: http://localhost:${PORT}`);
    console.log(`Swagger UI: http://localhost:${PORT}/api/docs`);
});