import pool from "../config/db.js";

export const updateBookingStatus=async(bookingId,hostId,status)=>{
    const result=await pool.query(`Update bookings set status=$1 from properties  where bookings.property_id = properties.id and bookings.id=$2 and properties.host_id =$3 returning bookings.*`,[status,bookingId,hostId]);
    return result.rows[0];

}