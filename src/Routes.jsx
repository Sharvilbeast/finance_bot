import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserLogin from './pages/user-login';
import FinancialCalculatorsHub from './pages/financial-calculators-hub';
import MainChatInterface from './pages/main-chat-interface';
import UserProfileSettings from './pages/user-profile-settings';
import UserRegistration from './pages/user-registration';
import ConversationHistory from './pages/conversation-history';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ConversationHistory />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/financial-calculators-hub" element={<FinancialCalculatorsHub />} />
        <Route path="/main-chat-interface" element={<MainChatInterface />} />
        <Route path="/user-profile-settings" element={<UserProfileSettings />} />
        <Route path="/user-registration" element={<UserRegistration />} />
        <Route path="/conversation-history" element={<ConversationHistory />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
