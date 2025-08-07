import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Users, GraduationCap, BookOpen, BarChart, Loader, Bookmark, Calendar, BookText } from 'lucide-react';

const Dashboard = () => {
  const { getDashboardStats } = useAuth();
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardStats();
  }, []);

  const loadDashboardStats = async () => {
    try {
      setLoading(true);
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      setError('Erreur lors du chargement des statistiques: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <Loader className="h-10 w-10 text-emerald-600 animate-spin" />
        <div className="text-lg font-medium text-emerald-700">Chargement du tableau de bord...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* En-tête avec gradient */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 rounded-2xl text-white">
        <div className="flex items-center gap-4">
          <BarChart className="h-10 w-10" />
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Tableau de bord</h1>
            <p className="opacity-90 mt-1">
              Vue d'ensemble du système de gestion scolaire
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-2">
          <Bookmark className="h-5 w-5" />
          <div>{error}</div>
        </div>
      )}

      {/* Statistiques principales */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-amber-50 to-orange-50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium text-amber-800">Total Enseignants</CardTitle>
            <div className="p-3 rounded-full bg-amber-100">
              <Users className="h-6 w-6 text-amber-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-amber-700">{stats.teachers?.total || 0}</div>
            <div className="flex items-center gap-2 mt-3">
              <Calendar className="h-4 w-4 text-amber-600" />
              <p className="text-sm text-amber-600">
                Enseignants dans le système
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-emerald-50 to-teal-50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium text-emerald-800">Total Étudiants</CardTitle>
            <div className="p-3 rounded-full bg-emerald-100">
              <GraduationCap className="h-6 w-6 text-emerald-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-emerald-700">{stats.students?.total || 0}</div>
            <div className="flex items-center gap-2 mt-3">
              <Calendar className="h-4 w-4 text-emerald-600" />
              <p className="text-sm text-emerald-600">
                Étudiants inscrits
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-0 bg-gradient-to-br from-violet-50 to-purple-50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium text-violet-800">Total Matières</CardTitle>
            <div className="p-3 rounded-full bg-violet-100">
              <BookOpen className="h-6 w-6 text-violet-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-violet-700">{stats.subjects?.total || 0}</div>
            <div className="flex items-center gap-2 mt-3">
              <Calendar className="h-4 w-4 text-violet-600" />
              <p className="text-sm text-violet-600">
                Matières et sous-matières
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Message de bienvenue avec illustration */}
      <Card className="border-0 bg-gradient-to-br from-sky-50 to-indigo-50">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-2xl text-sky-800">Bienvenue dans le système de gestion scolaire</CardTitle>
            <CardDescription className="mt-2 text-sky-700 max-w-2xl">
              Utilisez le menu de navigation pour accéder aux différentes fonctionnalités : 
              gestion des enseignants, des étudiants, des matières et création de quiz.
            </CardDescription>
          </div>
          <div className="p-3 rounded-full bg-sky-100">
            <BookText className="h-8 w-8 text-sky-600" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3 mt-4">
            <div className="bg-white px-4 py-2 rounded-full text-sm font-medium text-sky-700 border border-sky-200">
              Gestion des enseignants
            </div>
            <div className="bg-white px-4 py-2 rounded-full text-sm font-medium text-sky-700 border border-sky-200">
              Inscription des étudiants
            </div>
            <div className="bg-white px-4 py-2 rounded-full text-sm font-medium text-sky-700 border border-sky-200">
              Création de quiz
            </div>
            <div className="bg-white px-4 py-2 rounded-full text-sm font-medium text-sky-700 border border-sky-200">
              Suivi des résultats
            </div>
          </div>
        </CardContent>
      </Card>

      
    </div>
  );
};

export default Dashboard;