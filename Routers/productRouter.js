import express from 'express'
import { addProduct, getAllProduct, getdeleteProductById, getProductById, getupdateProductById } from '../Controller/product.js';

const router = express.Router();

// product 
// @api /api/product/add

router.post('/add',addProduct)


// get all product 
// @api /api/product/all

router.get('/all',getAllProduct);


// get product by id
// @api /api/product/id

router.get('/:id',getProductById)


// update product by id
// @api /api/product/id

router.put('/:id',getupdateProductById)

// get product by id
// @api /api/product/id

router.delete('/:id',getdeleteProductById)

export default router;