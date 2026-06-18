const Country = require("../model/Country")
const dotenv = require("dotenv")
const fs = require("fs")
dotenv.config()
const cloudinary = require("cloudinary").v2

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
})

exports.addCountry = async function(req,res){
    try{
        if(!req.file){
            return res.status(400).json({
                message: "Image file is required"
            })
        }
        
        const result = await cloudinary.uploader.upload(
            req.file.path,
            {
                folder: "store"
            }
        )
        
        const country = await Country.create({
            name:req.body.name,
            alphacode:req.body.alphacode,
            capital:req.body.capital,
            continent:req.body.continent,
            language:req.body.language,
            currency:req.body.currency,
            flagimg:result.secure_url,
        });
        
        // Clean up temp file
        if(req.file && req.file.path && fs.existsSync(req.file.path)){
            fs.unlinkSync(req.file.path)
        }
        
        res.status(201).json({
            message: "Country added successfully",
            country
        })

        }catch(err){
            // Clean up temp file on error
            if(req.file && req.file.path && fs.existsSync(req.file.path)){
                fs.unlinkSync(req.file.path)
            }
            console.log("Error adding country:", err)
            res.status(500).json({
                message: "Error adding country",
                error: err.message
            })
    }
}
exports.getallCountry = async function(req,res){
    try{
        const country = await Country.find()
        res.status(200).json({
            message: "Countries retrieved",
            country
        })
    } catch (err) {
        res.status(500).json({
            message: err
        })
    }
}
exports.getCountryById = async function(req,res){
    try{
        const country = await Country.findById(req.params.id)
        res.status(200).json({
            message: "Country retrieved",
            country
        })
    } catch (err) {
        res.status(500).json({
            message: err
        })
    }
}
exports.updateCountry = async function(req,res){
    try{
        const country = await Country.findByIdAndUpdate(req.params.id,req.body,{new:true})  
        res.status(200).json({
            message: "Country updated",
            country
        })
    } catch (err) {
        res.status(500).json({
            message: err
        })
    }
}
exports.deleteCountry = async function(req,res){
    try{
        const country = await Country.findByIdAndDelete(req.params.id)
        res.status(200).json({
            message: "Country deleted",
            country
        })
    } catch (err) {
        res.status(500).json({
            message: err
        })
    }
}