
const Groq = require("groq-sdk");
const aiModel = require("../models/productmodels");

const groq = new Groq({
    apiKey: process.env.AI_API_KEY
});

const chat = async (req, res,next) => {
    try {
        console.log("Request body:", req.body);
        const question = req.body.question;

        if (!question) {
            return res.status(400).json({
                message: "Question is required"
            });
        }

        const products = await aiModel.getallproducts();

        let productList = "";

        products.forEach((p) => {
            productList += `
Product ID: ${p.pid}
Name: ${p.product_name}
Brand: ${p.product_brand}
Price: ₹${p.price}
Description: ${p.descr}

`;
        });

        const response = await groq.chat.completions.create({
            model: "openai/gpt-oss-20b",

            messages: [
                {
                    role: "system",
                    content: `
You are an AI Shopping Assistant for an ecommerce website.

Recommend ONLY products from the product list below.

If a suitable product is not available, politely tell the user that it is unavailable in the store.

While recommending, explain why the product matches the user's needs.

Available Products:

${productList}
`
                },
                {
                    role: "user",
                    content: question
                }
            ]
        });

        res.status(200).json({
            answer: response.choices[0].message.content
        });

    }
    catch (err) {
        next(err);
    }
};

module.exports = { chat };
