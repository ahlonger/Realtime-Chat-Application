import express from 'express'
import dotenv from 'dotenv'//đọc giá trị trong .env
import { connectDB } from './libs/db.js';
import authRoute from './routes/authRoute.js';
import cookieParser from 'cookie-parser'
import userRouter from "./routes/userRoute.js"
import { protectedRoute } from './middlewares/authMiddleware.js';
import cors from "cors";
import friend from './models/Friend.js';
import friendRoute from './routes/friendRoute.js';
import messageRoute from './routes/messagerRoute.js'
import conversationRoute from './routes/conversationRoute.js'
import swaggerUi from 'swagger-ui-express';
import fs from 'fs'
import {app,server} from "./socket/index.js"
import { v2 as cloudinary } from 'cloudinary';

dotenv.config();///load các biến môi trường

//const app = express();//khởi tạo express
const PORT = process.env.PORT || 5000;//cổng chạy server

//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({origin : process.env.CLIENT_URL,credentials : true}))

// Configuration
    cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET,
        // Click 'View API Keys' above to copy your API secret
    });

//swagger
const swaggerDocument = JSON.parse(fs.readFileSync("./src/swagger.json/","utf8"))


app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerDocument))

//public routes
app.use('/api/auth',authRoute)

//private routes
app.use(protectedRoute)
app.use("/api/users",userRouter);
app.use("/api/friends",friendRoute);
app.use("/api/messages",messageRoute);
app.use("/api/conversations",conversationRoute)

connectDB().then(()=>{
    //chạy server
    server.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    })
})





