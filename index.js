const express=require('express');
const app=express();

app.get('/',(req,res)=>{
  res.send('home page route');
})

app.get('/about',(req,res)=>{
  res.send('about page route');
})

app.post('/signup',(req,res)=>{
  console.log("data inserted")
  res.send('signup page route');
})
app.put('/profile',(req,res)=>{
  
  res.send('updated page route');
})

app.delete('/postts',(req,res)=>{
  
  res.send('deleted route');
})


app.listen(3000,()=>{
  console.log('server is running on port 3000');
});