export const metadata = {
    title: "Services",
}

export default function Services() {
    return(
        <main className="min-h-screen bg-gray-100 py-20">

            <section className="text-center py-24 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
                <h1 className="text-5xl font-bold">
                    Our Services
                </h1>

                <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
                    Professional freight and logistics solutions tailored
                    to your business needs.
                </p>
          
            </section>

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid md:grid-cols-3 gap-8 mt-12">

                    <div className="bg-white p-8 rounded-lg shadow-md">
                        <h3 className="text-2xl font-semibold text-blue-600">
                            Dry Van
                        </h3>

                        <p className="mt-4 text-gray-600">
                            Reliable transporation for general freight and packaged goods.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-lg shadow-md">
                        <h3 className="text-2xl font-semibold text-blue-600">
                            Refrigerated
                        </h3>

                        <p className="mt-4 text-gray-600">
                            Temperature-controlled shipping for sensitive cargo.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-lg shadow-md">
                        <h3 className="text-2xl font-semibold text-blue-600">
                            Flatbed
                        </h3>

                        <p className="mt-4 text-gray-600">
                            Transport oversized and heavy freight safely.
                        </p>
                    </div>

                </div>

            </div>
            
        </main>
    )
}