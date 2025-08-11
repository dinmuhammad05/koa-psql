import phone from "../services/phone.service.js";

class PhoneController {
    async create(ctx) {
        const newPhone = await phone.create(ctx.request.body);
        ctx.status = 201;
        ctx.body = newPhone;
    }

    async getAll(ctx) {
        const phNumbers = await phone.getAll();
        ctx.status = 200;
        ctx.body = phNumbers;
    }

    async getByPhone(ctx) {
        const phNumbers = await phone.getByPhone(ctx.request.body);
        if (!phNumbers) {
            ctx.throw(404, "not found");
        }

        ctx.status = 200;
        ctx.body = phNumbers;
    }

    async update(ctx) {
        const updatePh = await phone.update(ctx.params.id, ctx.request.body);
        if (!updatePh) {
            ctx.throw(404, "not found");
        }
        ctx.status = 200;
        ctx.body = updatePh;
    }

    async delete(ctx) {
        const deleted = await phone.delete(ctx.params.id);
        if (!deleted) ctx.throw(404, "not found");
        ctx.status = 200;
        ctx.body = {};
    }
}

export default new PhoneController();
