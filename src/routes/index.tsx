import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/dashboard-layout';

import { LandingPage } from '@/pages/landing';
import { LoginPage } from '@/pages/auth/login';
import { SignupPage } from '@/pages/auth/signup';
import { PasswordResetPage } from '@/pages/auth/password-reset';
import { EmailVerificationPage } from '@/pages/auth/email-verification';
import { DashboardOverviewPage } from '@/pages/dashboard/overview';
import { ProjectBoardPage } from '@/pages/dashboard/project-board';
import { DecisionLogPage } from '@/pages/dashboard/decision-log';
import { CreateDecisionPage } from '@/pages/dashboard/create-decision';
import { MessagesPage } from '@/pages/dashboard/messages';
import { FilesPage } from '@/pages/dashboard/files';
import { MeetingsPage } from '@/pages/dashboard/meetings';
import { TemplatesPage } from '@/pages/dashboard/templates';
import { ReportsPage } from '@/pages/dashboard/reports';
import { DashboardSettingsPage } from '@/pages/dashboard/settings';
import { UserProfilePage } from '@/pages/dashboard/profile';
import { BillingPage } from '@/pages/billing';
import { OrderHistoryPage } from '@/pages/billing/order-history';
import { CreateContentPage } from '@/pages/content/create';
import { EditContentPage } from '@/pages/content/edit';
import { AdminDashboardPage } from '@/pages/admin';
import { UserManagementPage } from '@/pages/admin/user-management';
import { PrivacyPolicyPage } from '@/pages/legal/privacy';
import { TermsPage } from '@/pages/legal/terms';
import { CookiePolicyPage } from '@/pages/legal/cookies';
import { NotFoundPage } from '@/pages/errors/404';
import { ServerErrorPage } from '@/pages/errors/500';
import { AboutPage } from '@/pages/about';
import { HelpPage } from '@/pages/help';

const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignupPage /> },
  { path: '/password-reset', element: <PasswordResetPage /> },
  { path: '/verify-email', element: <EmailVerificationPage /> },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardOverviewPage /> },
      { path: 'projects', element: <ProjectBoardPage /> },
      { path: 'decisions', element: <DecisionLogPage /> },
      { path: 'decisions/new', element: <CreateDecisionPage /> },
      { path: 'messages', element: <MessagesPage /> },
      { path: 'files', element: <FilesPage /> },
      { path: 'meetings', element: <MeetingsPage /> },
      { path: 'templates', element: <TemplatesPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'settings', element: <DashboardSettingsPage /> },
      { path: 'profile', element: <UserProfilePage /> },
    ],
  },
  { path: '/billing', element: <BillingPage /> },
  { path: '/billing/orders', element: <OrderHistoryPage /> },
  { path: '/content/new', element: <CreateContentPage /> },
  { path: '/content/:id/edit', element: <EditContentPage /> },
  { path: '/admin', element: <AdminDashboardPage /> },
  { path: '/admin/users', element: <UserManagementPage /> },
  { path: '/privacy', element: <PrivacyPolicyPage /> },
  { path: '/terms', element: <TermsPage /> },
  { path: '/cookies', element: <CookiePolicyPage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/help', element: <HelpPage /> },
  { path: '/404', element: <NotFoundPage /> },
  { path: '/500', element: <ServerErrorPage /> },
  { path: '*', element: <Navigate to="/404" replace /> },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
