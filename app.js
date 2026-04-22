
// const express = require('express');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const Stripe = require('stripe')

// dotenv.config();
// const app = express();
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
// app.use(cors({origin:process.env.CLIENT_URL}))
// app.use(express.json())

// //ApI to create chckout
// app.post('/create-checkout-session', async(req,res)=>{
//     try{
// const {product} = req.body;
// const session = await stripe.checkout.sessions.create({
//     payment_method_types : ['card'],
//     line_items:[
//         {
//             price_data:{
//                 currency: 'usd',
//                 product_data: {
//                     name :product.name,
//                     images : [product.image],
                    
//                 },
//                 unit_amount: product.price*100
//             },
//             quantity: 1,
//         }
//     ],
// mode: "payment",
// sucess_url : `${process.env.CLIENT_URL}/sucess`,
// cancel_url :   `${process.env.CLIENT_URL}/cancel`,
// })
// res.json({url: session.url})
//     }catch(error){
//   res.status(500).json({error: error.message})
//     }
// })

// app.listen(4000,()=>{
// console.log("Server started from bcknd");

// })
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const Stripe = require('stripe');

dotenv.config();
const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Allow frontend origin
app.use(cors({
    origin: process.env.CLIENT_URL,
}));

app.use(express.json());

// Checkout API
app.post('/create-checkout-session', async (req, res) => {
    try {
        const { product } = req.body;

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: product.name,
                            images: [product.image],
                        },
                        unit_amount: product.price * 100,
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${process.env.CLIENT_URL}/success`,
            cancel_url: `${process.env.CLIENT_URL}/cancel`,
        });

        res.json({ url: session.url });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(4000, () => {
    console.log("Server running on port 4000");
});
