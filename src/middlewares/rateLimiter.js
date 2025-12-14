import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 50,
  message: { message: "Terlalu banyak request, coba lagi nanti." }
});

export default limiter;
