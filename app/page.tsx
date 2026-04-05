"use client";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import ServiceCard from "@/components/ServiceCard";

const products = [
  { id: 1, name: "Wireless Noise-Cancelling Headphones Pro", vendor: "TechStore", rating: "4.8", price: "89.99", image: "https://picsum.photos/seed/headphones22/400/400.jpg", badge: "Popular", badgeColor: "bg-vpurple-600" },
  { id: 2, name: "Lightweight Running Sneakers X1", vendor: "ShoeHub", rating: "4.6", price: "124.00", image: "https://picsum.photos/seed/sneakers44/400/400.jpg", badge: null, badgeColor: "" },
  { id: 3, name: "Travel Backpack 40L Waterproof", vendor: "BagWorld", rating: "4.9", price: "67.50", image: "https://picsum.photos/seed/backpack99/400/400.jpg", badge: "-30%", badgeColor: "bg-emerald-500" },
  { id: 4, name: "Smart Watch Series 5 Fitness", vendor: "WatchCo", rating: "4.7", price: "199.00", image: "https://picsum.photos/seed/smartwatch88/400/400.jpg", badge: null, badgeColor: "" },
  { id: 5, name: "Vitamin C Serum Anti-Aging 30ml", vendor: "GlowUp", rating: "4.9", price: "32.00", image: "https://picsum.photos/seed/skincare55/400/400.jpg", badge: "New", badgeColor: "bg-pink-500" },
  { id: 6, name: "Minimalist Desk Lamp LED Touch", vendor: "HomeStyle", rating: "4.5", price: "45.00", image: "https://picsum.photos/seed/lamp77/400/400.jpg", badge: null, badgeColor: "" },
  { id: 7, name: "Premium Yoga Mat Non-Slip 6mm", vendor: "FitGear", rating: "4.8", price: "38.00", image: "https://picsum.photos/seed/yogamat66/400/400.jpg", badge: null, badgeColor: "" },
  { id: 8, name: "Polarized Sunglasses UV400", vendor: "EyeWear Co", rating: "4.4", price: "55.00", image: "https://picsum.photos/seed/sunglasses33/400/400.jpg", badge: null, badgeColor: "" },
  { id: 9, name: "Wireless Noise-Cancelling Headphones Pro", vendor: "TechStore", rating: "4.8", price: "89.99", image: "https://picsum.photos/seed/headphones22/400/400.jpg", badge: "Popular", badgeColor: "bg-vpurple-600" },
  { id: 10, name: "Lightweight Running Sneakers X1", vendor: "ShoeHub", rating: "4.6", price: "124.00", image: "https://picsum.photos/seed/sneakers44/400/400.jpg", badge: null, badgeColor: "" },
  { id: 11, name: "Travel Backpack 40L Waterproof", vendor: "BagWorld", rating: "4.9", price: "67.50", image: "https://picsum.photos/seed/backpack99/400/400.jpg", badge: null, badgeColor: "" },
  { id: 12, name: "Smart Watch Series 5 Fitness", vendor: "WatchCo", rating: "4.7", price: "199.00", image: "https://picsum.photos/seed/smartwatch88/400/400.jpg", badge: null, badgeColor: "" },
  { id: 13, name: "Vitamin C Serum Anti-Aging 30ml", vendor: "GlowUp", rating: "4.9", price: "32.00", image: "https://picsum.photos/seed/skincare55/400/400.jpg", badge: "New", badgeColor: "bg-pink-500" },
  { id: 14, name: "Minimalist Desk Lamp LED Touch", vendor: "HomeStyle", rating: "4.5", price: "45.00", image: "https://picsum.photos/seed/lamp77/400/400.jpg", badge: null, badgeColor: "" },
  { id: 15, name: "Premium Yoga Mat Non-Slip 6mm", vendor: "FitGear", rating: "4.8", price: "38.00", image: "https://picsum.photos/seed/yogamat66/400/400.jpg", badge: null, badgeColor: "" },
  { id: 16, name: "Polarized Sunglasses UV400", vendor: "EyeWear Co", rating: "4.4", price: "55.00", image: "https://picsum.photos/seed/sunglasses33/400/400.jpg", badge: null, badgeColor: "" },
];

