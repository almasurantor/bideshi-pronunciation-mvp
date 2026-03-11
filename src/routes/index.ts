import { Router } from "express";
import pronunciationRoutes from "./pronunciationRoutes";

const router = Router();
router.use("/pronunciation", pronunciationRoutes);

export default router;
