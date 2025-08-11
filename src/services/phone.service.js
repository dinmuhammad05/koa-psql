import db from "../db/index.js";

class PhoneService {
    async create(body) {
        const { phonenumber, userid } = body;
        const data = await db.query(
            `insert into phonenumbers (phonenumber, userid) values ($1, $2) returning *`,
            [phonenumber, userid]
        );

        return data.rows[0];
    }

    async getAll() {
        const data = await db.query(
            `SELECT 
                p.id AS phoneId,
                p.phonenumber,
                u.id AS userid,
                u.name,
                a.address
             FROM phonenumbers p
             JOIN users u ON p.userid = u.id
             LEFT JOIN address a ON a.userid = u.id`
        );
        return data.rows;
    }

    async getByPhone(body) {
        const { phonenumber } = body;
        const data = await db.query(
            `SELECT 
					p.phonenumber,
					p.id AS phoneid,
					u.name,
					u.id AS userid,
					a.address
				FROM phonenumbers p
				JOIN users u ON p.userid = u.id
				LEFT JOIN address a ON a.userid = u.id
				WHERE p.phonenumber ILIKE '%' || $1 || '%'`,
            [phone]
        );

        return data.rows[0];
    }

    async update(id, body) {
        const { phonenumber: phone, userid } = body;
        const data = await db.query(
            `UPDATE phonenumbers
             SET 
                phonenumber = COALESCE($1, phonenumber),
                userid = COALESCE($2, userid)
             WHERE id = $3
             RETURNING *`,
            [phone, userid, id]
        );
        return data.rows[0];
    }

    async delete(id) {
        const data = await dbquery(
            `delete from phonenumbers where id = $1 returning *`,
            [id]
        );

        return data.rows[0];
    }
}

export default new PhoneService();
