import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@contexts/AuthContext';
import { Button } from '@components/ui/button';
import { Input } from '@components/ui/input';
import { Label } from '@components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@components/ui/card';
import { Briefcase, User } from 'lucide-react';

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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold">Career Portal</CardTitle>
          <CardDescription>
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
              className="flex items-center gap-2"
            >
              <User className="w-4 h-4" />
              Job Seeker
            </Button>
            <Button
              type="button"
              variant={isAdmin ? 'default' : 'outline'}
              onClick={() => setIsAdmin(true)}
              className="flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4" />
              Admin
            </Button>
          </div>

          {isAdmin ? (
            /* Admin Login Form */
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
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
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Logging in...' : 'Login as Admin'}
              </Button>
            </form>
          ) : (
            /* Guest/User Access */
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground text-center">
                No registration required! Start browsing and applying for jobs right away.
              </p>
              <Button type="button" onClick={handleGuestLogin} className="w-full">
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
