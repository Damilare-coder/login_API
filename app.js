import dotenv from 'dotenv'
import express from 'express'

const app = express()
const PORT = process.env.PORT || 4000;
app.use(express.json());

app.get('/home', (req, res) =>{
    res.json({ message: `Backend connected successful` })
})


app.post('/register', (req, res) =>{
    const { username, password, email } = req.body;

    if( !username || !password || !email )
        return res.status(400).json({error: `Missing fields!`})

        res.status(200).json({message: `Welcome ${username}, your signup was successful!`})
})



app.listen(PORT, ()=>{
    console.log(`Backend serving on port ${PORT}`)
    
})


