import pool from "../config/db.js";

export const deleteProperty=async(id,hostId)=>{
    const result=await pool.query(`Delete from properties where id=$1 and host_id=$2 returning *`,[id,hostId]);
    return result.rows[0];
}