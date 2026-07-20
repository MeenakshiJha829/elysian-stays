
const hostMiddleware= (req,res,next)=>{
    if(req.user.role !== "host"){
        return res.status(403).json({
            success:false,
            message:"Only hosts can perform this action .",
        });
    }
    next();

}

export default hostMiddleware;