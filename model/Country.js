const mongoose = require('mongoose')

const CountrySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    alphacode:{
        type:String
    },
    capital:{
        type:String
    },
    continent:{
        type:String
    },
    language:{
        type:String
    },
    currency:{
        type:String
    },
    flagimg:{
        type:String
    }
})

module.exports=mongoose.model("Country",CountrySchema)