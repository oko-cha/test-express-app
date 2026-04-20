const express=require('express')
require('dotenv').config()
const app=express()
const mainRoute=require('./Routes/routes')

app.set('view engine','ejs')

app.use('/',mainRoute)

app.use(express.static('public'))
const port=4000

app.listen(port,()=>{
    console.log(`server is listening on port ${port}`)
})