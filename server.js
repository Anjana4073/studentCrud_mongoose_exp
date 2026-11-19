import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import studentRoutes from './routes/studentRoutes.js';

const app = express();

app.use(express.json());
app.use('/students', studentRoutes);

mongoose.connect('mongodb://127.0.0.1:27017/studentExpDB')
    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(3000, () => {
            console.log("Server running at http://localhost:3000");
        });
    })
    .catch(error => {
        console.log(error);
    });