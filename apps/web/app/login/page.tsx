"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [isAdmin, setIsAdmin] = useState(false);

  const handleGoogleLogin = () => {
    // Set a cookie that the API route will read during token exchange
    document.cookie = `requested_role=${isAdmin ? "ADMIN" : "MEMBER"}; path=/; max-age=300`;
    signIn("google", { callbackUrl: "/dashboard" });
  };

  const handleGithubLogin = () => {
    document.cookie = `requested_role=${isAdmin ? "ADMIN" : "MEMBER"}; path=/; max-age=300`;
    signIn("github", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-8 rounded-lg border border-border bg-panel p-8 shadow-sm">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Sign in to Nani DNS</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Manage your authoritative zones and records.
          </p>
        </div>

        <div className="space-y-4">
          <Button className="w-full" variant="outline" onClick={handleGoogleLogin}>
            Sign in with Google
          </Button>
          <Button className="w-full" variant="outline" onClick={handleGithubLogin}>
            Sign in with GitHub
          </Button>
        </div>

        <div className="pt-6 border-t border-border mt-6">
          <label className="flex items-center gap-3 rounded-md border border-border p-4 hover:bg-muted/50 cursor-pointer">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300"
              checked={isAdmin}
              onChange={(e) => setIsAdmin(e.target.checked)}
            />
            <div className="space-y-1">
              <span className="text-sm font-medium">Log in as Admin</span>
              <p className="text-xs text-muted-foreground">
                Only applies if your email ends in @solucien.co.za
              </p>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
}
