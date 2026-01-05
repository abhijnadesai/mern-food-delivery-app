import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.token; // ✅ FIXED

    if (!token) {
      return res.json({ success: false, message: "Not Authorized. Login again" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = { userId: decoded.id };
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Auth Error" });
  }
};

export default authMiddleware;
