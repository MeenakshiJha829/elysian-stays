// import { addPropertyImage } from "../models/image.model.js ";

// export const uploadPropertyImages=async(req ,res)=>{
//     console.log(req.files);
//     try{
//         const {propertyId}=req.params;

//         if(!req.files || req.files.length === 0){
//             return res.status(400).json({
//                 success:false,
//                 message:"Please upload at least one image",
//             });

//         }

//         const uploadImages=[];

//         for(const file of req.files){
//             const image=await addPropertyImage(propertyId,file.path);

//             uploadImages.push(images);
//         }

//         return res.status(201).json({
//             success:true,
//             message:"Images upload successfully",
//             images:uploadImages,
//         });
//     }catch(error){
//         console.error(error);

//         return res.status(500).json({
//             success:false,
//             message:"Internal Server Error",
//         });

//     }
    
// };


// import { v2 as cloudinary } from "cloudinary";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import { addPropertyImage } from "../models/image.model.js";

const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "elysian-stays",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};

export const uploadPropertyImages = async (req, res) => {
  try {
    const { propertyId } = req.params;

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please upload at least one image",
      });
    }

    const uploadedImages = [];

    for (const file of req.files) {
      const result = await uploadToCloudinary(file.buffer);

      const image = await addPropertyImage(
        propertyId,
        result.secure_url
      );

      uploadedImages.push(image);
    }

    return res.status(201).json({
      success: true,
      images: uploadedImages,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};