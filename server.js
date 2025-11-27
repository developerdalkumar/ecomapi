import express from 'express'
import mongoose from 'mongoose'
import bodyParser from 'express'
import userRouter from './Routers/userRouter.js'
import dotenv from "dotenv";
import productRouter from './Routers/productRouter.js'
import cartRouter from './Routers/cartRouter.js'
dotenv.config();


const app = express();

app.use(bodyParser.json());
// .evn setup
// config({path: ".env"});
// Cart Router

app.use('/api/cart',cartRouter);
// router use
 app.use('/api/user',userRouter);

// router product
 app.use('/api/product',productRouter);

mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "nodejsecom",
  })
  .then(() => console.log("MongoDb Connected..!"))
  .catch((err) => console.log(err));

app.get('/', (req, res) => {

    res.json({ message: "This is HomeRoute" })
})

 

// without router folder use
// app.post('/api/user/register',register);


const port = process.env.PORT;

app.listen(port, () => console.log(`Server is Running ${port}`))

