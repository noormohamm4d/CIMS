const {addCountry,getallCountry,getCountryById,updateCountry,deleteCountry} = require('../controller/countryController')
const express = require("express")
const router = express.Router()
const multer = require("multer")

const auth = require('../middleware/authMiddleware')

const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
       cb(null,"uploads/");
    },
    filename:(req,file,cb)=>{
        cb(null, Date.now() + "-"+ file.originalname)
    }
})

const upload = multer({
    storage
})

router.post("/add",upload.single("image"),auth,addCountry)
router.get("/all",auth,getallCountry)
router.get("/:id",auth,getCountryById)
router.put("/:id",auth,updateCountry)
router.delete("/:id",auth,deleteCountry)

module.exports = router