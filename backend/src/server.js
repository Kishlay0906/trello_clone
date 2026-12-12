const dns = require('node:dns/promises');
dns.setServers(['1.1.1.1', '8.8.8.8']);

require('dotenv').config();

if (!process.env.JWT_SECRET ||
    process.env.JWT_SECRET.length < 64) {

    throw new Error('JWT_SECRET is missing or too short');
}

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server listening on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Database connection failed:', error);
        process.exit(1);
    });