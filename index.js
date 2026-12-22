require('dotenv').config()
const express = require('express');
const app = express()
const port = 4000

app.get('/', (req, res) => {
    res.send('Hello vedant bhai!')
})

app.get('/about', (req, res) => {
    res.send('About Page')
})
app.get('/login', (req, res) => {
    res.send('<h1>Login at chai aur code</h1>')
})

app.get('/youtube', (req, res) => {
    res.send('<h2>YouTube channel at chai aur code</h2>')
})

app.listen(process.env.PORT, () => {
     console.log(`Example app listening on port ${port}`)
})