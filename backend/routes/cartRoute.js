import express, { Router } from 'express';
import { addToCart, removeFromCart, fetchFromCart } from '../controllers/cartController.js';

const cartRouter = express.Router()

cartRouter.post("/add", addToCart);
cartRouter.post("/remove", removeFromCart);
cartRouter.get("/fetch", fetchFromCart)

export default cartRouter