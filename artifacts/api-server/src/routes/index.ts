import { Router, type IRouter } from "express";
import healthRouter from "./health";
import announcementsRouter from "./announcements";
import postsRouter from "./posts";
import directoryRouter from "./directory";
import emergencyRouter from "./emergency";
import eventsRouter from "./events";
import jobsRouter from "./jobs";
import dashboardRouter from "./dashboard";
import rolesRouter from "./roles";
import namazTimesRouter from "./namaz-times";

const router: IRouter = Router();

router.use(healthRouter);
router.use(announcementsRouter);
router.use(postsRouter);
router.use(directoryRouter);
router.use(emergencyRouter);
router.use(eventsRouter);
router.use(jobsRouter);
router.use(dashboardRouter);
router.use(rolesRouter);
router.use(namazTimesRouter);

export default router;
