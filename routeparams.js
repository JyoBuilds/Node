const express = require('express');
const app = express();

app.get('/profile/:username',(req,res)=>{
    console.log(req.params);
    res.send(`welcome  ${req.params.username}`);
});
app.listen(3000,()=>
{
    console.log('server is running on port 3000');
});