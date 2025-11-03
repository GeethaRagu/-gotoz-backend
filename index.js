import express from 'express';
import cors from 'cors';
import connectDB from './Database/config.js';
import datarouter from './Routers/datarouter.js';
const PORT = 5000;



const app = express();


app.use(express.json());
app.use(cors({
    origin:"*",
    credentials:true
}))

//db connection
connectDB();

app.use('/uploads', express.static('uploads'));
app.use('/api/data',datarouter);
// routes
app.get('/',(req,res)=>{
  res.status(200).send("Welcome to our api");
})


//listen
app.listen(PORT,()=>{
    console.log("App is started at the end port");
})