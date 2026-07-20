import { createBooking,getPropertyById,findConflictingBooking ,getMyBookings,getHostBookings} from "../models/booking.model.js";

export const bookProperty =async(req,res)=>{
    try{
        const { propertyId} = req.params;
        const {checkIn,checkOut}=req.body;

        // 1.Check property exists
        const property = await getPropertyById(propertyId);

        if(!property){
            return res.status(404).json({
                success:false,
                message:"property Not Found",
            });
        }

        // 2.Host can not book their own property

        if(property.host_id === req.user.id){
            return res.status(400).json({
                success:false,
                message:"You can not book your own property",
            });
        }


        const conflictingBooking=await findConflictingBooking(propertyId,checkIn,checkOut);
        if(conflictingBooking){
            return res.status(200).json({
                success:false,
                message:"Property is already booked for the selected dates",
            });

        }

        const start= new Date(checkIn);
        const end= new Date(checkOut);

        if(start >=end){
            return res.status(400).json({
                success:false,
                message:"check-out date must be after check-in date",
            });
        }

        const milliseconds=end -start;
        const nights=milliseconds/(1000 *60*60*24);

        const totalPrice=nights*property.price_per_night;

        const booking=await createBooking(propertyId,req.user.id,checkIn,checkOut,totalPrice);

        return res.status(201).json({
            success:true,
            message:"Booking created successFully",
            booking,
        });


    }catch(error){
        console.log(error);

        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        });

    }
    
};



export const myBookings = async(req,res)=>{
    try{

        const bookings=await getMyBookings(req.user.id);

        return res.status(200).json({
            success:true,
            count:bookings.length,
            bookings,
        });
    }catch(error){
        console.log(error);

        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        });

    }
    
};


export const hostBooking=async(req,res)=>{
    try{

        console.log("Logged in user:", req.user);

        const bookings=await getHostBookings(req.user.id);
        return res.status(200).json({
            success:true,
            bookings,
        });
    }catch(error){
        console.log(error);
        return res.status(500).json({
            success:false,
            message:"Internal Server Error",
        })
    }
    
}