"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);

  const isInternal = email.toLowerCase().endsWith("@solucien.co.ze") || email.toLowerCase().endsWith("@solucien.co.za");

  const setRoleCookie = () => {
    // Only apply admin role if it's an internal email and they checked the box
    const role = (isInternal && isAdmin) ? "ADMIN" : "MEMBER";
    document.cookie = `requested_role=${role}; path=/; max-age=300`;
  };

  const handleGoogleLogin = () => {
    setRoleCookie();
    signIn("google", { callbackUrl: "/dashboard" });
  };

  const handleGithubLogin = () => {
    setRoleCookie();
    signIn("github", { callbackUrl: "/dashboard" });
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setRoleCookie();
    await signIn("credentials", { email, password, callbackUrl: "/dashboard" });
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8 rounded-lg border border-border bg-panel p-8 shadow-sm">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Sign in to Nani DNS</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Manage your authoritative zones and records.
          </p>
        </div>

        <div className="space-y-4">
          <Button className="w-full" variant="outline" onClick={handleGithubLogin}>
            Sign in with GitHub
          </Button>
          <Button className="w-full" variant="outline" onClick={handleGoogleLogin}>
            Sign in with Google
          </Button>
        </div>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-panel px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {isInternal && (
            <div className="rounded-md border border-border p-4 bg-muted/20">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300"
                  checked={isAdmin}
                  onChange={(e) => setIsAdmin(e.target.checked)}
                />
                <div className="space-y-1">
                  <span className="text-sm font-medium">Log in as Admin</span>
                  <p className="text-xs text-muted-foreground">
                    Available because you are using a solucien.co.ze email.
                  </p>
                </div>
              </label>
            </div>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign in with Email"}
          </Button>
        </form>
      </div>
    </div>
  );
}
