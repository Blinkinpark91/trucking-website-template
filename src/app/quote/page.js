"use client"

//export const metadata = {
//    title: "Request Quote",
//}

export default function Quote() {
    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)
        const data = Object.fromEntries(formData)

        const response = await fetch("/api/quote", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        })

        const result = await response.json()

        alert("Quote Request Sent!")
    }

    return (
        <main className="min-h-screen bg-gray-100 py-20">

            <section className="text-center py-24 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
                <h1 className="text-5xl font-bold">
                    Request a Freight Quote
                </h1>

                <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
                    Please fill out the form and our team will contact you shortly.
                </p>
          
            </section>

            <div className="max-w-4xl mx-auto px-6">

                <div className="bg-white p-8 rounded-lg shadow-md mt-12">

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <input
                            name="company"
                            type="text"
                            placeholder="Company Name"
                            className="w-full p-3 border rounded-lg placeholder:text-gray-500 text-gray-800"
                        />

                        <input
                            name="contact"
                            type="text"
                            placeholder="Contact Name"
                            className="w-full p-3 border rounded-lg placeholder:text-gray-500 text-gray-800"
                        />

                        <input
                            name="email"
                            type="email"
                            placeholder="Email"
                            className="w-full p-3 border rounded-lg placeholder:text-gray-500 text-gray-800"
                        />

                        <input
                            name="phone"
                            type="text"
                            placeholder="Phone"
                            className="w-full p-3 border rounded-lg placeholder:text-gray-500 text-gray-800"
                        />

                        <div className="grid md:grid-cols-2 gap-4">
                            <input
                                name="pickup"
                                type="text"
                                placeholder="Pickup Location"
                                className="w-full p-3 border rounded-lg placeholder:text-gray-500 text-gray-800"
                            />

                            <input
                                name="delivery"
                                type="text"
                                placeholder="Delivery Location"
                                className="w-full p-3 border rounded-lg placeholder:text-gray-500 text-gray-800"
                            />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <input
                                name="freight"
                                type="text"
                                placeholder="Freight Type"
                                className="w-full p-3 border rounded-lg placeholder:text-gray-500 text-gray-800"
                            />

                            <input
                                name="weight"
                                type="text"
                                placeholder="Weight (optional)"
                                className="w-full p-3 border rounded-lg placeholder:text-gray-500 text-gray-800"
                            />
                        </div>

                        <textarea 
                            name="details"
                            placeholder="Additional Details"
                            className="w-full p-3 border rounded-lg h-32 placeholder:text-gray-500 text-gray-800"
                        />

                        <button
                            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 w-full"
                        >
                            Request Quote
                        </button>
                    </form>

                </div>

            </div>
            
        </main>
    )
}