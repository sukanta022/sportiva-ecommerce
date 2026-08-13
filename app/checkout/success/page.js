import Link from "next/link";

export default function CheckoutSuccessPage() {
    return (
        <main className="min-h-screen bg-neutral-50">
            <section className="mx-auto flex min-h-[75vh] max-w-2xl items-center justify-center px-6 py-20">

                <div className="w-full rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-sm sm:p-12">

                    {/* Success Icon */}
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                        <span className="text-4xl text-green-500">
                            ✓
                        </span>
                    </div>

                    {/* Heading */}
                    <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-green-600">
                        Payment Successful
                    </p>

                    <h1 className="mt-3 text-3xl font-black tracking-tight text-neutral-950 sm:text-4xl">
                        Thank You For Your Order!
                    </h1>

                    <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-neutral-500 sm:text-base">
                        Your payment has been successfully processed.
                        We appreciate your purchase and will start
                        preparing your order shortly.
                    </p>

                    {/* What's Next */}
                    <div className="mt-8 rounded-2xl bg-neutral-50 p-5 text-left">
                        <p className="text-sm font-bold text-neutral-950">
                            What happens next?
                        </p>

                        <ul className="mt-3 space-y-2 text-sm leading-6 text-neutral-500">
                            <li>
                                ✓ Your order is being processed.
                            </li>

                            <li>
                                ✓ Your items are being prepared for delivery.
                            </li>

                            <li>
                                ✓ You will receive your order details shortly.
                            </li>
                        </ul>
                    </div>

                    {/* Continue Shopping */}
                    <Link
                        href="/products"
                        className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-7 py-3.5 text-sm font-bold text-neutral-950 transition-all hover:-translate-y-0.5 hover:bg-green-400 hover:shadow-lg"
                    >
                        Continue Shopping
                        <span aria-hidden="true">→</span>
                    </Link>

                </div>

            </section>
        </main>
    );
}