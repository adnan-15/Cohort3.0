let http = require('http')

let server = http.createServer((req,res)=>{
    console.log("i am server");
    res.end("ending....");
})

server.listen(4567,()=>{
    console.log("server is running");
});