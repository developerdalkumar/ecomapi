import { Product } from "../Models/Product.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'

 
// add product
export const addProduct = async (req, res) => {
    try {
        const { title, description, price, category, ram, rom } = req.body;

        // Check duplicate product
        const existingProduct = await Product.findOne({ title: title.trim() });

        if (existingProduct) {
            return res.json({
                success: false,
                message: "Product already exists!"
            });
        }

        // Create product
        const product = await Product.create({
            title,
            description,
            price,
            category,
            ram,
            rom
        });

        return res.json({
            success: true,
            message: "Product added successfully!",
            data: product
        });

    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        });
    }
};


// get all product

export const getAllProduct = async (req,res)=>{

    try {
        let product = await Product.find();
        if(!product) return res.json({message:"Product Not Found",success:false});
        res.json({message:"Fetched all Product",product,success:true});
    } catch (error) {
        res.json(error.message);
        
    }
}

// get product by id

export const getProductById = async (req,res)=>{
const id = req.params.id
    try {
        let product = await Product.findById(id);
        if(!product) return res.json({message:"Invalid ID",success:false});
        res.json({message:"Fetched Specific Product",product,success:true});
    } catch (error) {
        res.json(error.message);
        
    }
}

// update product by id

export const getupdateProductById = async (req,res)=>{
const id = req.params.id
    try {
        let product = await Product.findByIdAndUpdate(id, req.body,{new:true});
        if(!product) return res.json({message:"Invalid ID",success:false});
        res.json({message:"Product Update Successfully",product,success:true});
    } catch (error) {
        res.json(error.message);
        
    }
}


// delete product by id

export const getdeleteProductById = async (req,res)=>{
const id = req.params.id
    try {
        let product = await Product.findByIdAndDelete(id, req.body,{new:true});
        if(!product) return res.json({message:"Invalid ID",success:false});
        res.json({message:"Product Delete Successfully",product,success:true});
    } catch (error) {
        res.json(error.message);
        
    }
}