import jwt from "jsonwebtoken";
const socketAuth = (socket, next) => {
    try{
        const cookieHeader = socket.handshake.headers.cookie ||"";
        // Find the token cookie
        const token =cookieHeader
        .split(";")
        .find((item)=> item.trim().startsWith("token="))
        ?.split("=")[1];
        if(!token)
        {
            return next(new Error("Authentication required"));
        }
        // verify JWT
        const decoded = jwt.verify(decodeURIComponent(token), process.env.JWT_SECRET);
        // socket user details ,l
        socket.user = decoded;
        next();
    }
    catch(error){
        next(new Error("Invalid or expired token"))
    }
}

export default socketAuth;