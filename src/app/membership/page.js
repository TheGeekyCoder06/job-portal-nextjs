
export default function MembershipPage() {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center bg-gray-100">    
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h1 className="text-2xl font-bold mb-6 text-center">Upgrade to Premium Membership</h1>
                <p className="mb-4 text-center">Unlock exclusive features and benefits by upgrading to our Premium Membership plan.</p>
                
                <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-2">Premium Membership Benefits:</h2>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Access to premium job listings</li>
                        <li>Priority application reviews</li>
                        <li>Exclusive networking events</li>
                        <li>Advanced profile visibility</li>
                    </ul>
                </div>

                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition duration-300">
                    Upgrade Now
                </button>
            </div>
        </section>
    );
}