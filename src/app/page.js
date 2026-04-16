import siteConfig from "@/config/site"
import Navbar from "../components/Navbar"
import Link from "next/link"

export const metadata = {
  title: "Home",
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-100">

        <section className="text-center py-24 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
          <h1 className="text-5xl font-bold">
            {siteConfig.tagline}
          </h1>

          <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
            {siteConfig.description}
          </p>

          <div className="mt-8 space-x-4">
            <Link href="/quote" className="px-6 py-3 bg-white text-blue-700 rounded-lg font-semibold hover:bg-gray-200">
              Request a Quote
            </Link>

            <Link 
            href="/services"
            className="px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-blue-700"
            >
              Our Services
            </Link>
          </div>
          
        </section>

        <section className="py-20 bg-gray-100">

          <div className="max-w-7xl mx-auto px-6 text-center">

            <h2 className="text-4xl font-bold text-gray-800">
              Our Services
            </h2>

            <p className="mt-4 text-gray-600">
              Professional freight solutions tailored to your business needs
            </p>

            <div className="mt-12 grid md:grid-cols-3 gap-8">

              {/* Service 1 */}
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <h3 className="text-2xl font-semibold text-blue-600">
                  Dry Van
                </h3>

                <p className="mt-4 text-gray-600">
                  Safe, clean, and reliable dry van transportation for general freight.
                </p>
              </div>

              {/* Service 2 */}
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <h3 className="text-2xl font-semibold text-blue-600">
                  Refrigerated
                </h3>

                <p className="mt-4 text-gray-600">
                  Temperature-controlled shipping for sensitive cargo.
                </p>
              </div>

              {/* Service 3 */}
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
                <h3 className="text-2xl font-semibold text-blue-600">
                  Flatbed
                </h3>

                <p className="mt-4 text-gray-600">
                  Transport oversized and heavy freight safely and efficiently.
                </p>
              </div>

            </div>

          </div>

        </section>

        <section className="py-20 bg-white">

          <div className="max-w-7xl mx-auto px-6 text-center">

            <h2 className="text-4xl font-bold text-gray-800">
              Why Choose Us
            </h2>

            <p className="mt-4 text-gray-600">
              We deliver reliable logistics solutions backed by experience and professionalism.
            </p>

            <div className="mt-12 grid md:grid-cols-4 gap-8">

              {/* Feature 1 */}
              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  10+
                </h3>
                <p className="mt-2 text-gray-600">
                  Years Eperience
                </p>
              </div>

              {/* Feature 2 */}
              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  24/7
                </h3>
                <p className="mt-2 text-gray-600">
                  Customer Support
                </p>
              </div>

              {/* Feature 3 */}
              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  Nationwide
                </h3>
                <p className="mt-2 text-gray-600">
                  Coverage
                </p>
              </div>

              {/* Feature 4 */}
              <div>
                <h3 className="text-3xl font-bold text-blue-600">
                  100%
                </h3>
                <p className="mt-2 text-gray-600">
                  Reliable Service
                </p>
              </div>

            </div>

          </div>

        </section>

        <section className="py-20 bg-blue-700 text-white">

          <div className="max-w-4xl mx-auto text-center px-6">
            
            <h2 className="text-4xl font-bold">
              Ready to Move Your Freight?
            </h2>

            <p className="mt-4 text-blue-100">
              Contact us today for reliable, fast, and professional transportation services.
            </p>

            <div className="mt-8">
              <Link href="/quote" className="px-8 py-4 bg-white text-blue-700 rounded-lg font-semibold hover:bg-gray-200">
                Request a Free Quote
              </Link>
            </div>

          </div>

        </section>

      </main>
    </>
  )
}