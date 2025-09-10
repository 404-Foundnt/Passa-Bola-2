
const express = require('express')
const cors = require('cors')


const app = express()
app.use(express.json())
app.use(cors())

const port = 5001;

app.get('/cadastro',(req,res) =>{
    res.send('alou')
})