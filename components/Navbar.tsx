"use client";
import { useState } from "react";
import Link from "next/link";

interface NavbarProps {
  onOpenInbox?: () => void;
  inboxCount?: number;
}

export default function Navbar({ onOpenInbox, inboxCount = 3 }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-solid" style={{ background: "rgba(250,250,248,0.85)", backdropFilter: "blur(20px)", borderColor: "#E8E5E0" }}>
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between" style={{ height: "64px" }}>
        <Link href="/" className="flex items-center" style={{ gap: "7px" }}>
          <img
            src="https://z-cdn-media.chatglm.cn/files/1434b2eb-daa6-48a6-bdbb-e25ca11f7963.png?auth_key=1875412112-61191869d7bb4c7a81cb89f29c9f5bce-0-b51a0252dbfad4c4a3e588de22ceeb23"
            alt="Vesioh"
            width={110}
            height={110}
            style={{ marginRight: "-50px" }}
          />
          <span className="font-extrabold tracking-tight" style={{ fontSize: "20px" }}>Vesioh</span>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          <Link href="/#products" className="font-medium hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Products</Link>
          <Link href="/#services" className="font-medium hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Services</Link>
          <Link href="/#roles" className="font-medium hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>For Business</Link>
          <Link href="/#roles" className="font-medium hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>For Business</Link>
          <Link href="/#roles" className="font-medium hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>List Ad</Link>
          <Link href="/#roles" className="font-medium hover:text-vpurple-600 transition-colors" style={{ fontSize: "14px", color: "#6B7280" }}>Order</Link>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          {onOpenInbox && (
            <button
              onClick={onOpenInbox}
              className="relative p-2 rounded-lg hover:bg-vpurple-50 transition-colors"
              style={{ border: "none", background: "transparent", cursor: "pointer", fontSize: "18px" }}
            >
              ✉️
              {inboxCount > 0 && (
                <span style={{ position: "absolute", top: "4px", right: "4px", width: "16px", height: "16px", borderRadius: "50%", background: "#7C3AED", color: "white", fontSize: "9px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {inboxCount}
                </span>
              )}
            </button>
          )}
          <button className="font-semibold px-4 py-2 transition-colors" style={{ fontSize: "13px", color: "#6B7280", background: "transparent", border: "none", cursor: "pointer" }}>Log In</button>
          <button className="btn-gradient font-semibold px-5 py-2.5 rounded-xl" style={{ fontSize: "13px" }}>Get Started</button>
        </div>

        <button onClick={() => setOpen(!open)} className="lg:hidden p-2" style={{ color: "#6B7280", fontSize: "20px", background: "transparent", border: "none", cursor: "pointer" }}>
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-solid px-5 py-4 space-y-3" style={{ borderColor: "#E8E5E0" }}>
          <Link href="/#products" onClick={() => setOpen(false)} className="block font-medium" style={{ fontSize: "14px", color: "#6B7280" }}>Products</Link>
          <Link href="/#services" onClick={() => setOpen(false)} className="block font-medium" style={{ fontSize: "14px", color: "#6B7280" }}>Services</Link>
          <Link href="/#roles" onClick={() => setOpen(false)} className="block font-medium" style={{ fontSize: "14px", color: "#6B7280" }}>For Business</Link>
          {onOpenInbox && (
            <button onClick={() => { onOpenInbox(); setOpen(false); }} className="block font-medium text-left" style={{ fontSize: "14px", color: "#6B7280", background: "transparent", border: "none", cursor: "pointer" }}>
              ✉️ Messages {inboxCount > 0 && `(${inboxCount})`}
            </button>
          )}
          <div className="flex gap-2 pt-2">
            <button className="flex-1 font-semibold py-2.5 rounded-xl" style={{ fontSize: "13px", color: "#6B7280", border: "1px solid #E8E5E0", background: "transparent", cursor: "pointer" }}>Log In</button>
            <button className="flex-1 btn-gradient font-semibold py-2.5 rounded-xl text-white" style={{ fontSize: "13px" }}>Get Started</button>
          </div>
        </div>
      )}
    </nav>
  );
}