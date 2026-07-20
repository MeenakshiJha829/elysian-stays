import pool from  "../config/db.js";

export const createBooking =async(propertyId,guestId,checkIn,checkOut,totalPrice)=>{
    const result=await pool.query(`Insert into bookings (property_id,guest_id,check_in,check_out,total_price) Values($1,$2,$3,$4,$5) returning *`,[propertyId,guestId,checkIn,checkOut,totalPrice]);

    return result.rows[0];

};

export const getPropertyById=async(propertyId)=>{
    const result=await pool.query(`Select * from properties where id=$1`,[propertyId]);
    return result.rows[0];
};


export const findConflictingBooking=async(propertyId,checkIn,checkOut)=>{
    const result=await pool.query(`Select * from bookings where property_id=$1 And status IN('pending','confirmed')
        And (
        check_in < $3
        And check_out  > $2
        )`,[propertyId,checkIn,checkOut]);

        return result.rows[0];
}


export const getMyBookings=async(guestId)=>{
    const result=await pool.query(`Select b.id,b.check_in,b.check_out,b.total_price,b.status,b.created_at,   p.title,p.city,p.country from bookings b join properties p on b.property_id =p.id where b.guest_id =$1 order by b.created_at Desc`,[guestId]);

    return result.rows;
}

export const getHostBookings =async(hostId)=>{
    const result = await pool.query(`Select  b.id,b.check_in,b.check_out,b.total_price,b.status,b.created_at,    p.title, u.full_name,u.email   from bookings b join properties p  on b.property_id=p.id Join users u on b.guest_id =u.id where p.host_id=$1 order by b.created_at DESC`,[hostId]);

    return result.rows;
}