import { Link } from "react-router-dom";
import { Store, TrendingUp, Gift, HelpCircle } from "lucide-react";
import { FaFacebook, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="hidden md:block bg-[#172337] w-full text-white pt-10 pb-6 font-sans">
      <div className="max-w-[1280px] mx-auto px-4 xl:px-0">
        <div className="grid grid-cols-12 gap-4 pb-10 border-b border-gray-600">
          
          {/* ABOUT */}
          <div className="col-span-2">
            <h6 className="text-[#878787] mb-3 text-[12px]">ABOUT</h6>
            <ul className="space-y-1.5 text-[12px] font-medium">
              <li><Link to="#" className="hover:underline">Contact Us</Link></li>
              <li><Link to="#" className="hover:underline">About Us</Link></li>
              <li><Link to="#" className="hover:underline">Careers</Link></li>
              <li><Link to="#" className="hover:underline">Shopynker Stories</Link></li>
              <li><Link to="#" className="hover:underline">Press</Link></li>
              <li><Link to="#" className="hover:underline">Corporate Information</Link></li>
            </ul>
          </div>
          
          {/* GROUP COMPANIES */}
          <div className="col-span-2">
            <h6 className="text-[#878787] mb-3 text-[12px]">GROUP COMPANIES</h6>
            <ul className="space-y-1.5 text-[12px] font-medium">
              <li><Link to="#" className="hover:underline">Myntra</Link></li>
              <li><Link to="#" className="hover:underline">Cleartrip</Link></li>
              <li><Link to="#" className="hover:underline">Shopsy</Link></li>
            </ul>
          </div>

          {/* HELP */}
          <div className="col-span-2">
            <h6 className="text-[#878787] mb-3 text-[12px]">HELP</h6>
            <ul className="space-y-1.5 text-[12px] font-medium">
              <li><Link to="#" className="hover:underline">Payments</Link></li>
              <li><Link to="#" className="hover:underline">Shipping</Link></li>
              <li><Link to="#" className="hover:underline">Cancellation & Returns</Link></li>
              <li><Link to="#" className="hover:underline">FAQ</Link></li>
            </ul>
          </div>

          {/* CONSUMER POLICY */}
          <div className="col-span-2 border-r border-gray-600 pr-4">
            <h6 className="text-[#878787] mb-3 text-[12px]">CONSUMER POLICY</h6>
            <ul className="space-y-1.5 text-[12px] font-medium">
              <li><Link to="#" className="hover:underline">Cancellation & Returns</Link></li>
              <li><Link to="#" className="hover:underline">Terms Of Use</Link></li>
              <li><Link to="#" className="hover:underline">Security</Link></li>
              <li><Link to="#" className="hover:underline">Privacy</Link></li>
              <li><Link to="#" className="hover:underline">Sitemap</Link></li>
              <li><Link to="#" className="hover:underline">Grievance Redressal</Link></li>
              <li><Link to="#" className="hover:underline">EPR Compliance</Link></li>
              <li><Link to="#" className="hover:underline">FSSAI Food Safety Connect App</Link></li>
            </ul>
          </div>

          {/* Mail Us */}
          <div className="col-span-2 pl-4">
            <h6 className="text-[#878787] mb-3 text-[12px]">Mail Us:</h6>
            <div className="space-y-1 text-[12px] text-white font-medium">
              <p>Shopynker Internet Private Limited,</p>
              <p>Buildings Alyssa, Begonia &</p>
              <p>Clove Embassy Tech Village,</p>
              <p>Outer Ring Road, Devarabeesanahalli Village,</p>
              <p>kannur, 670331,</p>
              <p>Kerala, India</p>
            </div>
            
            <h6 className="text-[#878787] mt-6 mb-3 text-[12px]">Social:</h6>
            <div className="flex space-x-3">
               <a href="#" className="text-white hover:text-gray-300"><FaFacebook size={18} /></a>
               <a href="#" className="text-white hover:text-gray-300"><FaTwitter size={18} /></a>
               <a href="#" className="text-white hover:text-gray-300"><FaYoutube size={18} /></a>
               <a href="#" className="text-white hover:text-gray-300"><FaInstagram size={18} /></a>
            </div>
          </div>

          {/* Registered Office Address */}
          <div className="col-span-2">
             <h6 className="text-[#878787] mb-3 text-[12px]">Registered Office Address:</h6>
             <div className="space-y-1 text-[12px] text-white font-medium">
              <p>Shopynker Internet Private Limited,</p>
              <p>Buildings kannur university, Mangattuparamba, </p>
              <p>kannur, 670331,</p>
              <p>Kerala, India</p>
              <p>CIN : U51109KA2012PTC066107</p>
              <p>Telephone: <a href="tel:044-45614700" className="text-blue-500 hover:underline">044-45614700</a> / <a href="tel:044-67415800" className="text-blue-500 hover:underline">044-67415800</a></p>
             </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex items-center justify-between pt-6 text-[13px]">
          <div className="flex items-center space-x-8">
            <Link to="#" className="flex items-center hover:underline">
              <Store size={16} className="text-[#e2a829] mr-2" /> Become a Seller
            </Link>
            <Link to="#" className="flex items-center hover:underline">
              <TrendingUp size={16} className="text-[#e2a829] mr-2" /> Advertise
            </Link>
            <Link to="#" className="flex items-center hover:underline">
              <Gift size={16} className="text-[#e2a829] mr-2" /> Gift Cards
            </Link>
            <Link to="#" className="flex items-center hover:underline">
              <HelpCircle size={16} className="text-[#e2a829] mr-2" /> Help Center
            </Link>
          </div>
          
          <div className="text-white">
            © 2026-{new Date().getFullYear()} Shopynker.com
          </div>
          
          <div className="flex items-center space-x-2">
            <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/payment-method-c454fb.svg" alt="Payment options" className="h-5" />
          </div>
        </div>
      </div>
    </footer>
  );
}
