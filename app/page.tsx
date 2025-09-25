// app/page.tsx
"use client";

import Image from "next/image";
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function HomePage() {
  const heroBanner = useIntersectionObserver({ threshold: 0.3 });
  const featuredProduct = useIntersectionObserver({ threshold: 0.3 });
  const productSpecs = useIntersectionObserver({ threshold: 0.3 });
  const sizeChart = useIntersectionObserver({ threshold: 0.3 });

  return (
    <div className="min-h-screen bg-white font-mono">
      <header className="bg-white">
        <div className="px-4 sm:px-8 py-3">
          <nav className="flex flex-col items-center gap-4 md:flex-row md:justify-between md:items-center">
            {/* Logo */}
            <div className="flex justify-center">
              <Image
                src="logosbs.png"
                alt="SBS Logo"
                width={150}
                height={150}
                className="w-14 h-14 object-contain sm:w-20 sm:h-20"
              />
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-2 text-xs justify-center text-center">
              <a href="#" className="bg-white px-2 py-1 hover:bg-black hover:text-white">
                HOME
              </a>
              <a href="#" className="bg-white px-2 py-1 hover:bg-black hover:text-white">
                ARCHIVE
              </a>
              <a href="#" className="bg-white px-2 py-1 hover:bg-black hover:text-white">
                CONTACT
              </a>
            </div>

            {/* Cart */}
            <div className="flex justify-center">
              <button className="bg-white text-black px-2 py-1 text-xs hover:bg-black hover:text-white">
                CART (0)
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div className="px-2 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-4">
          <main className="lg:col-span-3 space-y-4">
            <div
              ref={heroBanner.ref}
              className={`max-w-6xl mx-auto mb-6 h-[400px] flex items-center justify-center transition-all duration-1000 ease-out ${
                heroBanner.isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
            >
              <Image
                src="/sbs.png"
                alt="Banner de ropa"
                width={250}
                height={250}
                className="object-contain w-[90%] h-[90%] sm:w-full sm:h-full scale-[1.05] sm:scale-[1.2]"
              />
            </div>

            <div 
              ref={featuredProduct.ref}
              className={`bg-white transition-all duration-700 ease-out ${
                featuredProduct.isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px" }}
            >
              <div className="bg-white text-black px-2 py-1 text-xs font-bold">■ FEATURED PRODUCT</div>
              <div className="p-4">
                <div className="h-[500px] mb-4 flex items-center justify-center">
                  <Image
                    src="/shirt-removebg-preview.png"
                    alt="SBS Signature T-Shirt"
                    width={250}
                    height={150}
                    className="object-contain h-full w-full"
                  />
                </div>
                <h1 className="text-lg font-bold mb-2">SBS SIGNATURE MESH TEE</h1>
                <p className="text-sm mb-3">
                  Premium black mesh t-shirt featuring iconic SBS logo and exclusive graphic print. Oversized fit with
                  perforated design for ultimate street style and comfort.
                </p>

                <div className="space-y-2 mb-4">
                  <div className="text-xs">
                    <span className="text-gray-400">PRICE:</span> <span className="font-bold">$65.99</span>
                  </div>
                  <div className="text-xs">
                    <span className="text-gray-400">SIZES:</span> S, M, L, XL, XXL
                  </div>
                  <div className="text-xs">
                    <span className="text-gray-400">COLORS:</span> Black
                  </div>
                  <div className="text-xs">
                    <span className="text-gray-400">MATERIAL:</span> 100% Polyester Mesh
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="bg-white text-black px-4 py-2 text-xs font-bold hover:bg-gra-800">
                    ADD TO CART
                  </button>
                  <button className="bg-white-800 px-4 py-2 text-xs hover:bg-white hover:text-black">
                    VIEW DETAILS
                  </button>
                </div>
              </div>
            </div>

            <div
              ref={productSpecs.ref}
              className={`bg-white transition-all duration-700 ease-out ${
                productSpecs.isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px" }}
            >
              <div className="bg-white text-black px-2 py-1 text-xs font-bold">■ PRODUCT SPECS</div>
              <div className="p-4 space-y-2 text-xs">
                <div className="flex justify-between pb-1">
                  <span>BRAND:</span>
                  <span>SBS CLOTHING</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span>CATEGORY:</span>
                  <span>T-SHIRTS</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span>FIT:</span>
                  <span>OVERSIZED</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span>CARE:</span>
                  <span>MACHINE WASH COLD</span>
                </div>
                <div className="flex justify-between pb-1">
                  <span>STYLE:</span>
                  <span>MESH/PERFORATED</span>
                </div>
                <div className="flex justify-between">
                  <span>STOCK:</span>
                  <span>IN STOCK</span>
                </div>
              </div>
            </div>

            <div
              ref={sizeChart.ref}
              className={`bg-white transition-all duration-700 ease-out ${
                sizeChart.isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px" }}
            >
              <div className="bg-white text-black px-2 py-1 text-xs font-bold">■ SIZE CHART</div>
              <div className="p-2">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr>
                        <th className="text-left p-1">SIZE</th>
                        <th className="text-left p-1">CHEST</th>
                        <th className="text-left p-1">LENGTH</th>
                        <th className="text-left p-1">SLEEVE</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-1">S</td>
                        <td className="p-1">20"</td>
                        <td className="p-1">26"</td>
                        <td className="p-1">24"</td>
                      </tr>
                      <tr>
                        <td className="p-1">M</td>
                        <td className="p-1">22"</td>
                        <td className="p-1">27"</td>
                        <td className="p-1">25"</td>
                      </tr>
                      <tr>
                        <td className="p-1">L</td>
                        <td className="p-1">24"</td>
                        <td className="p-1">28"</td>
                        <td className="p-1">26"</td>
                      </tr>
                      <tr>
                        <td className="p-1">XL</td>
                        <td className="p-1">26"</td>
                        <td className="p-1">29"</td>
                        <td className="p-1">27"</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      <footer className="bg-white-900 mt-8">
        <div className="px-2 py-4">
          <div className="flex flex-wrap justify-center gap-1 text-xs mb-2">
            <a href="#" className="bg-white-800 px-2 py-1 hover:bg-white hover:text-black">
              SHIPPING
            </a>
            <a href="#" className="bg-white-800 px-2 py-1 hover:bg-white hover:text-black">
              CONTACT
            </a>
            <a href="#" className="bg-white-800 px-2 py-1 hover:bg-white hover:text-black">
              HELP
            </a>
          </div>
          <div className="text-center text-xs text-gray-400">© 2024 SBS Clothing. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
