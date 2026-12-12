import express from "express";
import User from "../modules/user.js";
import jwt from "jsonwebtoken";
import bcrypt from 'bcryptjs'
import checktoken from "../middlewares/checkToken.js";

const router = express.Router();

const mykeyPassword = "key-for-testing-123"

// sign up code
router.post("/sign", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ msg: "All field required." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ msg: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, email, password: hashedPassword });

    const token = jwt.sign({ userId: newUser._id }, mykeyPassword);
    res.cookie("jwtToken", token, {
      httpOnly: true,
      sameSite: "strict",
    });

    return res.status(201).json({ msg: "Sign up Successful." });
  } catch (error) {
    return res.status(500).json({ msg: "Try again later." });
  }
});

// login code
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(401).json({ msg: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(401).json({ msg: "User not found" });
    }

    // for learn
    const token = jwt.sign({ userId: existingUser._id }, mykeyPassword);
    console.log(token);
    res.cookie("jwtToken", token, {
      httpOnly: true,
      sameSite: "strict",
    });

    return res.status(200).json({ msg: "Login Successful" });
  } catch (error) {
    return res.status(500).json({ msg: "Try again later." });
  }
});

router.get("/check", checktoken, async (req, res) => {
  try {
    return res.status(200).json({msg:'ok'});
  } catch (error) {
    return res.status(500).json({ msg: "Try again later." });
  }
});

// logout
router.post("/logout", (req, res) => {
  res.clearCookie("jwtToken", {
    httpOnly: true,
    sameSite: "strict",
  });
  return res.status(200).json({ msg: "Logout Successful" });
});

export default router;
