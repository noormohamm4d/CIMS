const express = require('express');
const app = express()
const connectdb = require('./config/db')
const countryRouter = require('./router/countryRouter')
const authRouter = require('./router/authRouter')
app.use(express.json())
connectdb()
app.get("/",(req,res)=>{
   res.send("server is working ")
})
app.use("/api/auth",authRouter)
app.use("/api/countries",countryRouter)
app.listen(3000,()=>{
    console.log("server is running on port 3000")
})