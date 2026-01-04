const express = require('express');
const app = express();
const {get_followers} = require('./function');
app.get('/get_followers',async (req,res)=>{
    const username = req.query.username;
    const follower_count=await get_followers(username);
    res.send(`follower fetched successfully ${username} has ${follower_count} followers`);
});

app.listen(3000,()=>{
    console.log("Instaman Running on 3000");
})