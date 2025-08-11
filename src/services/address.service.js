import db from "../db/index.js";

class AddressService {
    async create(body) {
        const { address, userid } = body;
        const data = await db.query(
            `insert into address (address, userid) values ($1, $2) returning *`,
            [address, userid]
        );
        return data.rows;
    }

    async getAll() {
        const data = await db.query(
            `SELECT 
                a.address,
                u.id AS userid,
                u.name,
                p.id AS phoneid,
                p.phonenumber
            FROM address a
            JOIN users u ON a.userid = u.id
            LEFT JOIN phonenumbers p ON p.userid = u.id`
        );

        return data.rows;
    }

    async getById(address) {
        const data = await db.query(
            `SELECT 
					a.address,
					u.id AS userid,
					u.name,
					p.id AS phoneid,
					p.phonenumber
				FROM address a
				JOIN users u ON a.userid = u.id
				LEFT JOIN phonenumbers p ON p.userid = u.id
				WHERE a.address ILIKE '%' || $1 || '%'`,
            [address]
        );
        return data.rows;
    }

    async update(id, address, userid) {
        const updated = await db.query(
            `UPDATE address
             SET 
                address = COALESCE($1, address),
                userid = COALESCE($2, userid)
             WHERE id = $3
             RETURNING *`,
            [address, userid, id]
        );
        return data.rows;
    }

    async delete(id) {
        const data = await db.query(
            `delete from address where id = $1 returning *`,
            [id]
        );
        return data.rows;
    }
}

export default new AddressService();
