module.exports = (rows) => {

    let message = "💰 PLUGO PRICE LIST\n\n";

    const operators = {};

    // Group by Operator -> Category
    for (const row of rows) {

        if (!operators[row.operator]) {
            operators[row.operator] = {};
        }

        if (!operators[row.operator][row.category_name]) {
            operators[row.operator][row.category_name] = [];
        }

        operators[row.operator][row.category_name].push(row);

    }

    const operatorIcons = {
        Atom: "🟦",
        Mytel: "🟥",
        Mpt: "🟨"
    };

    const categoriesIcons = {
        Data: "📶",
        Min: "📞",
        Plan: "🎁",
        Point: "🎊"
    }

    for (const operator in operators) {

        message += "════════════════════\n\n";

        message += `${operatorIcons[operator] || "📱"} ${operator.toUpperCase()}\n\n`;

        const categories = operators[operator];

        for (const category in categories) {

            message += `${categoriesIcons[category] || "📁"} ${category}\n\n`;

            categories[category].forEach(pkg => {

                message += `📦 ${pkg.name}\n`;

                message += `   💰 ${Number(pkg.price).toLocaleString()} Ks\n`;

                if (pkg.duration) {
                    message += `   ⏳ ${pkg.duration}\n`;
                }

                if (pkg.description) {
                    message += `   📝 ${pkg.description}\n`;
                }

                message += "\n";

            });

            message += "━━━━━━━━━━━━━━\n\n";

        }

    }

    return message;

};