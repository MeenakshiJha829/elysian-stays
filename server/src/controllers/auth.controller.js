import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { findUserByEmail,createUser } from "../models/auth.model.js";


export const register =async(req ,res)=>{
    try{
        const fullName = req.body.fullName?.trim();
        const email = req.body.email?.trim().toLowerCase();
        const password = req.body.password;
        const phone = req.body.phone?.trim();

        
        if(!fullName || !email || !password){
            return res.status(400).json({status:false,message:"Please fill all required fields",});

        }

        const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailRegex.test(email)){
            return res.status(400).json({
                status:false,
                message:"Invalid email format",
            });
        }

        if(password.length<8){
            return res.status(400).json({
                status:false,
                message:"Password must be at least 8 characters long",
            });

        }


        const existingUser = await findUserByEmail(email);

        if(existingUser){
            return res.status(409).json({
                status:false,
                message:"Email already exists",
            })
        }

        const hashedPassword=await bcrypt.hash(password,10);

        const user=await createUser(fullName,email,hashedPassword,phone);

        return res.status(201).json({
            status:true,
            message:"User registered successfully",
            user,
        });
    }catch(error){
        console.error(error);
        return res.status(500).json({
            status:false,
            message:"Internal Server Error",
        });
    }
};


export const login =async(req,res)=>{
    try{
        const email=req.body.email?.trim().toLowerCase();
        const password=req.body.password;

        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"Email and password are required",
            });
        }

        const user=await findUserByEmail(email);

        if(!user){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password",
            });
        }

        const isMatch =await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password",
            });
        }

        const token=jwt.sign(
            {
                id:user.id,
                email:user.email,
                role:user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"7d",
            }
        );

        console.log(token);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user.id,
                fullName: user.full_name,
                email: user.email,
                role: user.role,
             },
        })
    }catch(error){
        console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
    
    }
}