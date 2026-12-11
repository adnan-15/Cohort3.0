// let http = require("http")

// let server = http.createServer((req,res)=>{
//     if(req.url==="/users"){
//         res.end("me users me hu")
//     }
// })

// server.listen(3000,()=>{
//     console.log("server chalu h 3000 pe");
// })



const express = require("express")
const app = express(); //obj=> to use express functionality methods like get post use

//middleware for accepting data from frontend //use is use for middleware 
app.use(express.json()); 

app.get('/',(req,res)=>{ //API'S
    res.send("ok got it")
});

app.get('/products',(req,res)=>{ //API'S
    res.send("ok product")
});

app.post("/create",(req,res)=>{

    //create
    console.log(req.body);
    
    res.send("ok post")
})



app.listen(3000,()=>{
    console.log("server is running on port 3000");
})