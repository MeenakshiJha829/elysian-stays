import pool from "../config/db.js";

export const createProperty=async(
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
    const result=await pool.query(`Insert into properties (host_id,title,description,price_per_night,country,city,address , guests,bedrooms,beds,bathrooms,property_type) Values ($1, $2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) Returning *`,[
        hostId,title,description,pricePerNight,country,city,address,guests,bedrooms,beds,bathrooms,propertyType
    ]);

    return result.rows[0];
};

export const getAllProperties=async()=>{
    const result=await pool.query(`Select  p.*, u.full_name as host_name
        from properties p Join users u on p.host_id = u.id Order By p.created_at desc`);

        return result.rows;

}

export const getPropertyById=async(id)=>{
    const result=await pool.query(`Select p.*,u.full_name from properties p Join users u on p.host_id=u.id where  p.id=$1`,[id]);
    return result.rows[0];
}