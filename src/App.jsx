import React, { Suspense, lazy } from 'react';
import { useAcademy } from './context/AcademyContext';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import LoginPage from './components/LoginPage';
import ToastContainer from './components/ToastContainer';

// Route-level & modal-level code splitting for fast initial load and smooth tab switching
const CoursesInternships = lazy(() => import('./components/CoursesInternships'));
const StudentsDirectory = lazy(() => import('./components/StudentsDirectory'));
const FeesManagement = lazy(() => import('./components/FeesManagement'));
const InvoicesManager = lazy(() => import('./components/InvoicesManager'));
const AttendanceTracker = lazy(() => import('./components/AttendanceTracker'));
const EmailAutomation = lazy(() => import('./components/EmailAutomation'));
const StudentFeedback = lazy(() => import('./components/StudentFeedback'));
const AdminPanel = lazy(() => import('./components/AdminPanel'));
const SettingsManager = lazy(() => import('./components/SettingsManager'));

const NewAdmissionModal = lazy(() => import('./components/NewAdmissionModal'));
const PaymentModal = lazy(() => import('./components/PaymentModal'));
const ReceiptModal = lazy(() => import('./components/ReceiptModal'));
const RetainerInvoiceModal = lazy(() => import('./components/RetainerInvoiceModal'));
const FeeAdjustmentModal = lazy(() => import('./components/FeeAdjustmentModal'));
const ComposeEmailModal = lazy(() => import('./components/ComposeEmailModal'));
const AuthModal = lazy(() => import('./components/AuthModal'));

function TabLoader() {
  return (
    <div className="glass-card rounded-2xl p-8 border border-slate-200/80 flex items-center justify-center gap-2.5 text-xs font-semibold text-slate-500">
      <span className="w-4 h-4 border-2 border-cyan-600/30 border-t-cyan-600 rounded-full animate-spin" />
      <span>Loading view...</span>
    </div>
  );
}

export default function App() {
  const {
    activeTab,
    currentUser,
    settings,
    isAdmissionModalOpen,
    isPaymentModalOpen,
    isReceiptModalOpen,
    isInvoiceModalOpen,
    isFeeAdjustmentModalOpen,
    isComposeEmailOpen,
    isAuthModalOpen
  } = useAcademy();

  const isAdminOrSuperAdmin = 
    currentUser?.role === 'Super Admin' || 
    currentUser?.role === 'Admin' || 
    currentUser?.is_superuser === true ||
    (currentUser?.role && currentUser.role.toLowerCase().includes('admin'));

  // First Login Gate: User must log in first before adding data
  if (!currentUser) {
    return (
      <div className="relative min-h-screen bg-slate-50/50">
        <LoginPage />
        <ToastContainer />
      </div>
    );
  }

  // Once authenticated: full application and admin data entry
  return (
    <div className="relative min-h-screen flex flex-col bg-slate-50/50">
      
      {/* Subtle Minimal Light Ambient Cyan/Sky Orbs */}
      <div className="orb bg-gradient-to-tr from-cyan-200/25 to-teal-100/30 top-[-80px] left-[-80px] w-[450px] h-[450px]" />
      <div className="orb bg-gradient-to-br from-sky-200/25 to-cyan-100/35 bottom-[5%] right-[-80px] w-[500px] h-[500px]" />
      <div className="orb bg-gradient-to-r from-blue-100/25 to-teal-100/25 top-[35%] left-[25%] w-[350px] h-[350px]" />

      {/* Top Glass Header */}
      <Header />

      {/* Compact Dock Navigation */}
      <div className="sticky top-13 sm:top-14 z-30 pointer-events-auto">
        <Navigation />
      </div>

      {/* Main Content Area - Fit Screen Optimized */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-3 sm:py-4 relative z-10">
        <Suspense fallback={<TabLoader />}>
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'courses' && <CoursesInternships />}
          {activeTab === 'students' && <StudentsDirectory />}
          {activeTab === 'fees' && <FeesManagement />}
          {activeTab === 'invoices' && <InvoicesManager />}
          {activeTab === 'attendance' && <AttendanceTracker />}
          {activeTab === 'email_automation' && <EmailAutomation />}
          {activeTab === 'feedback' && (settings?.feedbackEnabled !== false ? <StudentFeedback /> : <Dashboard />)}
          {activeTab === 'admin_panel' && (isAdminOrSuperAdmin ? <AdminPanel /> : <Dashboard />)}
          {activeTab === 'settings' && <SettingsManager />}
        </Suspense>
      </main>

      {/* Footer - Slim */}
      <footer className="relative z-10 py-3 text-center text-xs text-slate-500 border-t border-slate-200/80 mt-6 bg-white/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-1.5">
          <span className="font-medium">&copy; {new Date().getFullYear()} {settings?.name || 'Convosis Technologies Private Limited'} • {settings?.subname || 'IT Academy & Skill Training'}</span>
          <span className="text-[11px] text-cyan-800 font-semibold">{settings?.footerText || 'Minimal Light Edition'}</span>
        </div>
      </footer>

      {/* Interactive Global Modals (mounted on demand to avoid wasted background re-renders) */}
      <Suspense fallback={null}>
        {isAdmissionModalOpen && <NewAdmissionModal />}
        {isPaymentModalOpen && <PaymentModal />}
        {isReceiptModalOpen && <ReceiptModal />}
        {isInvoiceModalOpen && <RetainerInvoiceModal />}
        {isFeeAdjustmentModalOpen && <FeeAdjustmentModal />}
        {isComposeEmailOpen && <ComposeEmailModal />}
        {isAuthModalOpen && <AuthModal />}
      </Suspense>
      <ToastContainer />

    </div>
  );
}
