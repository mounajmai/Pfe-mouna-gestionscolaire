import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  GraduationCap, 
  User, 
  BookOpen, 
  UserPlus, 
  Loader2, 
  Mail, 
  Key, 
  AlertCircle,
  Lock,
  School,
  Shield
} from 'lucide-react';
import StudentRegister from './StudentRegister';

const Login = () => {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showRegister, setShowRegister] = useState(false);
  const [activeTab, setActiveTab] = useState('admin');
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await login(formData.email, formData.password, activeTab);
      
      if (!result.success) {
        setError(result.error);
      }
    } catch (err) {
      setError('Une erreur est survenue lors de la connexion');
    }

    setLoading(false);
  };

  const handleTabChange = (value) => {
    setActiveTab(value);
    setError('');
    setFormData({ email: '', password: '' });
  };

  const getPlaceholderData = () => {
    switch (activeTab) {
      case 'admin':
        return { email: 'admin@school.com', password: 'admin123' };
      case 'teacher':
        return { email: 'jean.martin@school.com', password: 'teacher123' };
      case 'student':
        return { email: 'alice.dupont@student.com', password: 'alice2024' };
      default:
        return { email: '', password: '' };
    }
  };

  const placeholders = getPlaceholderData();

  if (showRegister) {
    return <StudentRegister onBackToLogin={() => setShowRegister(false)} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-indigo-50 to-purple-100">
      {/* Dynamic Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-10 -left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-20 -right-20 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        <div className="absolute -bottom-10 right-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-6000"></div>
      
        {/* Additional floating elements */}
        <div className="absolute top-[30%] left-[25%] w-[280px] h-[280px] bg-pink-200 rounded-full mix-blend-multiply filter blur-[90px] opacity-30 animate-float animation-delay-3000"></div>
        <div className="absolute bottom-[25%] right-[25%] w-[360px] h-[360px] bg-cyan-200 rounded-full mix-blend-multiply filter blur-[130px] opacity-30 animate-float animation-delay-5000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-4">
        <div className="text-center mb-8">
          <div className="mx-auto bg-gradient-to-br from-blue-600 to-purple-600 p-3 rounded-2xl w-16 h-16 flex items-center justify-center shadow-lg">
            <School className="h-8 w-8 text-white" />
          </div>
          <h2 className="mt-6 text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            Système de Gestion Scolaire
          </h2>
          <p className="mt-3 text-gray-600 font-medium">
            Connectez-vous à votre compte
          </p>
        </div>

        <Card className="bg-white/90 backdrop-blur-md border border-white/50 shadow-xl rounded-2xl overflow-hidden">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Lock className="text-blue-500" />
                Connexion
              </CardTitle>
              <div className={`w-3 h-3 rounded-full ${
                loading ? 'bg-yellow-400 animate-pulse' : 
                error ? 'bg-red-500' : 'bg-green-500'
              }`}></div>
            </div>
            <CardDescription className="text-gray-600 mt-2">
              Choisissez votre profil et accédez à votre espace
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={handleTabChange}>
              <TabsList className="grid w-full grid-cols-3 bg-gray-100 p-1 rounded-lg">
                <TabsTrigger 
                  value="admin" 
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm py-2 rounded-md transition-all flex items-center gap-1"
                >
                  <Shield className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-medium">Admin</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="teacher" 
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm py-2 rounded-md transition-all flex items-center gap-1"
                >
                  <BookOpen className="h-4 w-4 text-purple-600" />
                  <span className="text-xs font-medium">Enseignant</span>
                </TabsTrigger>
                <TabsTrigger 
                  value="student" 
                  className="data-[state=active]:bg-white data-[state=active]:shadow-sm py-2 rounded-md transition-all flex items-center gap-1"
                >
                  <GraduationCap className="h-4 w-4 text-green-600" />
                  <span className="text-xs font-medium">Étudiant</span>
                </TabsTrigger>
              </TabsList>

              <div className="mt-6">
                {error && (
                  <Alert variant="destructive" className="mb-4">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{error}</AlertDescription>
                    </div>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700 flex items-center gap-2">
                      <Mail className="h-4 w-4 text-blue-500" />
                      Email
                    </Label>
                    <div className="relative">
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        
                        className="py-2 px-4 pl-10 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-gray-700 flex items-center gap-2">
                      <Key className="h-4 w-4 text-blue-500" />
                      Mot de passe
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                    
                        className="py-2 px-4 pl-10 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                      <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium shadow-md transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Connexion...
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" />
                        Se connecter
                      </>
                    )}
                  </Button>
                </form>

                {/* Bouton d'inscription pour les étudiants */}
                {activeTab === 'student' && (
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <Button 
                      variant="outline" 
                      onClick={() => setShowRegister(true)}
                      className="w-full py-2 rounded-lg border-gray-300 hover:bg-gray-50 font-medium transition-all flex items-center justify-center gap-2"
                    >
                      <UserPlus className="h-4 w-4 text-blue-600" />
                      Créer un compte étudiant
                    </Button>
                  </div>
                )}
              </div>
            </Tabs>
          </CardContent>
        </Card>
        
        <div className="mt-6 text-center text-sm text-gray-600 flex items-center justify-center gap-1">
          <Shield className="h-4 w-4 text-blue-500" />
          <p>© 2025 Système de Gestion Scolaire. Tous droits réservés.</p>
        </div>
      </div>

      {/* Enhanced animation styles */}
      <style jsx="true">{`
  @keyframes float {
    0%, 100% {
      transform: translate(0, 0) rotate(0deg);
    }
    20% {
      transform: translate(20px, -20px) rotate(5deg);
    }
    40% {
      transform: translate(-15px, 25px) rotate(-5deg);
    }
    60% {
      transform: translate(25px, 15px) rotate(3deg);
    }
    80% {
      transform: translate(-20px, -15px) rotate(-3deg);
    }
  }
  .animate-float {
    animation: float 12s ease-in-out infinite;
  }
  .animation-delay-2000 {
    animation-delay: 2s;
  }
  .animation-delay-3000 {
    animation-delay: 3s;
  }
  .animation-delay-4000 {
    animation-delay: 4s;
  }
  .animation-delay-5000 {
    animation-delay: 5s;
  }
  .animation-delay-6000 {
    animation-delay: 6s;
  }
`}</style>
    </div>
  );
};

export default Login;