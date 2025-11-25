export const form1 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-white border border-gray-200 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-gray-900 mb-1.5">Join Waitlist</div>
                <div class="bg-gray-50 border border-gray-200 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-gray-900 text-white rounded-md p-1.5 text-[11px] font-medium">Join Now</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 1</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-white border border-gray-200 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">Join the Waitlist</h2>
            <p class="text-sm text-gray-500 mb-6">Be the first to know when we launch. Get exclusive early access.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-md outline-none text-sm focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-gray-900 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-gray-800 transition-colors"
                >
                    Join Now
                </button>
            </form>
        </div>
    `,
}


export const form2 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-gray-50 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-gray-900 mb-1.5">Get Early Access</div>
                <div class="bg-white border border-gray-200 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email address</div>
                <div class="bg-blue-600 text-white rounded-md p-1.5 text-[11px] font-medium">Reserve Spot</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 2</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-gray-50 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">Get Early Access</h2>
            <p class="text-sm text-gray-500 mb-6">Reserve your spot and receive exclusive benefits when we launch.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email address" 
                    required
                    class="w-full px-3 py-3 bg-white border border-gray-200 rounded-md outline-none text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-blue-600 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-blue-700 transition-colors"
                >
                    Reserve Your Spot
                </button>
            </form>
        </div>
    `,
}

export const form3 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-white rounded-lg p-3 shadow-sm mb-2">
                <div class="font-semibold text-[13px] text-gray-900 mb-1.5">Claim Your Reward</div>
                <div class="bg-gray-50 border border-gray-200 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Your email</div>
                <div class="bg-emerald-600 text-white rounded-md p-1.5 text-[11px] font-medium">Claim Now</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 3</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-white rounded-lg shadow-md">
            <h2 class="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">Claim Your Free Reward</h2>
            <p class="text-sm text-gray-500 mb-6">Sign up now to receive your exclusive welcome gift instantly.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-md outline-none text-sm focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-emerald-600 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-emerald-700 transition-colors"
                >
                    Claim Now
                </button>
            </form>
        </div>
    `,
}


export const form4 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-white border-2 border-gray-900 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-gray-900 mb-1.5">Get Your Bonus</div>
                <div class="bg-gray-50 border border-gray-200 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-gray-900 text-white rounded-md p-1.5 text-[11px] font-medium">Get Bonus</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 4</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-white border-2 border-gray-900 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">Get Your Exclusive Bonus</h2>
            <p class="text-sm text-gray-500 mb-6">Join our community and unlock special rewards available only to members.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-md outline-none text-sm focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-gray-900 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-gray-800 transition-colors"
                >
                    Get My Bonus
                </button>
            </form>
        </div>
    `,
}


export const form5 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-gray-50 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-gray-900 mb-1.5">Reserve Your Place</div>
                <div class="flex gap-1">
                    <div class="flex-1 bg-white border border-gray-200 rounded-md p-1.5 text-[10px] text-gray-400">Email</div>
                    <div class="bg-purple-600 text-white rounded-md px-2.5 py-1.5 text-[11px] font-medium">Reserve</div>
                </div>
            </div>
            <div class="text-[10px] text-gray-500">Form 5</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-2xl mx-auto p-4 sm:p-8 bg-gray-50 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">Reserve Your Place</h2>
            <p class="text-sm text-gray-500 mb-6">Limited spots available. Join the waitlist to secure your access.</p>
            <form class="flex flex-col sm:flex-row gap-3">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="flex-1 px-3 py-3 bg-white border border-gray-200 rounded-md outline-none text-sm focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="bg-purple-600 text-white font-medium px-6 py-3 rounded-md border-none cursor-pointer text-sm whitespace-nowrap hover:bg-purple-700 transition-colors"
                >
                    Reserve Now
                </button>
            </form>
        </div>
    `,
}



export const form6 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-white border border-gray-200 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-gray-900 mb-1.5">Join Waiting List</div>
                <div class="bg-gray-50 border border-gray-200 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Your email</div>
                <div class="bg-emerald-500 text-white rounded-md p-1.5 text-[11px] font-medium">Join Waitlist</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 6</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-white border border-gray-200 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 text-center">Join the Waiting List</h2>
            <p class="text-sm text-gray-500 mb-6 text-center">Sign up now and be among the first to get access.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Your email address" 
                    required
                    class="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-md outline-none text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-emerald-500 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-emerald-600 transition-colors"
                >
                    Join Waitlist
                </button>
            </form>
        </div>
    `,
}


