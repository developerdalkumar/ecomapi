import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name:{type:String,require:true},
    email:{type:String,require:true},
    password:{type:String,require:true},
    createAt:{type:Date,default:Date.now}
},{strict:false})

export const Product = mongoose.model('product',productSchema)