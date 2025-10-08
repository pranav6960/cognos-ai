// src/components/auth/LoginForm.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GoogleAuthProvider, FacebookAuthProvider, signInWithPopup } from "firebase/auth";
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
  const [isLoading, setIsLoading] = useState<null | 'google' | 'facebook'>(null);

  const handleOAuthLogin = async (providerName: 'google' | 'facebook') => {
    if (!auth) {
        toast({ title: "Authentication service is not ready.", variant: "destructive" });
        return;
    }
    setIsLoading(providerName);
    const provider = providerName === 'google' 
      ? new GoogleAuthProvider() 
      : new FacebookAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      // This will trigger the onIdTokenChanged listener in AuthProvider
      // and the AuthGate will handle the redirect.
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
  
  // Note: Email/Password login is not implemented in this version.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Feature Not Available",
      description: "Email and password login is not enabled. Please use Google or Facebook to sign in.",
      variant: "default",
    });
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
          <form onSubmit={handleSubmit} className="space-y-6">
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
                disabled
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
                disabled
              />
            </div>
            <Button type="submit" className="w-full py-6 text-base font-semibold" disabled>
              <Mail className="mr-2 h-5 w-5" /> Login with Email (Disabled)
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex-col text-center text-sm text-muted-foreground">
          <p>
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
