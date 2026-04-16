import siteConfig from "@/config/site"

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-10 mt-20">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

                <div>
                    <h3 className="text-xl font-bold mb-3">
                        {siteConfig.companyName}
                    </h3>
                    <p className="text-gray-400">
                        Reliable trucking and freight transporatation services across the country.
                    </p>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-3">
                        Contact
                    </h3>
                    <p className="text-gray-400">Phone: {siteConfig.phone}</p>
                    <p className="text-gray-400">Email: {siteConfig.email}</p>
                    <p className="text-gray-400">Location: {siteConfig.location}</p>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-3">
                        Services
                    </h3>
                    {siteConfig.services.map((service, index) => (
                        <p key={index} className="texdt-gray-400">
                            {service}
                        </p>
                    ))}
                </div>

            </div>

            <div className="text-center text-gray-500 mt-8">
                © {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
            </div>

        </footer>
    )
}