const express = require("express");

const router = express.Router(); 

const authMiddleware =
require("../middleware/authMiddleware");

const { register,  verifyOTP , login} = require("../controllers/authController");

router.post("/register", register); 

router.post("/verify-otp", verifyOTP); 

router.post("/login", login);  


router.get(
  "/profile",
  authMiddleware,
  (req, res) => {

    res.status(200).json({
      success: true,
      user: req.user
    });

  }
);
console.log("login")

module.exports = router;        