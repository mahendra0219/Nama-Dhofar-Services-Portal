import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
// import { Logo } from "@/components/common/Logo";
import Logo from "../../assets/logo.png";
import { UserRole } from "@/config";
// import loginBg from "@/assets/login-bg.jpg";
import loginBg from "@/assets/HOMEPAGE.jpeg";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (
    e: React.FormEvent,
    role: UserRole = "coordinator",
  ) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const success = await login(username, password, role);
      if (success) {
        const routes: Record<string, string> = {
          coordinator: "/coordinator/dashboard",
          une_engineer: "/une/dashboard",
          head_of_section: "/hos/dashboard",
          surveyor: "/dashboard",
        };
        navigate(routes[role] || "/dashboard");
      } else {
        setError("Invalid credentials");
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${loginBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary/60 z-10" />

      {/* Login Card */}
      <Card className="w-full max-w-lg z-20 shadow-2xl animate-fade-in">
        <CardContent className="p-10 space-y-6">
          {/* Logo */}
          <div className="flex justify-center">
            {/* <Logo size="lg" /> */}
            <img src={Logo} alt="App Logo" className="h-10 w-auto" />
          </div>

          {/* Header */}
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-semibold text-foreground">
              Welcome To Nama Dhofar Services Portal
            </h1>
            <p className="text-lg font-black pb-3">
              Please Sign In To Continue:
            </p>
            <p className="text-sm text-muted-foreground">
              Authorized Users Only
            </p>
          </div>

          {/* Form */}
          <form onSubmit={(e) => handleSubmit(e)} className="space-y-4">
            {/* Username */}
            <div className="space-y-2">
              <Label htmlFor="username" className="sr-only text-base">
                Username
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  placeholder="User Name*"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="text-base pl-10"
                  required
                  style={{ fontSize: "16px" }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="sr-only text-base">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password*"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="text-base pl-10 pr-10"
                  required
                  style={{ fontSize: "16px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <button
                type="button"
                className="text-base text-muted-foreground hover:text-primary"
              >
                Forget Password?
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-sm text-destructive text-center">{error}</p>
            )}

            {/* Login Button - Surveyor */}
            {/* <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Login as Surveyor"}
            </Button> */}
            <div className="flex items-center justify-center p-4">
              <Button
                type="submit"
                className="bg-primary text-base hover:bg-primary/90"
                style={{ width: "50%" }}
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Login"}
              </Button>
            </div>
            {/* Login Button - Coordinator */}
            {/* <Button
              type="button"
              variant="outline"
              className="w-full border-primary text-primary hover:bg-primary/10"
              disabled={isLoading}
              onClick={(e) => handleSubmit(e, "coordinator")}
            >
              Login as Coordinator
            </Button> */}

            {/* Login Button - UNE Engineer */}
            {/* <Button
              type="button"
              variant="outline"
              className="w-full border-primary text-primary hover:bg-primary/10"
              disabled={isLoading}
              onClick={(e) => handleSubmit(e, "une_engineer")}
            >
              Login as UNE Engineer
            </Button> */}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
