import { useState } from 'react';
import { AdminLayout } from '../components/admin/AdminLayout';
import { Dashboard } from '../components/admin/Dashboard';
import { BooksManager } from '../components/admin/BooksManager';
import { StoriesManager } from '../components/admin/StoriesManager';
import { ProductsManager } from '../components/admin/ProductsManager';
import { CodesManager } from '../components/admin/CodesManager';
import { MembersManager } from '../components/admin/MembersManager';
import { Settings } from '../components/admin/Settings';
import { AnalyticsManager } from '../components/admin/AnalyticsManager';
import { MarketingManager } from '../components/admin/MarketingManager';
import { SEOManager } from '../components/admin/SEOManager';
import { OffersManager } from '../components/admin/OffersManager';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'analytics':
        return <AnalyticsManager />;
      case 'marketing':
        return <MarketingManager />;
      case 'seo':
        return <SEOManager />;
      case 'books':
        return <BooksManager />;
      case 'stories':
        return <StoriesManager />;
      case 'products':
        return <ProductsManager />;
      case 'offers':
        return <OffersManager />;
      case 'codes':
        return <CodesManager />;
      case 'members':
        return <MembersManager />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AdminLayout>
  );
}