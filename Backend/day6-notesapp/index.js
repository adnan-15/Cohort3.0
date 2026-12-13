require("dotenv").config();
const app = require("./src/app")


let port = process.env.port || 4000;

app.listen(port,(req,res)=>{
    console.log(`server is runnig on port ${port}`);
})