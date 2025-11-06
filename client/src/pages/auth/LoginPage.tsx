import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';
import { Button } from '@components/ui/button';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@components/ui/card';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, loginAsGuest } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGuestLogin = () => {
    loginAsGuest();
    navigate('/jobs');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-3 text-center">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-md">
              <i className="fas fa-briefcase text-white text-2xl"></i>
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-gray-900">Career Portal</CardTitle>
          <CardDescription className="text-base">
            {isAdmin
              ? 'Admin login to manage job postings and applications'
              : 'Browse and apply for job opportunities'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Role Selection */}
          <div className="grid grid-cols-2 gap-4">
            <Button
              type="button"
              variant={!isAdmin ? 'default' : 'outline'}
              onClick={() => setIsAdmin(false)}
              className="flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow"
            >
              <i className="fas fa-user"></i>
              Job Seeker
            </Button>
            <Button
              type="button"
              variant={isAdmin ? 'default' : 'outline'}
              onClick={() => setIsAdmin(true)}
              className="flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow"
            >
              <i className="fas fa-user-shield"></i>
              Admin
            </Button>
          </div>

          {isAdmin ? (
            /* Admin Login Form */
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <i className="fas fa-envelope text-gray-600"></i>
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <i className="fas fa-lock text-gray-600"></i>
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full shadow-md hover:shadow-lg transition-shadow flex items-center justify-center gap-2" disabled={loading}>
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Logging in...
                  </>
                ) : (
                  <>
                    <i className="fas fa-sign-in-alt"></i>
                    Login as Admin
                  </>
                )}
              </Button>
            </form>
          ) : (
            /* Guest/User Access */
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800 text-center flex items-center justify-center gap-2">
                  <i className="fas fa-info-circle"></i>
                  No registration required! Start browsing and applying for jobs right away.
                </p>
              </div>
              <Button type="button" onClick={handleGuestLogin} className="w-full shadow-md hover:shadow-lg transition-shadow flex items-center justify-center gap-2">
                <i className="fas fa-arrow-right"></i>
                Continue as Job Seeker
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
