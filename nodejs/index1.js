const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// in express js req and res are objects not functions
app.get('/',function(req,res){
    // res.send("hello world!")
    // console.log(req);
    // console.log(res);
    // console.log(req.headers);
    // console.log(req.headers.authorization);
    // it shows undefined if the json payload isn't parsed
    // console.log(req.body);
    res.status(200).send("<h1>This is the heading</h1>")
});

app.get("/route-handler",function(req,res){
    res.json({
        name:"vipul",
        age:22
    })
})

app.post("/",function(req,res){
    let payload = req.body;
    // operation with the request
    console.log(payload);
    res.send(payload);
})

app.get("/paramRoute",(req,res)=>{
    // this param is in string
    const n = Number(req.query.n);
    res.send({
        number: n,
    })
})

app.listen(port,()=>{
    console.log(`server running at http://localhost:${port}/`);
});