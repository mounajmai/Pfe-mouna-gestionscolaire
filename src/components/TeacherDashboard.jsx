import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { BookOpen, Upload, FileText } from 'lucide-react';

const TeacherDashboard = () => {
  const { user, getTeacherSubjects } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    try {
      setLoading(true);
      // Correction: Appel direct sans .data
      const subjectsData = await getTeacherSubjects();
      setSubjects(subjectsData || []);
    } catch (err) {
      setError('Erreur lors du chargement des matières: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateQuiz = (subjectId) => {
    console.log("Création quiz pour matière:", subjectId);
    // window.location.href = `/create-quiz/${subjectId}`;
  };

  const handleUploadPDF = (subjectId) => {
    console.log("Upload PDF pour matière:", subjectId);
    // window.location.href = `/upload-pdf/${subjectId}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Chargement de vos matières...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Bonjour, {user?.name}
        </h1>
        <p className="text-muted-foreground">
          Gestion de vos matières et ressources pédagogiques
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="bg-blue-50 border-blue-100">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Créer un nouveau quiz</CardTitle>
              <CardDescription>
                Concevez une évaluation pour vos étudiants
              </CardDescription>
            </div>
            <FileText className="h-8 w-8 text-blue-500" />
          </CardHeader>
          <CardContent>
            <Button 
              variant="default"
              className="w-full"
              onClick={() => handleCreateQuiz()}
            >
              Créer un Quiz
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-100">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Uploader un document</CardTitle>
              <CardDescription>
                Partagez des supports de cours avec vos étudiants
              </CardDescription>
            </div>
            <Upload className="h-8 w-8 text-green-500" />
          </CardHeader>
          <CardContent>
            <Button 
              variant="default"
              className="w-full bg-green-600 hover:bg-green-700"
              onClick={() => handleUploadPDF()}
            >
              Uploader un PDF
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Mes Matières Assignées</CardTitle>
          <CardDescription>
            Liste de vos matières avec options de gestion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {subjects.length > 0 ? (
              subjects.map((subject, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <BookOpen className="h-5 w-5 text-primary" />
                      <div>
                        <h3 className="font-semibold text-lg">{subject.name}</h3>
                        <p className="text-sm text-muted-foreground">{subject.code} | {subject.class}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline"
                      onClick={() => handleCreateQuiz(subject.id)}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      Créer Quiz
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => handleUploadPDF(subject.id)}
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Upload PDF
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-4 text-lg font-medium">Aucune matière assignée</h3>
                <p className="text-muted-foreground mt-2">
                  Contactez l'administration pour vous assigner des matières
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TeacherDashboard;