const services = [
  { id: 1, name: "Home Deep Cleaning", provider: "CleanPro", distance: "0.5 km", price: "$50/hr", rating: "4.9", reviews: 67, icon: "sparkles", color: "vpurple" },
  { id: 2, name: "Interior Painting", provider: "PaintMasters", distance: "1.2 km", price: "$200/job", rating: "4.7", reviews: 34, icon: "paintbrush", color: "blue" },
  { id: 3, name: "Phone & Laptop Repair", provider: "FixTech", distance: "0.8 km", price: "$35+", rating: "4.8", reviews: 92, icon: "cpu", color: "emerald" },
  { id: 4, name: "Electrical Wiring", provider: "SparkElectric", distance: "2.0 km", price: "$60/hr", rating: "4.5", reviews: 28, icon: "plug", color: "orange" },
  { id: 5, name: "Barber & Hair Styling", provider: "StyleHub", distance: "0.3 km", price: "$25/cut", rating: "4.9", reviews: 156, icon: "scissors", color: "pink" },
  { id: 6, name: "Event Photography", provider: "LensCraft", distance: "3.1 km", price: "$150/hr", rating: "5.0", reviews: 41, icon: "camera", color: "cyan" },
  { id: 7, name: "Home Deep Cleaning", provider: "CleanPro", distance: "0.5 km", price: "$50/hr", rating: "4.9", reviews: 67, icon: "sparkles", color: "vpurple" },
  { id: 8, name: "Interior Painting", provider: "PaintMasters", distance: "1.2 km", price: "$200/job", rating: "4.7", reviews: 34, icon: "paintbrush", color: "blue" },
  { id: 9, name: "Phone & Laptop Repair", provider: "FixTech", distance: "0.8 km", price: "$35+", rating: "4.8", reviews: 92, icon: "cpu", color: "emerald" },
  { id: 10, name: "Electrical Wiring", provider: "SparkElectric", distance: "2.0 km", price: "$60/hr", rating: "4.5", reviews: 28, icon: "plug", color: "orange" },
  { id: 11, name: "Barber & Hair Styling", provider: "StyleHub", distance: "0.3 km", price: "$25/cut", rating: "4.9", reviews: 156, icon: "scissors", color: "pink" },
  { id: 12, name: "Event Photography", provider: "LensCraft", distance: "3.1 km", price: "$150/hr", rating: "5.0", reviews: 41, icon: "camera", color: "cyan" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "products" | "services">("all");

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.vendor.toLowerCase().includes(search.toLowerCase())
  );

  const filteredServices = services.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.provider.toLowerCase().includes(search.toLowerCase())
  );

  const hasResults = filteredProducts.length > 0 || filteredServices.length > 0;
  const showProducts = activeTab === "all" || activeTab === "products";
  const showServices = activeTab === "all" || activeTab === "services";

  return (
    <div>
      {/* SEARCH BAR */}
      <section style={{ paddingTop: "80px", paddingBottom: "32px", background: "linear-gradient(to bottom, rgba(245,243,255,0.3), transparent)" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto", padding: "0 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", background: "white", border: "1.5px solid #E8E5E0", borderRadius: "16px", padding: "6px 6px 6px 20px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)" }}>
            <span style={{ fontSize: "18px", color: "#9CA3AF", flexShrink: 0 }}>🔍</span>
            <input
              type="text"
              placeholder="Search products, services, or providers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ flex: 1, border: "none", outline: "none", fontSize: "14px", color: "#1A1A1A", background: "transparent", padding: "10px 0", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{ background: "#F3F4F6", border: "none", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", color: "#6B7280", cursor: "pointer", fontWeight: 500 }}>Clear</button>
            )}
          </div>
          {search && (
            <div style={{ display: "flex", gap: "8px", marginTop: "12px", justifyContent: "center" }}>
              {[
                { key: "all", label: "All" },
                { key: "products", label: "Products" },
                { key: "services", label: "Services" },
              ].map((tab) => (
                <button key={tab.key} onClick={() => setActiveTab(tab.key as "all" | "products" | "services")} style={{ padding: "6px 16px", borderRadius: "100px", fontSize: "12px", fontWeight: 600, cursor: "pointer", background: activeTab === tab.key ? "#7C3AED" : "white", color: activeTab === tab.key ? "white" : "#6B7280", border: activeTab === tab.key ? "1px solid #7C3AED" : "1px solid #E8E5E0" }}>
                  {tab.label}
                  {tab.key === "products" && ` (${filteredProducts.length})`}
                  {tab.key === "services" && ` (${filteredServices.length})`}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SEARCH RESULTS */}
      {search && (
        <section style={{ padding: "0 20px 48px" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            {!hasResults && (
              <div style={{ textAlign: "center", padding: "48px 20px" }}>
                <p style={{ fontSize: "40px", marginBottom: "12px" }}>🔍</p>
                <p style={{ fontSize: "16px", fontWeight: 600, color: "#1A1A1A", marginBottom: "4px" }}>No results found</p>
                <p style={{ fontSize: "13px", color: "#6B7280" }}>Try searching for &quot;headphones&quot;, &quot;cleaning&quot;, or &quot;TechStore&quot;</p>
              </div>
            )}
            {showProducts && filteredProducts.length > 0 && (
              <div style={{ marginBottom: "32px" }}>
                <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>Products ({filteredProducts.length})</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
                  {filteredProducts.map((product) => (<ProductCard key={product.id} product={product} />))}
                </div>
              </div>
            )}
            {showServices && filteredServices.length > 0 && (
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>Services ({filteredServices.length})</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px" }}>
                  {filteredServices.map((service) => (<ServiceCard key={service.id} service={service} />))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* DEFAULT SECTIONS */}
      {!search && (
        <>
          <section id="products" style={{ padding: "64px 20px" }}>
            <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
              <div style={{ marginBottom: "24px" }}>
                <h2 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "4px" }}>Featured Products</h2>
                <p style={{ fontSize: "14px", color: "#6B7280" }}>Handpicked items from verified vendors</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
                {products.map((product) => (<ProductCard key={product.id} product={product} />))}
              </div>
              <div style={{ textAlign: "center", marginTop: "32px" }}>
                <button style={{ fontWeight: 600, fontSize: "14px", padding: "12px 32px", borderRadius: "12px", color: "#7C3AED", border: "1.5px solid #DDD6FE", background: "white", cursor: "pointer" }}>View All Products →</button>
              </div>
            </div>
          </section>

          <section id="services" style={{ padding: "64px 20px", background: "linear-gradient(to bottom, transparent, rgba(245,243,255,0.5), transparent)" }}>
            <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: "32px" }}>
                <h2 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "8px" }}>Book Trusted Services</h2>
                <p style={{ fontSize: "14px", color: "#6B7280", maxWidth: "480px", margin: "0 auto" }}>From cleaning to repairs — find verified professionals near you</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "16px" }}>
                {services.map((service) => (<ServiceCard key={service.id} service={service} />))}
              </div>
              <div style={{ textAlign: "center", marginTop: "32px" }}>
                <button style={{ fontWeight: 600, fontSize: "14px", padding: "12px 32px", borderRadius: "12px", color: "#7C3AED", border: "1.5px solid #DDD6FE", background: "white", cursor: "pointer" }}>Browse All Services →</button>
              </div>
            </div>
          </section>
        </>
      )}

      {/* CTA */}
      <section style={{ padding: "80px 20px" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "12px" }}>Ready to Get Started?</h2>
          <p style={{ fontSize: "14px", color: "#6B7280", marginBottom: "28px" }}>Join thousands already using Vesioh to buy, sell, serve, and deliver.</p>
          <button style={{ background: "linear-gradient(135deg, #7C3AED, #0891B2)", color: "white", fontWeight: 600, fontSize: "14px", padding: "16px 40px", borderRadius: "12px", border: "none", cursor: "pointer", boxShadow: "0 8px 30px rgba(124,58,237,0.25)" }}>Create Your Free Account</button>
        </div>
      </section>
    </div>
  );
}