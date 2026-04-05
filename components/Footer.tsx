import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-solid py-12 px-5 mt-10" style={{ borderColor: "#E8E5E0" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center" style={{ gap: "7px" }}>
              <img
                src="https://z-cdn-media.chatglm.cn/files/1434b2eb-daa6-48a6-bdbb-e25ca11f7963.png?auth_key=1875412112-61191869d7bb4c7a81cb89f29c9f5bce-0-b51a0252dbfad4c4a3e588de22ceeb23"
                alt="Vesioh"
                width={110}
                height={110}
                style={{ marginRight: "-50px" }}
              />
              <span className="font-extrabold tracking-tight" style={{ fontSize: "18px" }}>Vesioh</span>
            </div>
            <p className="leading-relaxed mt-4" style={{ fontSize: "13px", color: "#6B7280" }}>One platform for shopping, services, payments, and logistics.</p>
          </div>
          <div>
            <p className="font-bold uppercase tracking-wider mb-3" style={{ fontSize: "14px" }}>Marketplace</p>
            <div className="space-y-2">
              <Link href="/#products" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Products</Link>
              <Link href="/#services" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Services</Link>
              <Link href="#" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Categories</Link>
              <Link href="#" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Categories</Link>
              <Link href="#" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Categories</Link>
            </div>
          </div>
          <div>
            <p className="font-bold uppercase tracking-wider mb-3" style={{ fontSize: "14px" }}>Business</p>
            <div className="space-y-2">
              <Link href="/vendor" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Sell on Vesioh</Link>
              <Link href="/provider" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Offer Services</Link>
              <Link href="/rider" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Become a Rider</Link>
              <Link href="/rider" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Become an Affiliate</Link>
              <Link href="/rider" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>See More Make Money with Us</Link>
            </div>
          </div>
          <div>
            <p className="font-bold uppercase tracking-wider mb-3" style={{ fontSize: "14px" }}>Company</p>
            <div className="space-y-2">
              <Link href="#" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>About</Link>
              <Link href="#" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Privacy Policy</Link>
              <Link href="#" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Contact</Link>
              <Link href="#" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Careers</Link>
              <Link href="#" className="block hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Your Account</Link>
            </div>
            
            
          </div>
        </div>
        <div className="border-t border-solid pt-6" style={{ borderColor: "#E8E5E0" }}>
          <p className="text-center" style={{ fontSize: "13px", color: "#9CA3AF" }}>© 2026 Vesioh. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