export const form7 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-white mb-1.5">Get Notified</div>
                <div class="bg-white/90 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-white text-indigo-500 rounded-md p-1.5 text-[11px] font-medium">Notify Me</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 7</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg text-white">
            <h2 class="text-xl sm:text-2xl font-semibold mb-2 text-center">Get Notified</h2>
            <p class="text-sm opacity-90 mb-6 text-center">Enter your email to receive updates when we launch.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="w-full px-3 py-3 bg-white/90 border-none rounded-md outline-none text-sm text-gray-900 focus:ring-2 focus:ring-white"
                />
                <button 
                    type="submit" 
                    class="w-full bg-white text-indigo-500 font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-gray-50 transition-colors"
                >
                    Notify Me
                </button>
            </form>
        </div>
    `,
}


export const form8 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-amber-50 border border-amber-400 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-amber-900 mb-1.5">Coming Soon</div>
                <div class="bg-white border border-amber-400 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-amber-400 text-amber-900 rounded-md p-1.5 text-[11px] font-medium">Get Updates</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 8</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-amber-50 border border-amber-400 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-amber-900 mb-2 text-center">Coming Soon</h2>
            <p class="text-sm text-amber-800 mb-6 text-center">We're launching soon! Join our waitlist to get early access.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="w-full px-3 py-3 bg-white border border-amber-400 rounded-md outline-none text-sm focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-amber-400 text-amber-900 font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-amber-500 transition-colors"
                >
                    Get Updates
                </button>
            </form>
        </div>
    `,
}


export const form9 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-gray-800 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-white mb-1.5">Stay Updated</div>
                <div class="flex gap-1">
                    <div class="flex-1 bg-gray-700 rounded-md p-1.5 text-[10px] text-gray-400">Email</div>
                    <div class="bg-blue-500 text-white rounded-md px-2.5 py-1.5 text-[11px] font-medium">Subscribe</div>
                </div>
            </div>
            <div class="text-[10px] text-gray-500">Form 9</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-2xl mx-auto p-4 sm:p-8 bg-gray-800 rounded-lg text-white">
            <h2 class="text-xl sm:text-2xl font-semibold mb-2">Stay Updated</h2>
            <p class="text-sm text-gray-400 mb-6">Subscribe to our waitlist and get notified when we launch.</p>
            <form class="flex flex-col sm:flex-row gap-3">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="flex-1 min-w-0 px-3 py-3 bg-gray-700 border-none rounded-md outline-none text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
                />
                <button 
                    type="submit" 
                    class="bg-blue-500 text-white font-medium px-6 py-3 rounded-md border-none cursor-pointer text-sm whitespace-nowrap hover:bg-blue-600 transition-colors"
                >
                    Subscribe
                </button>
            </form>
        </div>
    `,
}


export const form10 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-white border-2 border-gray-900 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-gray-900 mb-1.5">Join Us</div>
                <div class="bg-gray-50 border border-gray-900 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-gray-900 text-white rounded-md p-1.5 text-[11px] font-medium">Sign Up</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 10</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-white border-2 border-gray-900 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 text-center">Join Us</h2>
            <p class="text-sm text-gray-500 mb-6 text-center">Be part of something special. Join our exclusive waitlist today.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Your email address" 
                    required
                    class="w-full px-3 py-3 bg-gray-50 border border-gray-900 rounded-md outline-none text-sm focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-gray-900 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-gray-800 transition-colors"
                >
                    Sign Up Now
                </button>
            </form>
        </div>
    `,
}


