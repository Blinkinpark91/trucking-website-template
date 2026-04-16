import siteConfig from "@/config/site";

export const metadata = {
    title: "Fleet",
}

export default function Fleet() {
    return(
        
        <main className="min-h-screen bg-gray-100 py-20">

            <section className="text-center py-24 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
                <h1 className="text-5xl font-bold">
                    Our Fleet
                </h1>

                <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
                    Modern trucks and trailers ready to handle your freight safely.
                </p>
          
            </section>

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid md:grid-cols-3 gap-8 mt-12">
                    {siteConfig.fleet.map((truck, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-lg shadow-md"
                        >
                            <h3 className="text-2xl font-semibold text-blue-600">
                                {truck.title}
                            </h3>

                            <p className="mt-4 text-gray-600">
                                {truck.description}
                            </p>

                            <ul className="mt-4 text-gray-600 space-y-1">
                                {truck.features.map((feature, i) => (
                                    <li key={i}>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            
                        </div>
                    ))}
                </div>

            </div>
            
        </main>
    )
}