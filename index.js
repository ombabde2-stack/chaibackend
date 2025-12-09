require('dotenv').config()
const express = require('express')
const app = express()
const port = 3200

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res)=>{
    res.send('Welcome to Twitter')
})

app.get('/login', (req, res)=>{
    res.send('<h1>Login Page</h1>');
})

app.get('/signup', (req, res)=>{
    res.send('<h1>Signup Page</h1>');  
})

app.get('/youtube', (req, res)=>{
  res.send("<h2>Chai aur Code</h2>");
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
