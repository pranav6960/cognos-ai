// src/components/auth/LoginForm.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GoogleAuthProvider, FacebookAuthProvider, signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { useAuth as useFirebaseAuth } from "@/lib/firebase/provider"; // Use the provider's auth hook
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
  const auth = useFirebaseAuth(); // Get auth from the provider
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState<null | 'google' | 'facebook' | 'email'>(null);
  const [isLoginMode, setIsLoginMode] = useState(true);

  const handleOAuthLogin = async (providerName: 'google' | 'facebook') => {
    if (!auth) {
        toast({ title: "Authentication service is not ready.", description: "Please wait a moment and try again.", variant: "destructive" });
        return;
    }
    setIsLoading(providerName);
    const provider = providerName === 'google' 
      ? new GoogleAuthProvider() 
      : new FacebookAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      console.log("Logged in user:", result.user.displayName);
      router.push("/modules");
    } catch (error: any) {
      console.error(`Error with ${providerName} login:`, error);
      toast({
        title: "Authentication Failed",
        description: error.message || `Could not sign in with ${providerName}. Please try again.`,
        variant: "destructive",
      });
    } finally {
      setIsLoading(null);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) {
        toast({ title: "Authentication service is not ready.", description: "Please wait a moment and try again.", variant: "destructive" });
        return;
    }
    if (!email || !password) {
        toast({ title: "Missing Fields", description: "Please enter both email and password.", variant: "destructive" });
        return;
    }
    setIsLoading('email');
    try {
        if (isLoginMode) {
            await signInWithEmailAndPassword(auth, email, password);
        } else {
            await createUserWithEmailAndPassword(auth, email, password);
        }
        // Success will be handled by the AuthProvider's onIdTokenChanged listener
        router.push('/modules');
    } catch (error: any) {
      console.error(`Error with email/password auth:`, error);
      let description = "An unexpected error occurred.";
      if (error.code === 'auth/user-not-found') {
        description = "No account found with this email. Try signing up instead.";
      } else if (error.code === 'auth/wrong-password') {
        description = "Incorrect password. Please try again.";
      } else if (error.code === 'auth/email-already-in-use') {
        description = "An account already exists with this email. Try logging in instead.";
      } else if (error.code === 'auth/weak-password') {
        description = "The password must be at least 6 characters long.";
      }
      toast({
        title: isLoginMode ? "Login Failed" : "Sign Up Failed",
        description: description,
        variant: "destructive",
      });
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-accent/20 p-4">
      <Card className="w-full max-w-md shadow-2xl">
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
              onClick={() => handleOAuthLogin("google")}
              type="button"
              disabled={!!isLoading || !auth}
            >
              {isLoading === 'google' ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Chrome className="mr-2 h-5 w-5" />}
              Continue with Google
            </Button>
            <Button 
              variant="outline" 
              className="w-full py-6 text-base" 
              onClick={() => handleOAuthLogin("facebook")}
              type="button"
              disabled={!!isLoading || !auth}
            >
              {isLoading === 'facebook' ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Facebook className="mr-2 h-5 w-5" />}
              Continue with Facebook
            </Button>
          </div>
          
          <div className="relative my-6">
            <Separator />
            <div className="absolute inset-0 flex items-center">
              <span className="mx-auto bg-card px-2 text-sm text-muted-foreground">
                Or continue with email
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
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
                disabled={!!isLoading || !auth}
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
                disabled={!!isLoading || !auth}
              />
            </div>
            <Button type="submit" className="w-full py-6 text-base font-semibold" disabled={!!isLoading || !auth}>
              {isLoading === 'email' ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Mail className="mr-2 h-5 w-5" />}
              {isLoginMode ? 'Login with Email' : 'Sign Up with Email'}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex-col text-center text-sm text-muted-foreground">
          <Button variant="link" onClick={() => setIsLoginMode(!isLoginMode)} className="mb-2" disabled={!auth}>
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
