import express from "express"
const app = express();
import dotenv from "dotenv"
dotenv.config()
import connectToDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js"
import productRoutes from "./routes/product.routes.js"
import cartRoutes from "./routes/cart.routes.js"
import cors from "cors"

const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cors({
  origin:process.env.CLIENT_URL,
  credentials:true
}))

app.use('/user',authRoutes);
app.use('/product', productRoutes);
app.use("/cart",cartRoutes);


connectToDB();

app.listen(PORT, ()=>{
  console.log(`Server listening on port ${PORT}`);
})