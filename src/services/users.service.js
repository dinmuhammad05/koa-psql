import db from "../db/index.js";

class UsersService {
    async create(body) {
        const { name } = body;
        const data = await dbquery(
            `insert into users (name) values ($1) returning *`,
            [name]
        );
        return data.rows[0];
    }

    async getAll() {
        const data = await db.query(
            `SELECT 
                    u.id AS userId,
                    u.name AS userName,
                    p.id AS phoneId,
                    p.phonenumber AS phoneNumber,
                    a.id AS addressId,
                    a.address AS userAddress
                FROM users u
                JOIN phonenumbers p ON u.id = p.userId
                JOIN address a ON a.userId = u.id`
        );

        return data.rows;
    }

    async getById(id) {
        const data = await pool.query(
            `select 
                u.id,
                u.name, 
                p.phonenumber, 
                a.address
             from users u
              join phonenumbers p ON u.id = p.userid
              join address a ON u.id = a.userid
             where u.id = $1`,
            [id]
        );

        return data.rows[0];
    }

    async update(id, body) {
        const { name } = body;
        const updated = await pool.query(
            `update users set name = $1 where id = $2 returning *`,
            [name, id]
        );
        return data.rows[0];
    }

    async delete(id) {
        const deleted = await pool.query(
            `delete from users where id = $1 returning *`,
            [id]
        );

        return data.rows[0];
    }
}

export default new UsersService();
