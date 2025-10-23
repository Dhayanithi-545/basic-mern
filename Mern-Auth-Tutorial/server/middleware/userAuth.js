import jwt from 'jsonwebtoken'

/* First this middleware function is executed, whenever we hit the 
API Endpoint, this middleware will be executed, it gets the token from the cookie
and from that token it will decoded and it gets the user ID and it adds into the 
req body, and after adding it it uses the next function  to call the controller function */

const userAuth = async (req,res, next)=>{
    const {token} = req.cookies;

    if(!token){
        return res.json({success : false, message: "Not Authorized, Login again"})
    }

    try {
        
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET)

        if(tokenDecode.id){
            req.body.userId = tokenDecode.id
        }else{
            return res.json({success : false, message: "Not authorized, Login Again"})
            
        }
        next() // Calls the controller function
    } catch (error) {
        return res.json({success : false, message: error.message})
        
    }
}

export default userAuth