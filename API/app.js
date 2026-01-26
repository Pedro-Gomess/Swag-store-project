import dotenv from 'dotenv';
dotenv.config();

import { resolve } from 'path';
import express from 'express';

import productRoutes from './src/routes/productRoutes';   
import tokenRoutes from './src/routes/tokenRoutes';   
import userRoutes from './src/routes/userRoutes';   
import admRoutes from './src/routes/admRoutes';   
import imageRoutes from './src/routes/imageRoutes';   
import reviewRoutes from './src/routes/reviewRoutes';   
import cartRoutes from './src/routes/cartRoutes';   
import adressRoutes from './src/routes/adressRoutes';   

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
        this.app.use('/token', tokenRoutes);
        this.app.use('/user', userRoutes);
        this.app.use('/adm', admRoutes);
        this.app.use('/image', imageRoutes);
        this.app.use('/review', reviewRoutes);
        this.app.use('/cart', cartRoutes);
        this.app.use('/adress', adressRoutes);
        this.app.use('/', productRoutes);
    }
}

export default new App().app;