export const form11 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-white mb-1.5">Stay Updated</div>
                <div class="bg-white/90 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-white text-pink-500 rounded-md p-1.5 text-[11px] font-medium">Subscribe</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 11</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg text-white">
            <h2 class="text-xl sm:text-2xl font-semibold mb-2 text-center">Stay Updated</h2>
            <p class="text-sm text-white/90 mb-6 text-center">Get the latest news and updates delivered to your inbox.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="w-full px-3 py-3 bg-white/90 border-none rounded-md outline-none text-sm text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white"
                />
                <button 
                    type="submit" 
                    class="w-full bg-white text-pink-500 font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-gray-50 transition-colors"
                >
                    Subscribe Now
                </button>
            </form>
        </div>
    `,
}


export const form12 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-amber-900 mb-1.5">Early Bird</div>
                <div class="bg-white border border-amber-200 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-amber-500 text-white rounded-md p-1.5 text-[11px] font-medium">Get Access</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 12</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-amber-50 border border-amber-200 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-amber-900 mb-2 text-center">Early Bird Access</h2>
            <p class="text-sm text-amber-700 mb-6 text-center">Join now and get exclusive early bird benefits and discounts.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Your email address" 
                    required
                    class="w-full px-3 py-3 bg-white border border-amber-200 rounded-md outline-none text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-amber-500 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-amber-600 transition-colors"
                >
                    Get Early Access
                </button>
            </form>
        </div>
    `,
}


export const form13 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-cyan-500 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-white mb-1.5">Newsletter</div>
                <div class="flex gap-1">
                    <div class="flex-1 bg-white/90 rounded-md p-1.5 text-[10px] text-gray-400">Email</div>
                    <div class="bg-white text-cyan-500 rounded-md px-2.5 py-1.5 text-[11px] font-medium">Join</div>
                </div>
            </div>
            <div class="text-[10px] text-gray-500">Form 13</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-2xl mx-auto p-4 sm:p-8 bg-cyan-500 rounded-lg text-white">
            <h2 class="text-xl sm:text-2xl font-semibold mb-2">Subscribe to Our Newsletter</h2>
            <p class="text-sm text-white/90 mb-6">Weekly insights, tips, and exclusive content delivered to your inbox.</p>
            <form class="flex flex-col sm:flex-row gap-3">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="flex-1 px-3 py-3 bg-white/90 border-none rounded-md outline-none text-sm text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white"
                />
                <button 
                    type="submit" 
                    class="bg-white text-cyan-500 font-medium px-6 py-3 rounded-md border-none cursor-pointer text-sm whitespace-nowrap hover:bg-gray-50 transition-colors"
                >
                    Join Newsletter
                </button>
            </form>
        </div>
    `,
}


export const form14 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-white shadow-lg rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-gray-900 mb-1.5">VIP Access</div>
                <div class="bg-gray-50 border border-gray-200 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-md p-1.5 text-[11px] font-medium">Join VIP</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 14</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-white shadow-lg rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 text-center">VIP Access</h2>
            <p class="text-sm text-gray-500 mb-6 text-center">Join our VIP list for exclusive perks and priority access.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-md outline-none text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                    Join VIP List
                </button>
            </form>
        </div>
    `,
}


