import React, { useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Layout from './components/Layout';
import TeacherLayout from './components/TeacherLayout';
import StudentLayout from './components/StudentLayout';
import Dashboard from './components/Dashboard';
import TeacherDashboard from './components/TeacherDashboard';
import StudentDashboard from './components/StudentDashboard';
import Teachers from './components/Teachers';
import Students from './components/Students';
import Subjects from './components/Subjects';
import AdminProfile from './components/AdminProfile';
import StudentProfile from './components/StudentProfile';
import './App.css';

function App() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  // Rendu pour les administrateurs
  if (user.role === 'admin') {
    const renderContent = () => {
      switch (currentPage) {
        case 'dashboard':
          return <Dashboard />;
        case 'teachers':
          return <Teachers />;
        case 'students':
          return <Students />;
        case 'subjects':
          return <Subjects />;
        case 'profile':
          return <AdminProfile />;
        default:
          return <Dashboard />;
      }
    };

    return (
      <Layout currentPage={currentPage} setCurrentPage={setCurrentPage}>
        {renderContent()}
      </Layout>
    );
  }

  // Rendu pour les enseignants
  if (user.role === 'teacher') {
    const renderTeacherContent = () => {
      switch (currentPage) {
        case 'dashboard':
          return <TeacherDashboard />;
        case 'subjects':
          return <TeacherDashboard />; // Pour l'instant, même composant
        case 'profile':
          return <AdminProfile />; // Réutilisation du composant profil admin
        default:
          return <TeacherDashboard />;
      }
    };

    return (
      <TeacherLayout currentPage={currentPage} setCurrentPage={setCurrentPage}>
        {renderTeacherContent()}
      </TeacherLayout>
    );
  }

  // Rendu pour les étudiants
  if (user.role === 'student') {
    const renderStudentContent = () => {
      switch (currentPage) {
        case 'dashboard':
          return <StudentDashboard />;
        case 'subjects':
          return <StudentDashboard />; // Pour l'instant, même composant
        case 'profile':
          return <StudentProfile />;
        default:
          return <StudentDashboard />;
      }
    };

    return (
      <StudentLayout currentPage={currentPage} setCurrentPage={setCurrentPage}>
        {renderStudentContent()}
      </StudentLayout>
    );
  }

  // Fallback
  return <Login />;
}

export default App;

