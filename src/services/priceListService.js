const db = require("../db");

async function getAllPriceLists() {

    const [rows] = await db.query(

        `
        SELECT

            c.operator,

            c.name AS category_name,

            p.id,
            p.name,
            p.price,
            p.duration,
            p.description

        FROM categories c

        JOIN packages p

            ON p.category_id = c.id

        WHERE

            c.active = 1
            AND p.active = 1

        ORDER BY

            c.operator,
            c.sort_order,
            c.id,
            p.sort_order,
            p.id

        `

    );

    return rows;

}

module.exports = {
    getAllPriceLists
};