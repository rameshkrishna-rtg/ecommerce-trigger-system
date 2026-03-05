var prisma = require("../config/prisma")


//Post-Creating Customer Order
const createCustomer = async (req, res) => {
    try {
        const { name, email, phno, orders } = req.body;

        const customer = await prisma.customer.create({
            data: {
                name,
                email,
                phno,
                orders: {
                    create: {
                        items: {
                            create: {
                                pid: orders.items.pid,
                                qty: orders.items.qty
                            }
                        }
                    }
                }
            },
            include: {
                orders: {
                    include: {
                        items: true
                    }

                }
            }
        });

        return res.json({
            status: "Success",
            message: "Customer data created"
        });
    } catch (err) {
        console.log("Customer Data inserting API error", err);

        return res.json({
            status: "error",
            error: err.message
        });
    }
};

module.exports = { createCustomer }