import express, { Router } from 'express';
import { addToCart, removeFromCart, fetchFromCart } from '../controllers/cartController.js';
import authMiddleware from '../middleware/auth.js';

const cartRouter = express.Router()

cartRouter.post("/add",authMiddleware, addToCart);
cartRouter.post("/remove",authMiddleware, removeFromCart);
cartRouter.post("/fetch",authMiddleware, fetchFromCart);

export default cartRouter