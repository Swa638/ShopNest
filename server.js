const express = require("express");
const cors = require("cors");

require("dotenv").config();

const connectDB = require("./config/db");


const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const contactRoutes = require("./routes/contactRoutes");
const orderRoutes = require("./routes/orderRoutes");


const app = express();


app.use(cors());

app.use(express.json());


// Database Connection

connectDB();


// Routes

app.use("/api/users", userRoutes);

app.use("/api/products", productRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/contact", contactRoutes);

app.use("/api/orders", orderRoutes);



app.get("/", (req,res)=>{

    res.send("🚀 ShopNest Backend Running...");

});



const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{

    console.log(`✅ Server running on port ${PORT}`);

});