import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import { CartSidebar } from "./components/CartSidebar";
import { Navbar } from "./components/Navbar";
import { CartProvider } from "./context/CartContext";
import { MOCK_PRODUCTS } from "./data/products";
import type { FrontendProduct } from "./data/products";
import { HomePage } from "./pages/HomePage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ShopPage } from "./pages/ShopPage";

type Page = "home" | "shop" | "product";

function AppInner() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedProduct, setSelectedProduct] =
    useState<FrontendProduct | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewProduct = (product: FrontendProduct) => {
    setSelectedProduct(product);
    setCurrentPage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleShopAll = () => {
    setSearchQuery("");
    navigateTo("shop");
  };

  // Sync search query to shop page
  useEffect(() => {
    if (searchQuery) setCurrentPage("shop");
  }, [searchQuery]);

  return (
    <div className="min-h-screen" style={{ background: "#0B0D10" }}>
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {currentPage === "home" && (
        <HomePage
          products={MOCK_PRODUCTS}
          onShopAll={handleShopAll}
          onViewProduct={handleViewProduct}
        />
      )}

      {currentPage === "shop" && (
        <ShopPage
          products={MOCK_PRODUCTS}
          onViewProduct={handleViewProduct}
          initialSearch={searchQuery}
        />
      )}

      {currentPage === "product" && selectedProduct && (
        <ProductDetailPage
          product={selectedProduct}
          onBack={() => navigateTo("shop")}
          onViewProduct={handleViewProduct}
        />
      )}

      <CartSidebar />
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  );
}