export const form15 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-slate-800 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-white mb-1.5">Get Started</div>
                <div class="bg-slate-700 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-300">Email</div>
                <div class="bg-teal-500 text-white rounded-md p-1.5 text-[11px] font-medium">Start Now</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 15</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-slate-800 rounded-lg text-white">
            <h2 class="text-xl sm:text-2xl font-semibold mb-2 text-center">Get Started Today</h2>
            <p class="text-sm text-gray-300 mb-6 text-center">Start your journey with us. No credit card required.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Your email address" 
                    required
                    class="w-full px-3 py-3 bg-slate-700 border-none rounded-md outline-none text-sm text-white placeholder-gray-400 focus:ring-2 focus:ring-teal-500"
                />
                <button 
                    type="submit" 
                    class="w-full bg-teal-500 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-teal-600 transition-colors"
                >
                    Start Now
                </button>
            </form>
        </div>
    `,
}


export const form16 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-gradient-to-br from-orange-400 to-red-500 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-white mb-1.5">Limited Offer</div>
                <div class="bg-white/90 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-white text-orange-500 rounded-md p-1.5 text-[11px] font-medium">Claim Now</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 16</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg text-white">
            <h2 class="text-xl sm:text-2xl font-semibold mb-2 text-center">Limited Time Offer</h2>
            <p class="text-sm text-white/90 mb-6 text-center">Don't miss out! Claim your exclusive offer before it's gone.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="w-full px-3 py-3 bg-white/90 border-none rounded-md outline-none text-sm text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white"
                />
                <button 
                    type="submit" 
                    class="w-full bg-white text-orange-500 font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-gray-50 transition-colors"
                >
                    Claim Your Offer
                </button>
            </form>
        </div>
    `,
}


export const form17 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-green-50 border border-green-200 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-green-900 mb-1.5">Stay Connected</div>
                <div class="bg-white border border-green-200 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-green-600 text-white rounded-md p-1.5 text-[11px] font-medium">Connect</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 17</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-green-50 border border-green-200 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-green-900 mb-2 text-center">Stay Connected</h2>
            <p class="text-sm text-green-700 mb-6 text-center">Join our community and never miss an update.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Your email address" 
                    required
                    class="w-full px-3 py-3 bg-white border border-green-200 rounded-md outline-none text-sm focus:ring-2 focus:ring-green-600 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-green-600 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-green-700 transition-colors"
                >
                    Connect With Us
                </button>
            </form>
        </div>
    `,
}


export const form18 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-white border-l-4 border-blue-500 shadow-md rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-gray-900 mb-1.5">Sign Up Free</div>
                <div class="bg-gray-50 border border-gray-200 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-blue-500 text-white rounded-md p-1.5 text-[11px] font-medium">Sign Up</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 18</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-white border-l-4 border-blue-500 shadow-md rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 text-center">Sign Up Free</h2>
            <p class="text-sm text-gray-500 mb-6 text-center">Create your free account and start exploring today.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="w-full px-3 py-3 bg-gray-50 border border-gray-200 rounded-md outline-none text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-blue-500 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-blue-600 transition-colors"
                >
                    Sign Up Now
                </button>
            </form>
        </div>
    `,
}


