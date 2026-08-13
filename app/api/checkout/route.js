import { NextResponse } from "next/server";
import stripe from "@/lib/stripe";

export async function POST(request) {
  try {
    const body = await request.json();

    const { items } = body;

    if (!items || items.length === 0) {
      return NextResponse.json(
        {
          error: "Cart is empty.",
        },
        {
          status: 400,
        }
      );
    }

    const lineItems = items.map((item) => ({
      price_data: {
        currency: "usd",

        product_data: {
          name: item.name,
        },

        unit_amount: Math.round(
          Number(item.price) * 100
        ),
      },

      quantity: item.quantity,
    }));

    const session =
      await stripe.checkout.sessions.create({
        mode: "payment",

        line_items: lineItems,

        success_url:
          `${process.env.NEXT_PUBLIC_BASE_URL}` +
          "/checkout/success",

        cancel_url:
          `${process.env.NEXT_PUBLIC_BASE_URL}` +
          "/checkout",

        billing_address_collection: "required",

        shipping_address_collection: {
          allowed_countries: ["BD"],
        },
      });

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.error(
      "Stripe Checkout Error:",
      error
    );

    return NextResponse.json(
      {
        error: "Unable to create checkout session.",
      },
      {
        status: 500,
      }
    );
  }
}