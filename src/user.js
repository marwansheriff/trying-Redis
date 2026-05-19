import express from "express";
const app = express();
const router = express.Router();
import Redisclient from "./config/redis.js";

const DEFAULT_CACHE_EXPIRATION = 3600; // 1 hour

const getPosts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;
        const cachedData = await Redisclient.get(
            `posts:page:${page}:limit:${limit}`)
                
                if (cachedData) {
                    console.log("Cache hit, returning cached data...");
                    return res.json(JSON.parse(cachedData));
                } else {
                    console.log("Cache miss, fetching from API...");
                    const response = await fetch(
                        `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`,
                    );
                    const data = await response.json();
                    Redisclient.setEx(
                        `posts:page:${page}:limit:${limit}`,
                        DEFAULT_CACHE_EXPIRATION,
                        JSON.stringify(data),
                    );

                    res.json(data);
                }
            
        
    } catch (error) {
        res.status(500).json({
            message: "Error fetching posts",
            error: error.message,
        });
    }
};

router.get("/", getPosts);
export default router;