export const form19 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-white mb-1.5">Be First</div>
                <div class="flex gap-1">
                    <div class="flex-1 bg-white/90 rounded-md p-1.5 text-[10px] text-gray-400">Email</div>
                    <div class="bg-white text-violet-500 rounded-md px-2.5 py-1.5 text-[11px] font-medium">Join</div>
                </div>
            </div>
            <div class="text-[10px] text-gray-500">Form 19</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-2xl mx-auto p-4 sm:p-8 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-lg text-white">
            <h2 class="text-xl sm:text-2xl font-semibold mb-2">Be the First to Know</h2>
            <p class="text-sm text-white/90 mb-6">Get instant notifications about our latest features and updates.</p>
            <form class="flex flex-col sm:flex-row gap-3">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="flex-1 px-3 py-3 bg-white/90 border-none rounded-md outline-none text-sm text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white"
                />
                <button 
                    type="submit" 
                    class="bg-white text-violet-500 font-medium px-6 py-3 rounded-md border-none cursor-pointer text-sm whitespace-nowrap hover:bg-gray-50 transition-colors"
                >
                    Join Now
                </button>
            </form>
        </div>
    `,
}


export const form20 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-rose-50 border-2 border-rose-300 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-rose-900 mb-1.5">Exclusive Access</div>
                <div class="bg-white border border-rose-300 rounded-md p-1.5 mb-1.5 text-[10px] text-gray-400">Email</div>
                <div class="bg-rose-500 text-white rounded-md p-1.5 text-[11px] font-medium">Get Access</div>
            </div>
            <div class="text-[10px] text-gray-500">Form 20</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-md mx-auto p-4 sm:p-8 bg-rose-50 border-2 border-rose-300 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-rose-900 mb-2 text-center">Exclusive Access</h2>
            <p class="text-sm text-rose-700 mb-6 text-center">Join our exclusive community and unlock premium features.</p>
            <form class="flex flex-col gap-4">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Your email address" 
                    required
                    class="w-full px-3 py-3 bg-white border border-rose-300 rounded-md outline-none text-sm focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="w-full bg-rose-500 text-white font-medium px-3 py-3 rounded-md border-none cursor-pointer text-sm hover:bg-rose-600 transition-colors"
                >
                    Get Exclusive Access
                </button>
            </form>
        </div>
    `,
}


export const form21 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-blue-50 border-2 border-blue-300 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-blue-900 mb-1.5">Newsletter</div>
                <div class="flex gap-1 mb-1.5">
                    <div class="flex-1 bg-white border border-blue-300 rounded-md p-1 text-[9px] text-gray-400">Email</div>
                    <div class="bg-blue-500 text-white rounded-md px-2 py-1 text-[9px] font-medium">Subscribe</div>
                </div>
            </div>
            <div class="text-[10px] text-gray-500">Form 21</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-4xl mx-auto p-4 sm:p-8 bg-blue-50 border-2 border-blue-300 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-blue-900 mb-2 text-center">Stay Updated</h2>
            <p class="text-sm text-blue-700 mb-6 text-center">Subscribe to our newsletter for the latest updates.</p>
            <form class="flex flex-col sm:flex-row gap-3">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="flex-1 px-4 py-3 bg-white border border-blue-300 rounded-md outline-none text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="bg-blue-500 text-white font-medium px-6 py-3 rounded-md border-none cursor-pointer text-sm whitespace-nowrap hover:bg-blue-600 transition-colors"
                >
                    Subscribe
                </button>
            </form>
        </div>
    `,
}


export const form22 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-emerald-50 border-2 border-emerald-300 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-emerald-900 mb-1.5">Quick Search</div>
                <div class="flex gap-1 mb-1.5">
                    <div class="flex-1 bg-white border border-emerald-300 rounded-md p-1 text-[9px] text-gray-400">Search</div>
                    <div class="bg-emerald-500 text-white rounded-md px-2 py-1 text-[9px] font-medium">Go</div>
                </div>
            </div>
            <div class="text-[10px] text-gray-500">Form 22</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-3xl mx-auto p-4 sm:p-8 bg-emerald-50 border-2 border-emerald-300 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-emerald-900 mb-2 text-center">Quick Search</h2>
            <p class="text-sm text-emerald-700 mb-6 text-center">Find what you're looking for instantly.</p>
            <form class="flex flex-col sm:flex-row gap-3">
                <input 
                    type="text" 
                    name="search" 
                    placeholder="Type your search query..." 
                    required
                    class="flex-1 px-4 py-3 bg-white border border-emerald-300 rounded-md outline-none text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="bg-emerald-500 text-white font-medium px-6 py-3 rounded-md border-none cursor-pointer text-sm whitespace-nowrap hover:bg-emerald-600 transition-colors"
                >
                    Search
                </button>
            </form>
        </div>
    `,
}


