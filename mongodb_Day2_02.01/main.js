const express = require('express');
const app = express();
const router_info = require('./route');
const bodyParser = require('body-parser');
const connectdb = require('./database/db');

const urlsp = bodyParser.urlencoded({extended:false});
const port=12026;

app.set('view engine', 'ejs');
app.use(urlsp);
app.use("/public",express.static(__dirname+'/public'));
app.use('/',router_info);
connectdb().then(()=>{
    {
      app.listen(port,()=>    
    {
    console.log(`Click here http://localhost:${port}`)
    })
    }
})

