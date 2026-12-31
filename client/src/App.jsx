import { lazy, Suspense } from "react";
import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { ProjectProvider } from "./context/ProjectContext";
import { NotificationProvider } from "./context/NotificationContext";
import { CommunityAuthProvider } from "./context/CommunityAuthContext";
import ProtectedRoute from "./components/client/ProtectedRoute";
import ProtectedAdminRoute from "./components/admin/ProtectedAdminRoute";
import Cart from "./components/cart/Cart";
import FlyingItem from "./components/cart/FlyingItem";
import PageTransition from "./components/common/PageTransition";
import ToastContainer from "./components/ui/Toast";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import GlowingTabsNavbar from "./components/layout/GlowingTabsNavbar";
import Footer from "./components/layout/Footer";
import DashboardLayout from "./components/layout/DashboardLayout";
import AdminLayout from "./components/layout/AdminLayout";

import { CartProvider, useCart } from "./context/CartContext";

const HomePage = lazy(() => import("./pages/home/HomePage"));
const LegalPage = lazy(() => import("./pages/legal/LegalPage"));
const WebDevelopmentPage = lazy(() => import("./pages/services/WebDevelopmentPage"));
const AutomationServicesPage = lazy(() => import("./pages/services/AutomationServicesPage"));
const GraphicDesignPage = lazy(() => import("./pages/services/GraphicDesignPage"));
import CookieNotice from "./components/common/CookieNotice";
import SkipLink from "./components/common/SkipLink";
const PortfolioPage = lazy(() => import("./pages/portfolio/PortfolioPage"));
const ProjectDetailPage = lazy(() => import("./pages/portfolio/ProjectDetailPage"));
const PackagesPage = lazy(() => import("./pages/pricing/PackagesPage"));
const ContactPage = lazy(() => import("./pages/contact/ContactPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const AuthPage = lazy(() => import("./pages/auth/AuthPage"));
const CatalogPage = lazy(() => import("./pages/catalog/CatalogPage"));
const ServicesPage = lazy(() => import("./pages/services/ServicesPage"));
const SocialMediaServicesPage = lazy(() => import("./pages/services/SocialMediaServicesPage"));
const MarketingStrategyPage = lazy(() => import("./pages/services/MarketingStrategyPage"));
const UgcServicesPage = lazy(() => import("./pages/services/UgcServicesPage"));
const PhotographyServicesPage = lazy(() => import("./pages/services/PhotographyServicesPage"));
const ServicesHubPage = lazy(() => import("./pages/services/ServicesHubPage"));
const PrintingPage = lazy(() => import("./pages/printing/PrintingPage"));
const CommunityFeedPage = lazy(() => import("./pages/community/CommunityFeedPage"));
const ShowreelPage = lazy(() => import("./pages/showreel/ShowreelPage"));
const ServicesSection = lazy(() => import("./components/services/ServicesSection"));
const ResourcesPage = lazy(() => import("./pages/resources/ResourcesPage"));
const GuidePage = lazy(() => import("./pages/resources/GuidePage"));
const CoursePage = lazy(() => import("./pages/resources/CoursePage"));
const CertificatePage = lazy(() => import("./pages/resources/CertificatePage"));
const VerifyCertificatePage = lazy(() => import("./pages/resources/VerifyCertificatePage"));
const GetStartedPage = lazy(() => import("./pages/getStarted/GetStartedPage"));

const LoginPage = lazy(() => import("./pages/client/LoginPage"));
const ForgotPasswordPage = lazy(() => import("./pages/client/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("./pages/client/ResetPasswordPage"));
const VerifyEmailPage = lazy(() => import("./pages/client/VerifyEmailPage"));
const DashboardOverviewPage = lazy(() => import("./pages/dashboard/DashboardOverviewPage"));
const DashboardProjectsPage = lazy(() => import("./pages/dashboard/DashboardProjectsPage"));
const DashboardBillingPage = lazy(() => import("./pages/dashboard/DashboardBillingPage"));
const DashboardSettingsPage = lazy(() => import("./pages/dashboard/DashboardSettingsPage"));
const ProjectDetailView = lazy(() => import("./pages/dashboard/ProjectDetailView"));
const CreatorDashboardPage = lazy(() => import("./pages/dashboard/CreatorDashboardPage"));
const LearningPage = lazy(() => import("./pages/dashboard/LearningPage"));

const AdminLoginPage = lazy(() => import("./pages/admin/AdminLoginPage"));
const AdminDashboardPage = lazy(() => import("./pages/admin/AdminDashboardPage"));
const AdminProjectsPage = lazy(() => import("./pages/admin/AdminProjectsPage"));
const AdminOrdersPage = lazy(() => import("./pages/admin/AdminOrdersPage"));
const AdminMessagesPage = lazy(() => import("./pages/admin/AdminMessagesPage"));
const AdminClientsPage = lazy(() => import("./pages/admin/AdminClientsPage"));
const AdminReviewsPage = lazy(() => import("./pages/admin/AdminReviewsPage"));
const AdminAnalyticsPage = lazy(() => import("./pages/admin/AdminAnalyticsPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Off-screen until focused. Someone navigating by keyboard had to tab
          through the whole navigation bar on every page before reaching the
          content; this is the first stop and skips straight to it. */}
      <SkipLink />
      <GlowingTabsNavbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}

function PageWrapper({ children }) {
  return <PageTransition><PublicLayout>{children}</PublicLayout></PageTransition>;
}

function AppContent() {
  const location = useLocation();
  const { flyingItems, removeFlyingItem, flyTargetRect, setActionTargetPulse, setShakeCart } = useCart();

  return (
    <>
    
      <Cart />
    
        {flyingItems.map((item) => (
          <FlyingItem
            key={item.id}
            item={item}
            targetRect={flyTargetRect}
            onComplete={() => {
              removeFlyingItem(item.id);
              setActionTargetPulse(true);
            }}
            setShakeCart={setShakeCart}
          />
        ))}
    
      <ToastContainer />
      <CookieNotice />
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="w-8 h-8 border-2 border-orange-500/30 border-t-orange-500 rounded-none animate-spin" /></div>}>
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          {/* Public routes */}
          <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
          <Route path="/services" element={<PageWrapper><ServicesHubPage /></PageWrapper>} />
          <Route path="/services/social-media" element={<PageWrapper><SocialMediaServicesPage /></PageWrapper>} />
          <Route path="/services/marketing-strategy" element={<PageWrapper><MarketingStrategyPage /></PageWrapper>} />
          <Route path="/services/ugc" element={<PageWrapper><UgcServicesPage /></PageWrapper>} />
          <Route path="/services/photography" element={<PageWrapper><PhotographyServicesPage /></PageWrapper>} />
          <Route path="/services/web-development" element={<PageWrapper><WebDevelopmentPage /></PageWrapper>} />
          <Route path="/services/automation" element={<PageWrapper><AutomationServicesPage /></PageWrapper>} />
          <Route path="/services/graphic-design" element={<PageWrapper><GraphicDesignPage /></PageWrapper>} />
          {/* The names these two were linked under before they existed. */}
          <Route path="/services/web" element={<Navigate to="/services/web-development" replace />} />
          <Route path="/services/automatisation" element={<Navigate to="/services/automation" replace />} />
          <Route path="/services/design" element={<Navigate to="/services/graphic-design" replace />} />
          <Route path="/start-project" element={<Navigate to="/get-started" replace />} />
          <Route path="/get-started" element={<PageWrapper><GetStartedPage /></PageWrapper>} />
          <Route path="/portfolio" element={<PageWrapper><PortfolioPage /></PageWrapper>} />
          <Route path="/portfolio/:id" element={<PageWrapper><ProjectDetailPage /></PageWrapper>} />
          <Route path="/packages" element={<PageWrapper><PackagesPage /></PageWrapper>} />
          <Route path="/printing" element={<PageWrapper><PrintingPage /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
          <Route path="/confidentialite" element={<PageWrapper><LegalPage slug="confidentialite" /></PageWrapper>} />
          <Route path="/cookies" element={<PageWrapper><LegalPage slug="cookies" /></PageWrapper>} />
          <Route path="/conditions" element={<PageWrapper><LegalPage slug="conditions" /></PageWrapper>} />
          <Route path="/remboursement" element={<PageWrapper><LegalPage slug="remboursement" /></PageWrapper>} />
          <Route path="/mentions-legales" element={<PageWrapper><LegalPage slug="mentions-legales" /></PageWrapper>} />
          {/* The names people actually type or arrive on from elsewhere. */}
          <Route path="/privacy" element={<Navigate to="/confidentialite" replace />} />
          <Route path="/terms" element={<Navigate to="/conditions" replace />} />
          <Route path="/cgu" element={<Navigate to="/conditions" replace />} />
          <Route path="/cgv" element={<Navigate to="/conditions" replace />} />
          <Route path="/refund" element={<Navigate to="/remboursement" replace />} />
          <Route path="/legal" element={<Navigate to="/mentions-legales" replace />} />
          <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
          <Route path="/community" element={<PageWrapper><CommunityFeedPage /></PageWrapper>} />
          <Route path="/ressources" element={<PageWrapper><ResourcesPage /></PageWrapper>} />
          <Route path="/ressources/cours/:slug" element={<PageWrapper><CoursePage /></PageWrapper>} />
          <Route path="/ressources/:slug" element={<PageWrapper><GuidePage /></PageWrapper>} />
          <Route path="/resources" element={<Navigate to="/ressources" replace />} />
          <Route path="/verifier" element={<PageWrapper><VerifyCertificatePage /></PageWrapper>} />
          <Route path="/verifier/:reference" element={<PageWrapper><VerifyCertificatePage /></PageWrapper>} />
          <Route path="/auth" element={<PageWrapper><AuthPage /></PageWrapper>} />
          <Route path="/catalog" element={<PageWrapper><CatalogPage /></PageWrapper>} />
          <Route path="/dashboard/creator" element={<PageWrapper><CreatorDashboardPage /></PageWrapper>} />

          <Route path="/showreel" element={<PageTransition><ShowreelPage /></PageTransition>} />
          <Route path="/services-showcase" element={<ServicesSection />} />

          {/* Auth routes — no public layout */}
          <Route path="/login" element={<Navigate to="/client/login" replace />} />
          <Route path="/client/login" element={<LoginPage />} />
          <Route path="/client/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/client/reset-password" element={<ResetPasswordPage />} />
          <Route path="/client/verify-email" element={<VerifyEmailPage />} />

          {/* Outside the dashboard layout so printing yields the certificate alone */}
          <Route path="/client/attestation/:reference" element={<ProtectedRoute><CertificatePage /></ProtectedRoute>} />

          {/* Client Dashboard routes — protected with sidebar layout */}
          <Route path="/client/dashboard" element={<ProtectedRoute><DashboardLayout><DashboardOverviewPage /></DashboardLayout></ProtectedRoute>} />
          <Route path="/client/dashboard/projects" element={<ProtectedRoute><DashboardLayout><DashboardProjectsPage /></DashboardLayout></ProtectedRoute>} />
          <Route path="/client/dashboard/billing" element={<ProtectedRoute><DashboardLayout><DashboardBillingPage /></DashboardLayout></ProtectedRoute>} />
          <Route path="/client/dashboard/apprentissage" element={<ProtectedRoute><DashboardLayout><LearningPage /></DashboardLayout></ProtectedRoute>} />
          <Route path="/client/dashboard/settings" element={<ProtectedRoute><DashboardLayout><DashboardSettingsPage /></DashboardLayout></ProtectedRoute>} />
          <Route path="/client/dashboard/:id" element={<ProtectedRoute><DashboardLayout><ProjectDetailView /></DashboardLayout></ProtectedRoute>} />

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<ProtectedAdminRoute><AdminLayout><AdminDashboardPage /></AdminLayout></ProtectedAdminRoute>} />
          <Route path="/admin/orders" element={<ProtectedAdminRoute><AdminLayout><AdminOrdersPage /></AdminLayout></ProtectedAdminRoute>} />
          <Route path="/admin/messages" element={<ProtectedAdminRoute><AdminLayout><AdminMessagesPage /></AdminLayout></ProtectedAdminRoute>} />
          <Route path="/admin/projects" element={<ProtectedAdminRoute><AdminLayout><AdminProjectsPage /></AdminLayout></ProtectedAdminRoute>} />
          <Route path="/admin/clients" element={<ProtectedAdminRoute><AdminLayout><AdminClientsPage /></AdminLayout></ProtectedAdminRoute>} />
          <Route path="/admin/reviews" element={<ProtectedAdminRoute><AdminLayout><AdminReviewsPage /></AdminLayout></ProtectedAdminRoute>} />
          <Route path="/admin/analytics" element={<ProtectedAdminRoute><AdminLayout><AdminAnalyticsPage /></AdminLayout></ProtectedAdminRoute>} />
          <Route path="/admin/settings" element={<ProtectedAdminRoute><AdminLayout><DashboardSettingsPage /></AdminLayout></ProtectedAdminRoute>} />

          {/* Catch-all 404 */}
          <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CommunityAuthProvider>
        <AuthProvider>
          <ProjectProvider>
            <NotificationProvider>
              <ErrorBoundary><CartProvider><AppContent /></CartProvider></ErrorBoundary>
            </NotificationProvider>
          </ProjectProvider>
        </AuthProvider>
      </CommunityAuthProvider>
    </ThemeProvider>
  );
}
