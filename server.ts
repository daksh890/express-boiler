import "reflect-metadata";
import {createServer} from 'http';
import app from './app.js';
import { initDB }  from './src/config/db-init'

initDB();
const server = createServer(app);

const PORT = process.env.PORT || 9000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});