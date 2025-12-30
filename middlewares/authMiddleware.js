// // // middleware/authMiddleware.js
// // import jwt from "jsonwebtoken";
// // import { body } from "express-validator";
// // import rateLimit from "express-rate-limit";

// // export const protect = (req, res, next) => {
// //   let token = req.headers.authorization?.split(" ")[1];
// //   if (!token) return res.status(401).json({ error: "No token" });

// //   try {
// //     const decoded = jwt.verify(token, process.env.JWT_SECRET);
// //     req.admin = decoded;
// //     next();
// //   } catch {
// //     res.status(401).json({ error: "Invalid token" });
// //   }
// // };

// // export const messageValidation = [
// //   body("email").isEmail(),
// //   body("message").isLength({ min: 10 }),
// // ];
// // export const contactLimiter = rateLimit({
// //   windowMs: 10 * 60 * 1000,
// //   max: 5,
// // });

// import jwt from "jsonwebtoken";
// import { body, validationResult } from "express-validator";
// import rateLimit from "express-rate-limit";

// // Protect admin routes
// export const protect = (req, res, next) => {
//   const token = req.headers.authorization?.split(" ")[1];
//   if (!token) return res.status(401).json({ error: "No token provided" });

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.admin = decoded; 
//     next();
//   } catch (error) {
//     console.error(error);
//     res.status(401).json({ error: "Invalid token" });
//   }
// };

// // Validation for contact form
// export const messageValidation = [
//   body("email").isEmail().withMessage("Enter a valid email"),
//   body("message").isLength({ min: 10 }).withMessage("Message must be at least 10 characters"),
//   (req, res, next) => {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({ errors: errors.array() });
//     }
//     next();
//   },
// ];

// // Rate limiter
// export const contactLimiter = rateLimit({
//   windowMs: 10 * 60 * 1000,
//   max: 5,
//   message: "Too many requests from this IP, please try again later.",
//   standardHeaders: true,
//   legacyHeaders: false,
// });
