import dotenv from 'dotenv';
dotenv.config();

import { resolve } from 'path';
import express from 'express';

import productRoutes from './src/routes/productRoutes';   
// import userRoutes from './src/routes/userRoutes';   
// import  tokenRoutes from './src/routes/tokenRoutes';   
// import  photosRoutes from './src/routes/photoRoutes';   

import './src/database';

class App{
    constructor(){
        this.app = express();
        this.middlewares();
        this.routes();
    }
    middlewares(){
        this.app.use(express.urlencoded({ extended: true }));
        this.app.use(express.json());
        this.app.use(express.static(resolve(__dirname, 'uploads')));
    }
    routes(){
        this.app.use('/', productRoutes);
        // this.app.use('/users', userRoutes);
        // this.app.use('/token', tokenRoutes);
        // this.app.use('/photos', photosRoutes);
    }
}

export default new App().app;