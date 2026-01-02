const express = require('express')
const app = express()
const colors = require('colors')
const cors = require('cors')
const morgon = require('morgan')
const dotenv = require('dotenv')
const connectdb = require('./config/db')


//dotenv configuration
dotenv.config()
//databse connection
connectdb()

//middelware

app.use(cors())
app.use(express.json())
app.use(morgon('dev'))

//route ko import karo jo banaya hain 
app.use("/api/v1/test", require("./routes/testRoutes"))
app.use("/api/v1/auth",require("./routes/authRoutes"))
app.get("/",(req,res)=>{
    return res.status(200).send("<h1>Welcome To Food Server App</h1>")
})

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})