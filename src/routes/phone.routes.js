import controller from "../controllers/address.controller.js";
import Router from "@koa/router";

const router = new Router({ prefix: "/phone" });

router
	.post("/", controller.create)
	.get("/", controller.getAll)
	.get("/:id", controller.getByaddress)
	.patch("/:id", controller.update)
	.delete("/:id", controller.delete);

	export default router