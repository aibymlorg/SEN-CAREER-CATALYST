
import React, { useState } from 'react';
import { UserRole } from './types';
import Layout from './components/Layout';
import DashboardFunding from './components/DashboardFunding';
import DashboardServiceProvider from './components/DashboardServiceProvider';
import DashboardSchool from './components/DashboardSchool';
import DashboardEmployer from './components/DashboardEmployer';
import DashboardResearcher from './components/DashboardResearcher';

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.SCHOOL);

  const renderDashboard = () => {
    switch (currentRole) {
      case UserRole.FUNDING_ORG:
        return <DashboardFunding />;
      case UserRole.SERVICE_PROVIDER:
        return <DashboardServiceProvider />;
      case UserRole.SCHOOL:
        return <DashboardSchool />;
      case UserRole.EMPLOYER:
        return <DashboardEmployer />;
      case UserRole.RESEARCHER:
        return <DashboardResearcher />;
      default:
        return <DashboardSchool />;
    }
  };

  return (
    <Layout currentRole={currentRole} onRoleChange={setCurrentRole}>
      {renderDashboard()}
    </Layout>
  );
};

export default App;
