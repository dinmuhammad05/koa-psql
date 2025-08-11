import controller from "../controllers/user.controller.js";
import Router from "@koa/router";

const router = new Router({ prefix: "/address" });

router
    .post("/", controller.create)
    .get("/", controller.getAll)
    .get("/:id", controller.getById)
    .patch("/:id", controller.update)
    .delete("/:id", controller.delete);

export default router;