export const form23 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-amber-50 border-2 border-amber-300 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-amber-900 mb-1.5">Get Started</div>
                <div class="flex gap-1 mb-1.5">
                    <div class="flex-1 bg-white border border-amber-300 rounded-md p-1 text-[9px] text-gray-400">Email</div>
                    <div class="bg-amber-500 text-white rounded-md px-2 py-1 text-[9px] font-medium">Start</div>
                </div>
            </div>
            <div class="text-[10px] text-gray-500">Form 23</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-2xl mx-auto p-4 sm:p-8 bg-amber-50 border-2 border-amber-300 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-amber-900 mb-2 text-center">Get Started Today</h2>
            <p class="text-sm text-amber-700 mb-6 text-center">Enter your email to begin your journey.</p>
            <form class="flex flex-col sm:flex-row gap-3">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Your email address" 
                    required
                    class="flex-1 px-4 py-3 bg-white border border-amber-300 rounded-md outline-none text-sm focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="bg-amber-500 text-white font-medium px-6 py-3 rounded-md border-none cursor-pointer text-sm whitespace-nowrap hover:bg-amber-600 transition-colors"
                >
                    Get Started
                </button>
            </form>
        </div>
    `,
}


export const form24 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-purple-50 border-2 border-purple-300 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-purple-900 mb-1.5">Join Waitlist</div>
                <div class="flex gap-1 mb-1.5">
                    <div class="flex-1 bg-white border border-purple-300 rounded-md p-1 text-[9px] text-gray-400">Email</div>
                    <div class="bg-purple-500 text-white rounded-md px-2 py-1 text-[9px] font-medium">Join</div>
                </div>
            </div>
            <div class="text-[10px] text-gray-500">Form 24</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-3xl mx-auto p-4 sm:p-8 bg-purple-50 border-2 border-purple-300 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-purple-900 mb-2 text-center">Join the Waitlist</h2>
            <p class="text-sm text-purple-700 mb-6 text-center">Be the first to know when we launch.</p>
            <form class="flex flex-col sm:flex-row gap-3">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Enter your email" 
                    required
                    class="flex-1 px-4 py-3 bg-white border border-purple-300 rounded-md outline-none text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="bg-purple-500 text-white font-medium px-6 py-3 rounded-md border-none cursor-pointer text-sm whitespace-nowrap hover:bg-purple-600 transition-colors"
                >
                    Join Waitlist
                </button>
            </form>
        </div>
    `,
}


export const form25 = {
    label: `
        <div class="text-center p-2">
            <div class="bg-teal-50 border-2 border-teal-300 rounded-lg p-3 mb-2">
                <div class="font-semibold text-[13px] text-teal-900 mb-1.5">Contact Us</div>
                <div class="flex gap-1 mb-1.5">
                    <div class="flex-1 bg-white border border-teal-300 rounded-md p-1 text-[9px] text-gray-400">Email</div>
                    <div class="bg-teal-500 text-white rounded-md px-2 py-1 text-[9px] font-medium">Send</div>
                </div>
            </div>
            <div class="text-[10px] text-gray-500">Form 25</div>
        </div>
    `,
    category: 'Forms',
    type: 'full-row',
    order: 1,
    content: `
        <div class="max-w-4xl mx-auto p-4 sm:p-8 bg-teal-50 border-2 border-teal-300 rounded-lg">
            <h2 class="text-xl sm:text-2xl font-semibold text-teal-900 mb-2 text-center">Contact Us</h2>
            <p class="text-sm text-teal-700 mb-6 text-center">We'd love to hear from you. Drop us a message!</p>
            <form class="flex flex-col sm:flex-row gap-3">
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Your email address" 
                    required
                    class="flex-1 px-4 py-3 bg-white border border-teal-300 rounded-md outline-none text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
                <button 
                    type="submit" 
                    class="bg-teal-500 text-white font-medium px-6 py-3 rounded-md border-none cursor-pointer text-sm whitespace-nowrap hover:bg-teal-600 transition-colors"
                >
                    Send Message
                </button>
            </form>
        </div>
    `,
}
