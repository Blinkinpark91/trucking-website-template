export default function About() {
    return (
        <main className="min-h-screen bg-gray-100 py-20">

            <section className="text-center py-24 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
                <h1 className="text-5xl font-bold">
                    About Titan Logistics
                </h1>

                <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
                    Titan Logistics is a professional trucking and freight transportation
                    company dedicated to delivering a reliable and efficient shipping 
                    solutions across the United States. We specialize in Dry Van, 
                    Refrigerated and Flatbed transportation.
                </p>

                <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
                    Our experienced drivers and modern fleet ensure that your cargo 
                    arrives safely and on time. We pride ourselves on professionalism, 
                    transparency, and customer satisfaction.
                </p>
          
            </section>

            <div className="max-w-5xl mx-auto px-6">

                <div className="grid md:grid-cols-3 gap-8 mt-16">

                    <div className="bg-white p-6 rounded-lg shadow-md text-center">
                        <h3 className="text-3xl font-bold text-blue-600">
                            10+
                        </h3>
                        <p className="mt-2 text-gray-600">
                            Years Experience
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md text-center">
                        <h3 className="text-3xl font-bold text-blue-600">
                            500+
                        </h3>
                        <p className="mt-2 text-gray-600">
                            Deliveries Monthly
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md text-center">
                        <h3 className="text-3xl font-bold text-blue-600">
                            24/7
                        </h3>
                        <p className="mt-2 text-gray-600">
                            Customer Support
                        </p>
                    </div>

                </div>

            </div>
            
        </main>
    )
}