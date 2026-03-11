const express = require('express')

const app = express()

app.get('/' , (req,res) => {
    res.send('Hello world')
    console.log("yuhi chala jata  hu")
})

app.listen(3000)
console.log("Env Variable")
console.log(process.env.DATABASE_URL)