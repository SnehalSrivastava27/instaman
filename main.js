const express = require('express');
const app = express();
const {get_followers,get_following} = require('./function');
app.get('/get_followers',async (req,res)=>{
    const username = req.query.username;
    const follower_count=await get_followers(username);
    res.send(`follower fetched successfully ${username} has ${follower_count} followers`);
});

app.get('/get_following',async (req,res)=>{
    const username=req.query.username;
    const following_count=await get_following(username);
    res.send(`${username} has ${following_count} following`);
});
app.listen(3000,()=>{
    console.log("Instaman Running on 3000");
})