

import React, { useState } from 'react';
import { UserProfile, Gender, BodyType } from './types';
import LoginScreen from './components/LoginScreen';
import GenderSelection from './components/GenderSelection';
import BodyTypeSelection from './components/BodyTypeSelection';
import DetailsForm from './components/DetailsForm';
import Dashboard from './components/Dashboard';
import ResultsScreen from './components/ResultsScreen';
import { MoodStylist, ApprovalMode, RoastMode, CringeCheck, BudgetStylist, GlowUpPlan, SocialAnalyzer, SkincareCoach } from './components/ExtraFeatures';

type Screen = 'login' | 'gender' | 'bodyType' | 'details' | 'dashboard' | 'results' 
  | 'mood' | 'approval' | 'roast' | 'cringe' | 'budget' | 'glowup' | 'social' | 'skincare';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    gender: 'Unisex',
    bodyType: 'Average',
    height: '',
    weight: '',
    skinTone: undefined,
    hairColor: undefined,
    hairLength: undefined,
    eyeColor: undefined,
  });

  const handleLogin = (name: string) => {
    setUserProfile(prev => ({ ...prev, name }));
    setCurrentScreen('gender');
  };

  const handleGenderSelect = (gender: Gender) => {
    setUserProfile(prev => ({ ...prev, gender }));
    setCurrentScreen('bodyType');
  };

  const handleBodyTypeSelect = (bodyType: BodyType) => {
    setUserProfile(prev => ({ ...prev, bodyType }));
    setCurrentScreen('details');
  };

  const handleDetailsSubmit = (details: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...details }));
    setCurrentScreen('dashboard');
  };

  const handleBackToBodyType = () => {
    setCurrentScreen('bodyType');
  };

  const handleDashboardSelect = (feature: string) => {
    if (feature === 'full_report') setCurrentScreen('results');
    else if (feature === 'mood') setCurrentScreen('mood');
    else if (feature === 'approval') setCurrentScreen('approval');
    else if (feature === 'roast') setCurrentScreen('roast');
    else if (feature === 'cringe') setCurrentScreen('cringe');
    else if (feature === 'budget') setCurrentScreen('budget');
    else if (feature === 'glowup') setCurrentScreen('glowup');
    else if (feature === 'social') setCurrentScreen('social');
    else if (feature === 'skincare') setCurrentScreen('skincare');
  };

  const handleBackToDashboard = () => {
    setCurrentScreen('dashboard');
  };

  const handleEditProfile = () => {
    setCurrentScreen('gender');
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Aesthetic Pastel Background */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 bg-[#F9F9FF]">
        {/* Soft floating gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#C8A2FF]/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#A8F0D0]/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-[#FFB7A5]/20 rounded-full blur-[80px]" />
      </div>

      <main className="w-full">
        {currentScreen === 'login' && <LoginScreen onLogin={handleLogin} />}
        {currentScreen === 'gender' && <GenderSelection onSelect={handleGenderSelect} />}
        {currentScreen === 'bodyType' && <BodyTypeSelection gender={userProfile.gender} onSelect={handleBodyTypeSelect} />}
        {currentScreen === 'details' && (
          <DetailsForm 
            initialData={userProfile} 
            onSubmit={handleDetailsSubmit} 
            onBack={handleBackToBodyType} 
          />
        )}
        
        {currentScreen === 'dashboard' && (
          <Dashboard 
            profile={userProfile} 
            onSelectFeature={handleDashboardSelect} 
            onEditProfile={handleEditProfile} 
          />
        )}

        {/* Feature Screens */}
        {currentScreen === 'results' && <ResultsScreen profile={userProfile} onReset={handleBackToDashboard} />}
        {currentScreen === 'mood' && <MoodStylist profile={userProfile} onBack={handleBackToDashboard} />}
        {currentScreen === 'approval' && <ApprovalMode profile={userProfile} onBack={handleBackToDashboard} />}
        {currentScreen === 'roast' && <RoastMode profile={userProfile} onBack={handleBackToDashboard} />}
        {currentScreen === 'cringe' && <CringeCheck profile={userProfile} onBack={handleBackToDashboard} />}
        {currentScreen === 'budget' && <BudgetStylist profile={userProfile} onBack={handleBackToDashboard} />}
        {currentScreen === 'glowup' && <GlowUpPlan profile={userProfile} onBack={handleBackToDashboard} />}
        {currentScreen === 'social' && <SocialAnalyzer profile={userProfile} onBack={handleBackToDashboard} />}
        {currentScreen === 'skincare' && <SkincareCoach profile={userProfile} onBack={handleBackToDashboard} />}
      </main>
    </div>
  );
};

export default App;
