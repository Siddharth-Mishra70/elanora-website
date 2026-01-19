import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import OrderModal from "@/components/OrderModal";


// Import images
import heroImage from "@/assets/hero-jewelry-showcase.jpg";
import categoryRings from "@/assets/category-rings.jpg";
import categoryEarrings from "@/assets/category-earrings.jpg";
import productRing1 from "@/assets/product-ring-1.jpg";
import productRing2 from "@/assets/product-ring-2.jpg";
import productRing3 from "@/assets/product-ring-3.jpg";
import productEarring1 from "@/assets/product-earring-1.jpg";
import productEarring2 from "@/assets/product-earring-2.jpg";
import productEarring3 from "@/assets/product-earring-3.jpg";
import productEarring4 from "@/assets/product-earring-4.jpg";
import productEarring5 from "@/assets/product-earring-5.jpg";
import productEarring6 from "@/assets/product-earring-6.jpg";
import productHeart1 from "@/assets/product-heart-1.jpg";
import productHeart2 from "@/assets/product-heart-2.jpg";
import productHeart3 from "@/assets/product-heart-3.jpg";
import productPetal1 from "@/assets/product-petal-1.jpg";
import productPetal2 from "@/assets/product-petal-2.jpg";
import productPetal3 from "@/assets/product-petal-3.jpg";
import productBracelet1 from "@/assets/product-bracelet-1.jpg";
import productBracelet2 from "@/assets/product-bracelet-2.jpg";
import productBracelet3 from "@/assets/product-bracelet-3.jpg";
import productNecklace1 from "@/assets/product-necklace-1.jpg";
import productNecklace2 from "@/assets/product-necklace-2.jpg";
import productHeartNecklace1 from "@/assets/product-heart-necklace-1.jpg";
import productHeartNecklace2 from "@/assets/product-heart-necklace-2.jpg";
import productDiamondEarring1 from "@/assets/product-diamond-earring-1.jpg";
import productButterfly1 from "@/assets/product-butterfly-1.png";
import productButterfly2 from "@/assets/product-butterfly-2.png";
import productButterfly3 from "@/assets/product-butterfly-3.png";
import productCrownBracelet1 from "@/assets/product-crown-bracelet-1.png";
import productCrownBracelet2 from "@/assets/product-crown-bracelet-2.png";
import productCrownBracelet3 from "@/assets/product-crown-bracelet-3.png";
import productCrownBraceletNew1 from "@/assets/product-crown-bracelet-new-1.jpg";
import productCrownBraceletNew2 from "@/assets/product-crown-bracelet-new-2.png";
import productClassicStudsNew1 from "@/assets/product-classic-studs-new-1.jpg";
import productClassicStudsNew2 from "@/assets/product-classic-studs-new-2.jpg";
import productPearlHeartNecklace1 from "@/assets/product-pearl-heart-necklace-1.jpg";
import productPearlHeartNecklace2 from "@/assets/product-pearl-heart-necklace-2.jpg";
import productPearlHeartNecklace3 from "@/assets/product-pearl-heart-necklace-3.jpg";
import productPearlDropNecklace1 from "@/assets/product-pearl-drop-necklace-1.jpg";
import productPearlDropNecklace2 from "@/assets/product-pearl-drop-necklace-2.jpg";
import productPearlDropNecklace3 from "@/assets/product-pearl-drop-necklace-3.jpg";
import productCrystalLariat1 from "@/assets/product-crystal-lariat-1.jpg";
import productCrystalLariat2 from "@/assets/product-crystal-lariat-2.jpg";
import productCrystalLariat3 from "@/assets/product-crystal-lariat-3.jpg";
import productButterflyEleganceNew1 from "@/assets/product-butterfly-elegance-new-1.jpg";
import productButterflyEleganceNew2 from "@/assets/product-butterfly-elegance-new-2.jpg";
import productButterflyEleganceNew3 from "@/assets/product-butterfly-elegance-new-3.jpg";
import categoryRingsNew from "@/assets/category-rings-new.jpg";
import categoryEarringsNew from "@/assets/category-earrings-new.jpg";
import productHeartBracelet1 from "@/assets/product-heart-bracelet-1.jpg";
import productHeartBracelet2 from "@/assets/product-heart-bracelet-2.jpg";
import productHeartBracelet3 from "@/assets/product-heart-bracelet-3.jpg";
import productCherryRing1 from "@/assets/product-cherry-ring-1.png";
import productCherryRing2 from "@/assets/product-cherry-ring-2.png";
import productCherryRing3 from "@/assets/product-cherry-ring-3.png";
import productMomRing1 from "@/assets/product-mom-ring-1.png";
import productMomRing2 from "@/assets/product-mom-ring-2.png";
import productMomRing3 from "@/assets/product-mom-ring-3.png";
import productHeartRing1 from "@/assets/product-heart-ring-1.png";
import productHeartRing2 from "@/assets/product-heart-ring-2.png";
import productHeartRing3 from "@/assets/product-heart-ring-3.png";
import productBowRing1 from "@/assets/product-bow-ring-1.jpeg";
import productBowRing2 from "@/assets/product-bow-ring-2.jpeg";
import productBowRing3 from "@/assets/product-bow-ring-3.jpeg";
import productButterflyPendant1 from "@/assets/product-butterfly-pendant-1.jpeg";
import productButterflyPendant2 from "@/assets/product-butterfly-pendant-2.jpeg";
import productButterflyPendant3 from "@/assets/product-butterfly-pendant-3.jpeg";


