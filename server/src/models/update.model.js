import pool from "../config/db.js";


export const updateProperty = async(
    id,
    hostId,
    title,
    description,
    pricePerNight,
    country,
    city,
    address,
    guests,
    bedrooms,
    beds,
    bathrooms,
    propertyType
)=>{
    const result= await pool.query(`Update properties set title=$1,description=$2,price_per_night=$3,country= $4, city=$5,address=$6,guests=$7,bedrooms=$8,beds=$9, bathrooms=$10,property_type=$11 where  id=$12 and host_id= $13 returning *`,[
        title,description,pricePerNight,country,city,address,guests,bedrooms,beds,bathrooms,propertyType,id,hostId
    ]);

    return result.rows[0];
};



