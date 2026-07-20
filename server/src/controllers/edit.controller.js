import { updateProperty } from "../models/update.model.js";

export const editProperty = async(req , res)=>{
    try{

        const {id}=req.params;

        const {
            title,description,pricePerNight,country,city,address,guests,bedrooms,beds,bathrooms,propertyType
        }=req.body;

        const property = await updateProperty(id,req.user.id,title,description,pricePerNight,country,city,address,guests,bedrooms,beds,bathrooms,propertyType);

        if(!property){
            return res.status(404).json({
                success:false,
                message:"Property not found or you are not owner",});
        }

        return res.status(200).json({
            success:true,
            message:"Property Updated SuccessFully",
            property,
        });
    }catch(error){
        console.log(error);

        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        });

    }
    
};