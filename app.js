import dotenv from 'dotenv'
import express from 'express'

const app = express()
const PORT = process.env.PORT || 4000;
app.use(express.json());

app.get('/home', (req, res) =>{
    res.json({ message: `Backend connected successful` })
})


//logs requests
app.use((req, res, next) =>{
    console.log((`${req.method} ${req.url} - ${new Date()} `));
    next();
    
})


app.post('/register', (req, res) =>{
    const { username, password, email } = req.body;

    if ( !username || !password || !email )
        return res.status(400).json({ error: `Missing fields` })

        res.status(201).json({ 
            message: `Welcome ${username}. You have successfully signed up!`,
            echoed: req.body })
        //since connection closed already, the following code trying to respond back to the client will cause an error.
        // res.send({ echoed: req.body })
})


app.get('/user/:id', (req, res) => {
   const id = req.params.id;
   console.log(id);
   res.send(id)
})


app.get('/search', (req, res) => {
  const search = req.query.search;
  console.log(search);
  res.send(search)
})


app.listen(PORT, ()=>{
    console.log(`Backend serving on port ${PORT}`)    
})


