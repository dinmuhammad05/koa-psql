import user from "../services/users.service.js";

class UserController {
    async create(ctx) {
        const newUser = await user.create(ctx.request.body);
        ctx.status = 201;
        ctx.body = newUser;
    }

    async getAll(ctx) {
        const users = await user.getAll();
        ctx.status = 200;
        ctx.body = users;
    }

    async getById(ctx) {
        const User = await user.getById(ctx.params.id);
        if (!User) {
            ctx.throw(404, "User not found");
        }
        ctx.status = 200;
        ctx.body = User;
    }

    async update(ctx) {
        const User = await user.update(ctx.params.id, ctx.request.body);
        if (!user) {
            ctx.throw(404, "user not found");
        }
        ctx.status = 200;
        ctx.body = User;
    }

    async delete(ctx) {
        const deletedUser = await user.delete(ctx.params.id);
        if (!deletedUser) {
            ctx.throw(404, "user not found");
        }
        ctx.status = 200;
        ctx.body = {};
    }
}

export default new UserController();
