import dotenv from 'dotenv';
import express from 'express'
// import { log } from 'node:console';

const app = express();
app.use(express.json())
const PORT = process.env.PORT || 3000;


app.get('/home', (req, res) =>{
    res.json({ message: 'Backend successfully running!'})
})


app.listen(PORT, () =>{
    console.log(`Backend serving on ${PORT}`);
    
})






