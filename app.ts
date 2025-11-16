import express from 'express';
import swaggerUi from "swagger-ui-express";;
import apiRoutes from './src/routes/api.routes';
import swaggerDocument from "./generated/swagger.json";

const app = express();
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
    res.json('Hello, World!');
});

export default app;