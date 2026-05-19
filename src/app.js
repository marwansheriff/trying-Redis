import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import posts from './user.js';
dotenv.config();
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());


app.use('/posts', posts);

app.use((req,res,next)=>{
    const error = new Error(`Route Not Found : ${req.originalUrl} Req: ${req.method}`);
    error.status = 404;
    next();
})

app.use((error,req,res,next)=>{

    res.status(error.status || 500).json({
        error : {
            message : error.message
        }
    })
})

export default app