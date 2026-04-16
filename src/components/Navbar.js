import siteConfig from "@/config/site"
import Link from "next/link"

export default function Navbar() {
    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7x1 mx-auto px-6 py-4 flex justify-between items-center">

                {/* Logo + Company Name */}
                <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-blue-600 rounded-md"></div>

                    <h1 className="text=2x1 font-bold text-gray-800">
                        {siteConfig.companyName}
                    </h1>
                </div>
                
                {/* Navigation Links */}
                <div className="hidden flex md:flex items-center gap-8 space-x-8">
                    <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">
                        Home
                    </a>

                    <Link href="/services" className="text-gray-700 hover:text-blue-600 font-medium">
                        Services
                    </Link>

                    <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium">
                        About
                    </Link>

                    <Link href="/fleet" className="text-gray-700 hover:text-blue-600 font-medium">
                        Fleet
                    </Link>

                    <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium">
                        Contact
                    </Link>

                    <Link href="/quote" className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                        Request a Quote
                    </Link>
                </div>

            </div>
        </nav>
    )
}