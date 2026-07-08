const db = require("../db");

async function saveSession(
    telegramId,
    packageId,
    step,
    orderId = null
) {

    const sql = `
        INSERT INTO user_sessions
        (
            telegram_id,
            selected_package_id,
            order_id,
            current_step
        )

        VALUES
        (?, ?, ?, ?)

        ON DUPLICATE KEY UPDATE

        selected_package_id = VALUES(selected_package_id),

        order_id = VALUES(order_id),

        current_step = VALUES(current_step)
    `;


    await db.query(sql, [

        telegramId,

        packageId,

        orderId,

        step

    ]);

}

async function getSession(telegramId) {

    const sql = `
        SELECT *
        FROM user_sessions
        WHERE telegram_id = ?
    `;

    const [rows] = await db.query(sql, [telegramId]);

    return rows.length ? rows[0] : null;
}

async function deleteSession(telegramId) {

    await db.query(
        "DELETE FROM user_sessions WHERE telegram_id=?",
        [telegramId]
    );
}

module.exports = {
    saveSession,
    getSession,
    deleteSession
};