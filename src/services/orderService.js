const db = require("../db");
const { v4: uuidv4 } = require("uuid");

async function createDraftOrder(
    telegramId,
    pkg,
    phone
) {

    const [rows] = await db.execute(
        'SELECT operator FROM categories WHERE id = ? LIMIT 1',
        [pkg.category_id]
    );

    const operator = rows.length > 0 ? rows[0].operator : null;

    const sql = `
        INSERT INTO orders(

            user_id,

            operator,

            package_id,

            package_name,

            package_price,

            phone,

            status

        )

        VALUES(
            ?,
            ?,
            ?,
            ?,
            ?,
            ?,
            'draft'

        )
    `;

    const [result] = await db.query(sql, [

        telegramId,

        operator,

        pkg.id,

        pkg.name,

        pkg.price,

        phone

    ]);

    return {

        id: result.insertId,

    };

}

async function getOrderById(orderId) {

    const sql = `
        SELECT
            o.*,
            u.name,
            u.username
        FROM orders o
        LEFT JOIN users u
            ON o.user_id = u.telegram_id
        WHERE o.id = ?
    `;

    const [rows] = await db.query(sql, [orderId]);

    return rows[0];
}

module.exports = {

    createDraftOrder,
    getOrderById

};