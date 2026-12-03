const http=require('http');
const server=http.createServer((req,res)=>{
      if(req.url=='/about'){
        res.end("about route");
      }
      if(req.url=='/profile'){
        res.end("profile route");
      }
      if(req.url=='/contact'){
        res.end("contact route");
      }
      if(req.url=='/'){ 
      res.end("Hello World");
      }

      return res.end("404 page not found");
});
server.listen(3000);