const jwt = require("jsonwebtoken");

const auth = async (req, res, next) => {
  let token = req.headers["authorization"];
  if (!token) return res.status(401).json({ message: "Access denide . No Token Provided" });

  token = token.split(" ")[1]
  jwt.verify(token,process.env.SECRET_KEY ,(err,decoded) =>{
    if(err){
      return res.status(401).json({ message: " Invalid Token " })
    }else{
      console.log(decoded)
      req.user = decoded
      next()
    }
  })
};

module.exports = auth
