import Koa from "koa";
import bodyParser from "koa-bodyparser";
import userRouter from "./routes/user.routes.js";
import addressRouter from "./routes/address.routes.js";
import phoneRoutes from "./routes/phone.routes.js";

import { errorHandle } from "./middlewares/error.midleware.js";

const app = new Koa();
const PORT = 1024;

app.use(bodyParser());

app.use(errorHandle);

app.use(userRouter.routes())
	.use(userRouter.allowedMethods())
    .use(addressRouter.routes())
	.use(addressRouter.allowedMethods())
    .use(phoneRoutes.routes())
    .use(phoneRoutes.allowedMethods());
	

app.listen(PORT, () => console.log("server running on port", PORT));
