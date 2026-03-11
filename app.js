const express = require("express");
const mongoose = require("mongoose");
const redis = require("redis");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 8090;

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB connected"))
.catch(err=> console.log(err));

const redisClient = redis.createClient({
 url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`
});

redisClient.connect();

app.get("/", (req,res)=>{
 res.send("Application is running");
});

app.get("/health",(req,res)=>{
 res.json({
  status:"OK",
  mongodb:"connected",
  redis:"connected"
 });
});

app.listen(PORT,()=>{
 console.log(`Server running on port ${PORT}`);
});
