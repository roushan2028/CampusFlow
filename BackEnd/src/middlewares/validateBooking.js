const validateBooking = (req,res,next)=>{
    const {resource,date,purpose} = req.body;

    if(!resource || typeof resource !=="string" || !resource.trim()){
        return res.status(400).json({"message":"Valid resource name is required"});

    }
    if(!date || typeof date!== "string" || !date.trim()){
        return res.status(400).json({"message":"Validate booking date is required"});

    }
    if(!purpose || typeof purpose!== "string" || purpose.trim().length < 5){
        return res.status(400).json({"message":"purpose length must be greater than 5 character"});

    }
    next();
}

module.exports = {validateBooking};