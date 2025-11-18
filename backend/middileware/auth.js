const jwt  = require("jsonwebtoken")

const verifyToken  = async(req,res,next)=>{
    let token = req.headers["authorization"]

    if (!token) {
        return res.status(400).json({ message: "Token missing" });
    }

    // Expecting "Bearer <token>"
    if (token.startsWith("Bearer ")) {
        token = token.split(" ")[1];
    } else {
        return res.status(400).json({ message: "Invalid token format" });
    }

    jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.status(400).json({ message: "Invalid token" });
        }
         console.log("decoded token:", decoded); 
        req.user = decoded;
        next(); // ⭐ now runs only after verification
    });
};


module.exports = verifyToken