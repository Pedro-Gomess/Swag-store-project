import { Sequelize } from "sequelize";
import database from "../config/database.js";
import Student from "../models/Student";
import User from "../models/User.js";
import Administrator from "../models/Administrator.js";
import Person from "../models/Person.js";
import Image from "../models/Image.js";
import Product from "../models/Product.js";
import Review from "../models/Review.js";
import Cart from "../models/Cart.js";
import CartItens from "../models/CartItens.js";
import Adress from "../models/Adress.js";

const models = [ Student, User, Image, Adress, Cart, CartItens, Product, Person, Administrator, Review];
const connection = new Sequelize(database);
models.forEach((model) => model.init(connection));
models.forEach((model) => model.associate && model.associate(connection.models));
