import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { BookOpen, Users, TrendingUp, Calendar, GraduationCap, User, Award } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const StudentDashboard = () => {
  const { user, getStudentDashboardStats, getStudentSubjects } = useAuth();
  const [stats, setStats] = useState({});
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [statsData, subjectsData] = await Promise.all([
        getStudentDashboardStats(),
        getStudentSubjects()
      ]);
      setStats(statsData);
      setSubjects(subjectsData.data || []);
    } catch (err) {
      setError('Erreur lors du chargement des données: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Données pour les graphiques
  const subjectCoefficientsData = subjects.map(subject => ({
    name: subject.name,
    coefficient: subject.coefficient || 1,
    teacher: subject.teacher?.name || 'Non assigné'
  }));

  const subjectDistributionData = subjects.map((subject, index) => ({
    name: subject.name,
    value: subject.coefficient || 1,
    color: getSubjectColor(index)
  }));

  function getSubjectColor(index) {
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#84cc16'];
    return colors[index % colors.length];
  }

  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return null;
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const totalCoefficients = subjects.reduce((sum, subject) => sum + (subject.coefficient || 0), 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Chargement de votre tableau de bord...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête personnalisé */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Bonjour, {user?.name?.split(' ')[0] || user?.name}
        </h1>
        <p className="text-muted-foreground">
          Voici un aperçu de votre scolarité et de vos matières
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Informations personnelles */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardHeader>
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-purple-600" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-xl">{user?.name}</CardTitle>
              <CardDescription className="text-lg">{user?.email}</CardDescription>
              <div className="flex items-center gap-4 mt-2">
                <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                  <GraduationCap className="mr-1 h-3 w-3" />
                  {user?.class || 'Classe non définie'}
                </Badge>
                {user?.dateOfBirth && (
                  <Badge variant="outline">
                    <Calendar className="mr-1 h-3 w-3" />
                    {calculateAge(user.dateOfBirth)} ans
                  </Badge>
                )}
                <Badge variant={user?.status === 'active' ? 'default' : 'secondary'}>
                  {user?.status === 'active' ? 'Actif' : 'Inactif'}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Statistiques principales */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mes Matières</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subjects.length}</div>
            <p className="text-xs text-muted-foreground">
              Matières suivies
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Coefficients</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCoefficients}</div>
            <p className="text-xs text-muted-foreground">
              Somme des coefficients
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ma Classe</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user?.class || 'N/A'}</div>
            <p className="text-xs text-muted-foreground">
              Niveau d'études
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enseignants</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(subjects.map(s => s.teacher?.name).filter(Boolean)).size}
            </div>
            <p className="text-xs text-muted-foreground">
              Professeurs différents
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Mes matières */}
      <Card>
        <CardHeader>
          <CardTitle>Mes Matières</CardTitle>
          <CardDescription>
            Liste de vos matières avec les enseignants et coefficients
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {subjects.length > 0 ? (
              subjects.map((subject, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getSubjectColor(index) }}></div>
                      <div>
                        <h3 className="font-semibold">{subject.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {subject.teacher?.name || 'Enseignant non assigné'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">
                      Coeff. {subject.coefficient}
                    </Badge>
                    <Badge variant={subject.status === 'active' ? 'default' : 'secondary'}>
                      {subject.status === 'active' ? 'Actif' : 'Inactif'}
                    </Badge>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">
                Aucune matière assignée à votre classe
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Graphiques */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Coefficients par matière */}
        {subjectCoefficientsData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Coefficients par matière</CardTitle>
              <CardDescription>
                Importance de chaque matière dans votre cursus
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjectCoefficientsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="name" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name, props) => [
                      value,
                      'Coefficient',
                      `Enseignant: ${props.payload.teacher}`
                    ]}
                  />
                  <Legend />
                  <Bar dataKey="coefficient" fill="#8b5cf6" name="Coefficient" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Répartition des coefficients */}
        {subjectDistributionData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Répartition des coefficients</CardTitle>
              <CardDescription>
                Distribution des coefficients par matière
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={subjectDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {subjectDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Mes enseignants */}
      <Card>
        <CardHeader>
          <CardTitle>Mes Enseignants</CardTitle>
          <CardDescription>
            Liste de vos professeurs par matière
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            {subjects
              .filter(subject => subject.teacher?.name)
              .map((subject, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium">{subject.teacher.name}</p>
                      <p className="text-sm text-muted-foreground">{subject.name}</p>
                    </div>
                  </div>
                  <Badge variant="outline">
                    Coeff. {subject.coefficient}
                  </Badge>
                </div>
              ))}
            {subjects.filter(subject => subject.teacher?.name).length === 0 && (
              <p className="text-center text-muted-foreground py-8 col-span-2">
                Aucun enseignant assigné
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Informations de contact */}
      <Card>
        <CardHeader>
          <CardTitle>Mes Informations</CardTitle>
          <CardDescription>
            Vos informations personnelles et de contact
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Nom complet</p>
              <p className="text-lg">{user?.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <p className="text-lg">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Téléphone</p>
              <p className="text-lg">{user?.phone || 'Non renseigné'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Date de naissance</p>
              <p className="text-lg">
                {user?.dateOfBirth 
                  ? new Date(user.dateOfBirth).toLocaleDateString('fr-FR')
                  : 'Non renseignée'
                }
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentDashboard;

