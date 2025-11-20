import GenericModal from "../ui-components/GenericModal";

import '@fortawesome/fontawesome-free/css/all.min.css';


const featuresHintInfo = [
    "Your website will be able to handle unlimited traffic",
    "Your website will be able to handle unlimited submissions forms, signup forms, contact forms, etc.",
    "Unlimited analytics metrics like page view, country, browser, device, etc.",
    "Unlimited session recording for your website (see execatly what happen in private mode)",
    "Custom landing pages for your website (create a landing page for your product or service)",
    "Email notifications: you will get email notifications when someone submits a form, signs up, etc.",
];




const pricingPlans = [
    {
        name: "Starter",
        price: "$49",
        ideas: "5 Ideas",
        bgClass: "bg-orange-50 dark:bg-orange-900/20",
        textClass: "text-orange-600 dark:text-orange-400",
        buttonClass: "bg-gray-900 dark:bg-gray-700 text-white hover:bg-gray-800 dark:hover:bg-gray-600",
        buttonText: "Buy Now",
        features: [
            "50 landing pages templates",
            "Unlimited traffic",
            "Unlimited submissions",
            "Unlimited analytics",
            "Custom domains",
            "AI-powered editing",
            "Spam protection",
            "Email notifications",
        ],
        stripeLink: "https://buy.stripe.com/dRm28s6uQ2pCbs27Tt4ko01"
    },
    {
        name: "Growth",
        price: "$79",
        ideas: "20 Ideas",
        bgClass: "bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30",
        textClass: "text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600 dark:from-orange-400 dark:to-amber-400",
        buttonClass: "bg-gradient-to-r from-orange-600 to-amber-600 text-white hover:shadow-xl transform hover:scale-105",
        buttonText: "Buy Now",
        isPopular: true,
        scale: true,
        features: [
            "200 landing pages templates",
            "Unlimited session recording",
            "Unlimited traffic",
            "Unlimited submissions",
            "Unlimited analytics",
            "Custom domains",
            "AI-powered editing",
            "Spam protection",
            "Email notifications",
        ],
        stripeLink: "https://buy.stripe.com/8x2bJ2dXi6FSeEe7Tt4ko02"
    },
    {
        name: "Pro",
        price: "$149",
        ideas: "50 Ideas",
        bgClass: "bg-amber-50 dark:bg-amber-900/20",
        textClass: "text-amber-600 dark:text-amber-400",
        buttonClass: "bg-gray-900 dark:bg-gray-700 text-white hover:bg-gray-800 dark:hover:bg-gray-600",
        buttonText: "Buy Now",
        features: [
            "600+ landing pages templates",
            "Unlimited traffic",
            "Unlimited submissions",
            "Unlimited analytics",
            "Custom domains",
            "AI-powered editing",
            "Spam protection",
            "Email notifications",
            "Unlimited session recording",
            "Priority support",
        ],
        stripeLink: "https://buy.stripe.com/dRm5kE06s0hu67IgpZ4ko03"
    }
];

export default function PricingModal({ onClose }: { onClose: () => void }) {
    return (

        <GenericModal title="Pricing" onCancel={onClose} footer={null}>



            <section className="py-20 px-4" style={{ zIndex: '9999999999999999' }}>
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                            Simple,  <span
                                className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">One-Time </span>Payment
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            No subscription, only one time payment. We are all bored by subscriptions.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {pricingPlans.map((plan, index) => (
                            <div
                                key={index}
                                className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 ${plan.isPopular ? 'border-2 border-orange-600 dark:border-orange-500 relative shadow-2xl' : ''
                                    } ${plan.scale ? 'transform md:scale-105 hover:shadow-3xl' : ''}`}
                            >
                                {plan.isPopular && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                        <span
                                            className="bg-gradient-to-r from-orange-600 to-amber-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                <div className="text-center mb-6">
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">{plan.name}</h3>
                                    <div className="flex items-baseline justify-center mb-4">
                                        <span className="text-5xl font-bold text-gray-900 dark:text-gray-100">{plan.price}</span>
                                    </div>
                                    <p className="text-orange-600 dark:text-orange-400">One time payment</p>
                                </div>

                                <div className="mb-8">
                                    <div className={`text-center py-3 ${plan.bgClass} rounded-lg mb-6`}>
                                        <span className={`text-2xl font-bold ${plan.textClass}`}>{plan.ideas}</span>
                                    </div>

                                    <ul className="space-y-4">
                                        {plan.features.map((feature, featureIndex) => (
                                            <li key={featureIndex} className="flex items-start" title={featuresHintInfo[featureIndex]}>
                                                <i className="fas fa-check text-orange-600 dark:text-orange-400 mt-1 mr-3"></i>
                                                <span className={`text-gray-600 dark:text-gray-400 ${feature === 'Unlimited session recording' || feature === 'Priority support' ? 'font-bold underline' : ''}`}>{feature}</span>

                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <button
                                    onClick={() => window.open(plan.stripeLink, '_blank')}
                                    className={`w-full py-3 px-6 font-semibold rounded-lg transition-all duration-300 ${plan.buttonClass} cursor-pointer`}
                                >
                                    {plan.buttonText}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12 space-y-2">
                        <p className="text-gray-600 dark:text-gray-400">
                            <i className="fas fa-shield-alt text-green-600 dark:text-green-400 mr-2"></i>
                            All plans include 30-day money-back guarantee
                        </p>
                        <p className="text-gray-600 dark:text-gray-400">
                            <i className="fas fa-lock text-green-600 dark:text-green-400 mr-2"></i>
                            Payment is secured by Stripe
                        </p>
                    </div>
                </div>
            </section>
        </GenericModal>
    );
}