// src/components/auth/LoginForm.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
// import { GoogleAuthProvider, FacebookAuthProvider, signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { useAuth } from "@/hooks/use-auth"; // Use the provider's auth hook
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Chrome, Facebook, Mail, Zap, Loader2 } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuth(); // Get login function from the bypass-ready provider
  const { toast } = useToast();
  const [email, setEmail] = useState("dev@cognos.app");
  const [password, setPassword] = useState("password");
  const [isLoading, setIsLoading] = useState<null | 'google' | 'facebook' | 'email'>(null);
  const [isLoginMode, setIsLoginMode] = useState(true);

  const handleBypassLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({ title: "Email Required", description: "Please enter an email to proceed.", variant: "destructive" });
      return;
    }
    setIsLoading('email');
    
    // Bypass logic: log in with a mock user
    login({ email, displayName: 'Dev User' });

    toast({ title: "Bypass Login Successful", description: "Welcome, Dev User!" });
    
    // No need to set loading to null, as AuthGate will redirect
  };

  return (
    <div 
      className="relative flex min-h-screen items-center justify-center p-4 overflow-hidden"
      style={{
        backgroundImage: 'linear-gradient(to bottom right, hsl(var(--background)), hsl(var(--accent) / 0.2))'
      }}
    >
        <div
            className="absolute inset-0 z-0 opacity-10"
            style={{
                backgroundImage: 'url(https://storage.googleapis.com/project-spark-previews/doodle-background.svg)',
                backgroundRepeat: 'repeat',
                backgroundSize: '400px',
                filter: 'blur(3px)',
            }}
        />
      <Card className="w-full max-w-md shadow-2xl z-10 bg-card/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="inline-flex items-center justify-center mb-4">
            <Zap className="h-12 w-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-bold">{APP_NAME}</CardTitle>
          <CardDescription>Your daily companion for mind and soul.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Button 
              variant="outline" 
              className="w-full py-6 text-base" 
              type="button"
              disabled={true}
              title="Disabled for demo"
            >
              <Chrome className="mr-2 h-5 w-5" />
              Continue with Google
            </Button>
            <Button 
              variant="outline" 
              className="w-full py-6 text-base" 
              type="button"
              disabled={true}
              title="Disabled for demo"
            >
              <Facebook className="mr-2 h-5 w-5" />
              Continue with Facebook
            </Button>
          </div>
          
          <div className="relative my-6">
            <Separator />
            <div className="absolute inset-0 flex items-center">
              <span className="mx-auto bg-card/80 backdrop-blur-sm px-2 text-sm text-muted-foreground">
                Or continue with email
              </span>
            </div>
          </div>

          <form onSubmit={handleBypassLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="py-6"
                disabled={!!isLoading}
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
                className="py-6"
                disabled={!!isLoading}
              />
            </div>
            <Button type="submit" className="w-full py-6 text-base font-semibold" disabled={!!isLoading}>
              {isLoading === 'email' ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Mail className="mr-2 h-5 w-5" />}
              {isLoginMode ? 'Login with Email' : 'Sign Up with Email'}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex-col text-center text-sm text-muted-foreground">
           <Button variant="link" onClick={() => setIsLoginMode(!isLoginMode)} className="mb-2" disabled>
            {isLoginMode ? "Don't have an account? Sign Up" : "Already have an account? Login"}
          </Button>
          <p>
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}