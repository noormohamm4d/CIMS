const jwt =require('jsonwebtoken')
const dotenv = require('dotenv')
dotenv.config()

const auth = async(req,res,next)=>{

try{
    const token = req.header("Authorization")

if(!token){
return res.status(400).json({
    message:"login first"
})
}

const decode = jwt.verify(
    token,
    process.env.jwt_secret
);

req.user= decode;
next();

}catch(err){
    return res.status(401).json({
        message: "Invalid token"
    })
}
}

module.exports  = auth