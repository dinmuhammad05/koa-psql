import address from "../services/address.service.js";

class addressController {
    async create(ctx) {
        const newaddress = await address.create(ctx.request.body);
        ctx.status = 201;
        ctx.body = newaddress;
    }

    async getAll(ctx) {
        const phNumbers = await address.getAll();
        ctx.status = 200;
        ctx.body = phNumbers;
    }

    async getByaddress(ctx) {
        const phNumbers = await address.getByaddress(ctx.request.body);
        if (!phNumbers) {
            ctx.throw(404, "not found");
        }

        ctx.status = 200;
        ctx.body = phNumbers;
    }

    async update(ctx) {
        const updatePh = await address.update(ctx.params.id, ctx.request.body);
        if (!updatePh) {
            ctx.throw(404, "not found");
        }
        ctx.status = 200;
        ctx.body = updatePh;
    }

    async delete(ctx) {
        const deleted = await address.delete(ctx.params.id);
        if (!deleted) ctx.throw(404, "not found");
        ctx.status = 200;
        ctx.body = {};
    }
}

export default new addressController();
