import express from "express";
import UserController from "./controllers/userController.js";
import authenticate from "./middleware/authenticate.js";
import axios from "axios";
import ParkirController from "./controllers/parkirController.js";
const router = express.Router();

// USER
router.get("/user", UserController.get);
router.get("/user/me", authenticate, UserController.me);
router.get("/user/:id", UserController.detail);
router.post("/user", UserController.store);
router.post("/user/login", UserController.login);
router.post("/user/register", UserController.register);
router.put("/user/:id", UserController.update);
router.delete("/user/:id", UserController.delete);

router.get("/bitcoin-price-index", async (req, res) => {
  const response = await axios.get(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&utm_source=chatgpt.com"
  );
  return res.json(response.data);
});

router.get("/parkir", authenticate, ParkirController.get);
router.post("/parkir", authenticate, ParkirController.order);
router.put("/parkir/:id", authenticate, ParkirController.update);
router.delete("/parkir/:id", authenticate, ParkirController.cancel);

export default router;
