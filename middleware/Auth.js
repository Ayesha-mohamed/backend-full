const jwt = require("jsonwebtoken");
const { model } = require("mongoose");

// require("dotevn").config()
const dotenv = require("dotenv");

const verifyToken = (req, res, next) =>{
    const token = req.headers["authorization"];
    if(!token){
        return res.status(400).json({message: "no token provided"})
    }

    try{
        const decoded = jwt.verify(token.split("")[1], process.env.jwt_secret)
        res.user = decoded
        next()

    } catch (error){
        res.status(400).json({message: "Invalid token"})

    }
    

}

 const isAdmin = (req,res) => {
        if(req.user.role !== "admin"){
            return res.status(403).json({message: "Admin only"})
        }
        next()
    }


module.exports = {verifyToken, isAdmin}

 



// const jwt = require("jsonwebtoken");
// const dotenv = require("dotenv");

// dotenv.config();

// const verifyToken = (req, res, next) => {
//     const authHeader = req.headers["authorization"];

//     if (!authHeader) {
//         return res.status(400).json({ message: "No token provided" });
//     }

//     // Expecting header like: "Bearer <token>"
//     const token = authHeader.split(" ")[1];

//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.user = decoded; // user info ku dar request object
//         next();
//     } catch (error) {
//         return res.status(400).json({ message: "Invalid token" });
//     }

//     const isAdmin = (req,res) => {
//         if(req.user.role !== "admin"){
//             return res.status(403).json({message: "Admin only"})
//         }
//         next()
//     }
    
// };

// module.exports = { verifyToken };
