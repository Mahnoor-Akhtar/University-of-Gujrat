import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, CreditCard } from "lucide-react";

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<"email" | "cnic">("email");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const inputClass =
    "w-full h-12 pl-11 pr-4 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all";

  return (
    <motion.div
      key="login"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
    >
      <h1 className="text-2xl font-display font-bold text-foreground mb-1">Welcome Back</h1>
      <p className="text-muted-foreground text-sm mb-6">
        Sign in to your account to continue
      </p>

      {/* Login method toggle */}
      <div className="mb-5">
        <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body mb-2 block">
          Sign In With
        </label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => { setLoginMethod("email"); setIdentifier(""); }}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold border transition-all ${
              loginMethod === "email"
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-background text-muted-foreground border-input hover:text-foreground"
            }`}
          >
            Email
          </button>
          <button
            type="button"
            onClick={() => { setLoginMethod("cnic"); setIdentifier(""); }}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold border transition-all ${
              loginMethod === "cnic"
                ? "bg-primary text-primary-foreground border-primary shadow-sm"
                : "bg-background text-muted-foreground border-input hover:text-foreground"
            }`}
          >
            CNIC
          </button>
        </div>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
        {/* Identifier field */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">
            {loginMethod === "email" ? "Email Address" : "CNIC Number"}
          </label>
          <div className="relative">
            {loginMethod === "email" ? (
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            ) : (
              <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            )}
            <input
              type={loginMethod === "email" ? "email" : "text"}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={loginMethod === "email" ? "example@domain.com" : "34101-XXXXXXX-X"}
              className={inputClass}
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">Password</label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full h-12 pl-11 pr-12 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end">
          <a href="#" className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors">
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors"
        >
          Sign In
        </button>
      </form>
    </motion.div>
  );
};

export default LoginForm;
