/*
Routers are mini servers that can handle requests
But they cannot do listen wala part that is only to be done 
via express app object
*/

const routers = require('express').Router();

routers.get('/login',(req,res)=>{
    res.send("You are trying to login");
})

routers.get('/signup',(req,res)=>{
    res.send("You are trying to Signup");
})


module.exports = routers;
