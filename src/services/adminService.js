const db = require("../db");


async function getOrder(orderId) {

    const sql = `
        SELECT
            o.*,
            u.username,
            u.name
        FROM orders o

        LEFT JOIN users u
            ON o.user_id = u.telegram_id

        WHERE o.id = ?
    `;


    const [rows] =
        await db.query(sql, [orderId]);


    return rows[0];

}



module.exports = {
    getOrder
};