interface Product {
  id: string;
  code: string;
  name: string;
  stoneType: string;
  category: string;
  image?: string;
  images?: string[];
  price: number;
}

const categories = [
  {
    id: "rings",
    name: "Rings",
    description: "Rose Gold Plated",
    image: categoryRingsNew,
  },
  {
    id: "earrings",
    name: "Earrings",
    description: "Rose Gold Plated",
    image: categoryEarringsNew,
  },
];
const products: Product[] = [
  {
    id: "1",
    code: "EL-E-007",
    name: "Rose Heart Studs",
    stoneType: "Rose Gold Plated",
    category: "Earrings",
    image: productHeart1,
    images: [productHeart1, productHeart2, productHeart3],
    price: 499,
  },
  {
    id: "2",
    code: "EL-E-008",
    name: "Pearl Petal Drops",
    stoneType: "Rose Gold Plated",
    category: "Earrings",
    image: productPetal1,
    images: [productPetal1, productPetal2, productPetal3],
    price: 299,
  },
  {
    id: "3",
    code: "EL-R-001",
    name: "Celestial Solitaire",
    stoneType: "Rose Gold Plated",
    category: "Rings",
    image: productRing1,
    images: [productRing1, productRing2, productRing3],
    price: 499,
  },
  {
    id: "2",
    code: "EL-B-001",
    name: "Rose Gold Plated",
    stoneType: "Rose Gold Plated",
    category: "Bracelets",
    image: productCrownBraceletNew1,
    images: [productCrownBraceletNew1, productCrownBraceletNew2],
    price: 899,
  },
  {
    id: "3",
    code: "EL-P-001",
    name: "Eternity Band",
    stoneType: "Rose Gold Plated",
    category: "Pendant",
    image: productNecklace1,
    images: [productNecklace1, productNecklace2],
    price: 499,
  },
  {
    id: "4",
    code: "EL-E-001",
    name: "Cascade Drops",
    stoneType: "Rose Gold Plated",
    category: "Earrings",
    image: productHeartNecklace1,
    images: [productHeartNecklace1, productHeartNecklace2],
    price: 499,
  },
  {
    id: "5",
    code: "EL-E-002",
    name: "Classic Studs",
    stoneType: "Rose Gold Plated",
    category: "Earrings",
    image: productClassicStudsNew1,
    images: [productClassicStudsNew1, productClassicStudsNew2],
    price: 299,
  },
  {
    id: "6",
    code: "EL-E-003",
    name: "Rose Gold Plated",
    stoneType: "Rose Gold Plated",
    category: "Earrings",
    image: productButterflyEleganceNew1,
    images: [productButterflyEleganceNew1, productButterflyEleganceNew2, productButterflyEleganceNew3],
    price: 799,
  },
  {
    id: "7",
    code: "EL-E-004",
    name: "Halo Cushion Studs",
    stoneType: "Silver Plated",
    category: "Earrings",
    image: productEarring4,
    images: [productEarring4, productEarring5, productEarring6],
    price: 599,
  },
  {
    id: "8",
    code: "EL-E-005",
    name: "Rose Gold Plated",
    stoneType: "Rose Gold Plated",
    category: "Bracelets",
    image: productHeartBracelet1,
    images: [productHeartBracelet1, productHeartBracelet2, productHeartBracelet3],
    price: 999,
  },
  {
    id: "9",
    code: "EL-R-002",
    name: "Cherry Blossom Ring",
    stoneType: "Rose Gold Plated",
    category: "Rings",
    image: productCherryRing1,
    images: [productCherryRing1, productCherryRing2, productCherryRing3],
    price: 499,
  },
  {
    id: "10",
    code: "EL-R-003",
    name: "Mom Love Ring",
    stoneType: "Rose Gold Plated",
    category: "Rings",
    image: productMomRing1,
    images: [productMomRing1, productMomRing2, productMomRing3],
    price: 399,
  },
  {
    id: "11",
    code: "EL-R-004",
    name: "Heart Solitaire Ring",
    stoneType: "Rose Gold Plated",
    category: "Rings",
    image: productHeartRing1,
    images: [productHeartRing1, productHeartRing2, productHeartRing3],
    price: 499,
  },
  {
    id: "12",
    code: "EL-R-005",
    name: "Bow Sparkle Ring",
    stoneType: "Rose Gold Plated",
    category: "Rings",
    image: productBowRing1,
    images: [productBowRing1, productBowRing2, productBowRing3],
    price: 499,
  },
  {
    id: "13",
    code: "EL-N-003",
    name: "Butterfly Flower Pendant",
    stoneType: "Rose Gold Plated",
    category: "Necklaces",
    image: productButterflyPendant1,
    images: [productButterflyPendant1, productButterflyPendant2, productButterflyPendant3],
    price: 799,
  },
  {
    id: "14",
    code: "EL-N-004",
    name: "Pearl Heart Pendant",
    stoneType: "Rose Gold Plated",
    category: "Necklaces",
    image: productPearlHeartNecklace1,
    images: [productPearlHeartNecklace1, productPearlHeartNecklace2, productPearlHeartNecklace3],
    price: 799,
  },
  {
    id: "15",
    code: "EL-N-005",
    name: "Pearl Drop Pendant",
    stoneType: "Rose Gold Plated",
    category: "Necklaces",
    image: productPearlDropNecklace1,
    images: [productPearlDropNecklace1, productPearlDropNecklace2, productPearlDropNecklace3],
    price: 799,
  },
  {
    id: "16",
    code: "EL-N-006",
    name: "Crystal Drop Lariat",
    stoneType: "Rose Gold Plated",
    category: "Necklaces",
    image: productCrystalLariat1,
    images: [productCrystalLariat1, productCrystalLariat2, productCrystalLariat3],
    price: 799,
  },
];

const Index = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string | undefined>(undefined);

  const handleOrderClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };



  const handleCategoryClick = (categoryId: string) => {
    setFilterCategory(categoryId);
    // Scroll to featured section
    setTimeout(() => {
      const element = document.getElementById("featured");
      element?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };



  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection heroImage={heroImage} />
      <CategoriesSection
        categories={categories}
        onCategoryClick={handleCategoryClick}
      />
      <FeaturedProducts
        products={products}
        onOrderClick={handleOrderClick}
        filterCategory={filterCategory}
      />
      <AboutSection />
      <Footer />
      <OrderModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

    </main>
  );
};

export default Index;
