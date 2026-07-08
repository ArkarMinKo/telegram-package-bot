const db = require("../db");

async function saveSession(telegramId, orderId, step) {

    await db.query(

        `
        INSERT INTO admin_sessions
        (
            telegram_id,
            order_id,
            current_step
        )

        VALUES (?, ?, ?)

        ON DUPLICATE KEY UPDATE

        order_id = VALUES(order_id),

        current_step = VALUES(current_step)

        `,

        [
            telegramId,
            orderId,
            step
        ]

    );

}

async function getSession(telegramId) {

    const [rows] = await db.query(

        `
        SELECT *
        FROM admin_sessions
        WHERE telegram_id=?
        `,

        [telegramId]

    );

    return rows[0];

}

async function clearSession(telegramId) {

    await db.query(

        `
        DELETE
        FROM admin_sessions
        WHERE telegram_id=?
        `,

        [telegramId]

    );

}

module.exports = {
    saveSession,
    getSession,
    clearSession
};