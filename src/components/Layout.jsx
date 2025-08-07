import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { 
  GraduationCap, 
  Users, 
  UserCheck, 
  BookOpen, 
  BarChart3, 
  LogOut,
  Menu,
  Settings,
  User,
  Bell,
  HelpCircle,
  Home
} from 'lucide-react';
import { useState } from 'react';

const Layout = ({ children, currentPage, setCurrentPage }) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: BarChart3 },
    { id: 'teachers', label: 'Enseignants', icon: UserCheck },
    { id: 'students', label: 'Étudiants', icon: Users },
    { id: 'subjects', label: 'Matières', icon: BookOpen },
    { id: 'profile', label: 'Profil Admin', icon: User },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-amber-50">
      {/* Floating background elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[15%] left-[10%] w-[200px] h-[200px] bg-emerald-100 rounded-full mix-blend-multiply filter blur-[80px] opacity-30 animate-float"></div>
        <div className="absolute top-[25%] right-[15%] w-[250px] h-[250px] bg-amber-100 rounded-full mix-blend-multiply filter blur-[90px] opacity-30 animate-float animation-delay-2000"></div>
        <div className="absolute bottom-[10%] left-[20%] w-[300px] h-[300px] bg-teal-100 rounded-full mix-blend-multiply filter blur-[100px] opacity-30 animate-float animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 shadow-lg">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-white hover:bg-white/10"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-white" />
              <h1 className="text-xl font-bold text-white">Gestion Scolaire</h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            
            
            <Button 
              variant="ghost" 
              className="text-white hover:bg-white/10 p-2"
              onClick={() => setCurrentPage('dashboard')}
            >
              <Home className="h-5 w-5" />
              <span className="sr-only">Accueil</span>
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full hover:bg-white/10">
                  <Avatar className="h-8 w-8 border border-white/30">
                    {user?.avatar ? (
                      <AvatarImage src={user.avatar} alt={user.name} />
                    ) : (
                      <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white">
                        {user?.name?.charAt(0) || 'A'}
                      </AvatarFallback>
                    )}
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 border-0 shadow-xl rounded-xl bg-white" align="end" forceMount>
                <div className="flex items-center justify-start gap-3 p-3 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-t-lg">
                  <Avatar className="h-10 w-10 border border-emerald-200">
                    {user?.avatar ? (
                      <AvatarImage src={user.avatar} alt={user.name} />
                    ) : (
                      <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white">
                        {user?.name?.charAt(0) || 'A'}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium text-gray-900">{user?.name}</p>
                    <p className="w-[140px] truncate text-sm text-gray-600">
                      {user?.email}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator className="bg-gray-200" />
                <DropdownMenuItem 
                  onClick={() => setCurrentPage('profile')}
                  className="cursor-pointer focus:bg-emerald-50 focus:text-emerald-600"
                >
                  <User className="mr-2 h-4 w-4 text-gray-600" />
                  <span className="text-gray-700">Mon Profil</span>
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => setCurrentPage('settings')}
                  className="cursor-pointer focus:bg-emerald-50 focus:text-emerald-600"
                >
                  <Settings className="mr-2 h-4 w-4 text-gray-600" />
                  <span className="text-gray-700">Paramètres</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-200" />
                <DropdownMenuItem 
                  onClick={logout}
                  className="cursor-pointer focus:bg-red-50 focus:text-red-600"
                >
                  <LogOut className="mr-2 h-4 w-4 text-gray-600" />
                  <span className="text-gray-700">Se déconnecter</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-white to-emerald-50 shadow-xl transform transition-transform duration-300 ease-in-out
          md:relative md:translate-x-0 md:shadow-lg
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex flex-col h-full pt-16 md:pt-0">
            <div className="px-5 py-6 border-b border-emerald-100">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-emerald-600" />
                Menu Admin
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Gestion du système scolaire
              </p>
            </div>
            
            <nav className="flex-1 px-3 py-6 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                
                return (
                  <Button
                    key={item.id}
                    variant={isActive ? "default" : "ghost"}
                    className={`w-full justify-start rounded-lg transition-all duration-200 ${
                      isActive 
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md hover:from-emerald-700 hover:to-teal-700' 
                        : 'text-gray-700 hover:bg-emerald-100'
                    }`}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setSidebarOpen(false);
                    }}
                  >
                    <Icon className={`mr-3 h-4 w-4 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
                    {item.label}
                  </Button>
                );
              })}
            </nav>
            
            <div className="px-4 py-6 mt-auto border-t border-emerald-100">
              <div className="flex flex-col gap-2">
                
                <div className="text-xs text-gray-500 text-center mt-2">
                  <p>© 2025 Gestion Scolaire</p>
                  
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Overlay pour mobile */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-30 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main content */}
        <main className="flex-1 p-6 md:p-8">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 overflow-hidden min-h-[80vh]">
            {children}
          </div>
        </main>
      </div>

      {/* Animation styles */}
<style jsx="true">{`
  @keyframes float {
    0%, 100% {
      transform: translate(0, 0) rotate(0deg);
    }
    20% {
      transform: translate(5px, -10px) rotate(2deg);
    }
    40% {
      transform: translate(-5px, 8px) rotate(-2deg);
    }
    60% {
      transform: translate(8px, 5px) rotate(1deg);
    }
    80% {
      transform: translate(-6px, -4px) rotate(-1deg);
    }
  }
  .animate-float {
    animation: float 10s ease-in-out infinite;
  }
  .animation-delay-2000 {
    animation-delay: 2s;
  }
  .animation-delay-4000 {
    animation-delay: 4s;
  }
`}</style>
    </div>
  );
};

export default Layout;