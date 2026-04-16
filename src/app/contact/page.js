"use client";

//export const metadata = {
//   title: "Contact",
//}

export default function Contact() {

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)

        const data = Object.fromEntries(formData)

        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        })

        alert("Message Sent!")
    }

    return (
        <main className="min-h-screen bg-gray-100 py-20">

            <section className="text-center py-24 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
                <h1 className="text-5xl font-bold">
                    Contact Us
                </h1>

                <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
                    Get in touch with our logistics team today!
                </p>
          
            </section>

            <div className="max-w-5xl mx-auto px-6">

                <div className="grid md:grid-cols-2 gap-12 mt-12">

                    {/* Contact Info */}
                    <div className="bg-white p-8 rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold text-blue-600">
                            Contact Information
                        </h2>

                        <div className="mt-6 space-y-4 text-gray-600">
                            <p>📞 Phone: (555) 123-4567</p>
                            <p>📧 Email: info@titanlogistics.com</p>
                            <p>📍 Location: United States</p>
                            <p>🕒 Hours: 24/7 Dispatch Available</p>
                        </div>

                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-lg shadow-md">

                        <h2 className="text-2xl font-semibold text-blue-600">
                            Send Message
                        </h2>

                        <form onSubmit={handleSubmit} className="mt-6 space-y-4">

                            <input
                                name="name"
                                type="text"
                                placeholder="Your Name"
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

                            <textarea
                                name="message"
                                placeholder="Your Message"
                                className="w-full p-3 border rounded-lg h-32 placeholder:text-gray-500 text-gray-800"
                            />

                            <button
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                            >
                                Send Message
                            </button>

                        </form>

                    </div>

                </div>

            </div>
            
        </main>
    )
}