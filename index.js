const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const paymentRoutes = require('./routes/paymentRoute.js');
const { connectDB } = require('./config/db.js');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', paymentRoutes);

connectDB();

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});