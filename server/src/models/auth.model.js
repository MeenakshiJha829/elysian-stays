import pool from "../config/db.js";

export const findUserByEmail = async(email)=>{
    const result=await pool.query("Select * from users where email=$1",[email]);
    return result.rows[0];
}

export const createUser=async(fullName, email, hashedPassword,phone)=>{
    const result=await pool.query(`Insert into users (full_name,email, password,phone) Values($1,$2,$3,$4) returning  id,full_name,email,phone,role,created_at `,[fullName,email,hashedPassword,phone]);
    return result.rows[0];
};