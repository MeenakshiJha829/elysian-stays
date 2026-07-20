import { createProperty ,getAllProperties,getPropertyById} from "../models/property.model.js";

export const addProperty=async(req ,res)=>{
    try{
        const {title,description,pricePerNight,country,city,address, guests,bedrooms,beds,bathrooms,propertyType}= req.body;

        if(!title || !description|| !pricePerNight || !country || !city || !address ){
            return res.status(401).json({
                 success:false,
                 message:"Please fill all the required fields",
            });
        }

        const property = await createProperty(req.user.id,title,description,pricePerNight,country,city,address,guests,bedrooms,beds,bathrooms,propertyType);

        return res.status(201).json({
            success:true,
            message:"Property added successFully",
            property,
        })
    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        });
    };
};


export const getProperties=async(req,res)=>{
    try{
        const properties=await getAllProperties();
        return res.status(200).json({success:true,
            count:properties.length,
            properties,
        });
    }catch(error){
        console.error(error);

        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        })
    }
}

export const getProperty=async(req,res)=>{
    try{
        const {id}=req.params ;
        const property=await getPropertyById(id);

        if(!property){
            return res.status(404).json({
                success:false,
                message: "Property not found",
            });
        }

        return res.status(200).json({
            success:true,
            property,
        });
    }catch(error){
        console.error(error);

        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        });
    }
}