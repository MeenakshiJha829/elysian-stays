import { updateBookingStatus } from "../models/updateBooking.model.js";

export const updateBooking=async(req ,res)=>{
    try{
        const {bookingId}=req.params;
        console.log("Body:", req.body);
        const { status } = req.body;
        console.log("Status:", status);
        console.log("Type:", typeof status);

        if(!["confirmed","pending","cancelled"].includes(status)){
            return res.status(400).json({
                success:false,
                message:"Invalid status",
            });
        }


        const booking=await updateBookingStatus(bookingId,req.user.id,status);

        if(!booking){
            return res.status(404).json({
                success:false,
                message:"Booking not found or you are not the host",
            });
        }

        return res.status(200).json({
            success:true,
            message:"Booking updated successfully",
            booking,
        });
    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        })
    }
}