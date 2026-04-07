var prisma = require("../config/prisma");

const insertProduct = async (req, res) => {
    try {

        const products = req.body;
        for (let i = 0; i < products.length; i++) {
            const { name, price, stock } = products[i];
            await prisma.products.create({
                data: {
                    name, price,
                    inventory: {
                        create: { stock }
                    }
                },
                include: {
                    inventory: true
                }
            });
        }

        return res.json({
            status: "Success",
            message: "Product inserted Successfully"
        });
    } catch (err) {
        console.log("Inserting Product API error", err);
        return res.json({
            status: "error",
            message: err.message
        })

    }

}

module.exports = { insertProduct }


