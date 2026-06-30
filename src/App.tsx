/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { UserProfile } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import IssuanceWizard from './components/IssuanceWizard';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'issuance_wizard'>('dashboard');
  const [preselectedProductId, setPreselectedProductId] = useState<string>('pti-care-elite');

  const handleLoginSuccess = (profile: UserProfile) => {
    setCurrentUser(profile);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('dashboard');
  };

  const startIssuanceFlow = (productId?: string) => {
    if (productId === 'pti-travel') {
      setPreselectedProductId('du-lich-doanh-nghiep');
    } else if (productId === 'pti-accident') {
      setPreselectedProductId('tai-nan-con-nguoi');
    } else {
      setPreselectedProductId('pti-care-elite');
    }
    setCurrentView('issuance_wizard');
  };

  const backToDashboard = () => {
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 antialiased text-slate-800">
      {!currentUser ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : currentView === 'dashboard' ? (
        <Dashboard 
          user={currentUser} 
          onLogout={handleLogout} 
          onStartIssuance={startIssuanceFlow} 
        />
      ) : (
        <IssuanceWizard 
          user={currentUser} 
          onBackToHome={backToDashboard} 
          initialProductId={preselectedProductId}
        />
      )}
    </div>
  );
}
