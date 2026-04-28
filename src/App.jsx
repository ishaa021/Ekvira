import FloatingActions from "./components/FloatingActions";
import Footer from "./components/Footer";
import Header from "./components/Header";
import PromoBar from "./components/PromoBar";
import useHashRoute from "./hooks/useHashRoute";
import HomePage from "./pages/HomePage";
import CustomizeTripPage from "./pages/CustomizeTripPage";
import ContactPage from "./pages/ContactPage";
import GalleryPage from "./pages/GalleryPage";
import PackageDetailPage from "./pages/PackageDetailPage";
import PackageListingPage from "./pages/PackageListingPage";

export default function App() {
  const route = useHashRoute();

  const renderPage = () => {
    if (route.page === "domestic") return <PackageListingPage category="Domestic" />;
    if (route.page === "international") return <PackageListingPage category="International" />;
    if (route.page === "customize") return <CustomizeTripPage />;
    if (route.page === "contact") return <ContactPage />;
    if (route.page === "gallery") return <GalleryPage />;
    if (route.page === "package") return <PackageDetailPage slug={route.slug} />;
    return <HomePage />;
  };

  return (
    <>
      <PromoBar />
      <Header />
      <main>{renderPage()}</main>
      <Footer />
      <FloatingActions />
    </>
  );
}
