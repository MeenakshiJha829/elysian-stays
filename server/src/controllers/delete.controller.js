import { deleteProperty } from "../models/delete.model.js";


export const removeProperty=async(req,res)=>{
    try{
        const {id}=req.params;

        const property= await deleteProperty(id,req.user.id);
        if(!property){
            return res.status(404).json({
                success:false,
                message:"Property not found or you are not the owner",
            });
        }

        return res.status(200).json({
            success:true,
            message:"Property deleted successfully",
        });
    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        });
    }
};