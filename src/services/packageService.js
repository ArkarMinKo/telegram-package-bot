const db = require("../db");

async function getPackages(operator) {

    const sql = `
        SELECT
            c.id AS category_id,
            c.name AS category_name,
            p.id,
            p.name,
            p.price,
            p.duration,
            p.description

        FROM categories c

        INNER JOIN packages p
            ON c.id = p.category_id

        WHERE
            c.operator = ?
            AND c.active = 1
            AND p.active = 1

        ORDER BY
            c.id,
            p.id
    `;

    const [rows] = await db.query(sql, [operator]);

    const grouped = {};

    for (const row of rows) {

        if (!grouped[row.category_name]) {

            grouped[row.category_name] = [];

        }

        grouped[row.category_name].push(row);

    }

    return grouped;

}

async function getPackageById(id) {

    const sql = `
        SELECT
            *
        FROM packages
        WHERE id=?
    `;

    const [rows] = await db.query(sql, [id]);

    return rows[0];

}

module.exports = {
    getPackages,
    getPackageById
};