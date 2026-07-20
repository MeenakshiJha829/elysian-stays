import pool from  "../config/db.js";

export const addPropertyImage=async(propertyId,imageUrl)=>{
    const result=await pool.query(`Insert into property_images (property_id,image_url) Values ($1,$2) returning *`,[propertyId,imageUrl]);

    return result.rows[0];
}
