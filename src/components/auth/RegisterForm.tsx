import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, User, CreditCard, Phone, Upload, AlertCircle } from "lucide-react";

const MAX_FILE_SIZE = 500 * 1024; // 500KB
const ALLOWED_FORMATS = ["image/jpeg", "image/png", "application/pdf"];

const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobile, setMobile] = useState("");
  const [confirmMobile, setConfirmMobile] = useState("");
  const [cnic, setCnic] = useState("");
  const [confirmCnic, setConfirmCnic] = useState("");
  const [email, setEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [cnicFront, setCnicFront] = useState<File | null>(null);
  const [cnicBack, setCnicBack] = useState<File | null>(null);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const inputClass =
    "w-full h-12 pl-11 pr-4 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all";

  const errorInputClass =
    "w-full h-12 pl-11 pr-4 rounded-xl border border-destructive bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-destructive transition-all";

  const validateFile = (file: File): string | null => {
    if (!ALLOWED_FORMATS.includes(file.type)) return "Only JPG, PNG, PDF allowed";
    if (file.size > MAX_FILE_SIZE) return "Max file size is 500KB";
    return null;
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (f: File | null) => void,
    fieldKey: string
  ) => {
    const file = e.target.files?.[0] || null;
    if (file) {
      const err = validateFile(file);
      if (err) {
        setErrors((prev) => ({ ...prev, [fieldKey]: err }));
        setter(null);
        return;
      }
      setErrors((prev) => { const n = { ...prev }; delete n[fieldKey]; return n; });
    }
    setter(file);
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!firstName.trim()) e.firstName = "First name is required";
    if (!lastName.trim()) e.lastName = "Last name is required";
    if (!mobile.trim()) e.mobile = "Mobile number is required";
    if (mobile !== confirmMobile) e.confirmMobile = "Mobile numbers don't match";
    if (!cnic.trim()) e.cnic = "CNIC is required";
    if (cnic !== confirmCnic) e.confirmCnic = "CNIC numbers don't match";
    if (!email.trim()) e.email = "Email is required";
    if (email !== confirmEmail) e.confirmEmail = "Email addresses don't match";
    if (password.length < 8) e.password = "Minimum 8 characters required";
    if (password !== confirmPassword) e.confirmPassword = "Passwords don't match";
    if (!cnicFront) e.cnicFront = "CNIC front image is required";
    if (!cnicBack) e.cnicBack = "CNIC back image is required";
    if (!agreeTerms) e.terms = "You must agree to the terms";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // TODO: submit registration
    }
  };

  const FieldError = ({ field }: { field: string }) =>
    errors[field] ? (
      <p className="text-xs text-destructive flex items-center gap-1 mt-1">
        <AlertCircle className="w-3 h-3" /> {errors[field]}
      </p>
    ) : null;

  return (
    <motion.div
      key="register"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h1 className="text-2xl font-display font-bold text-foreground mb-1">Create Account</h1>
      <p className="text-muted-foreground text-sm mb-6">Fill in your details to register</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* First Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">First Name</label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Enter your first and middle name" className={errors.firstName ? errorInputClass : inputClass} />
          </div>
          <FieldError field="firstName" />
        </div>

        {/* Last Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">Last Name</label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Enter your surname or family name" className={errors.lastName ? errorInputClass : inputClass} />
          </div>
          <FieldError field="lastName" />
        </div>

        {/* Mobile */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">Mobile Number</label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="923001234567" className={errors.mobile ? errorInputClass : inputClass} />
          </div>
          <FieldError field="mobile" />
        </div>

        {/* Confirm Mobile */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">Confirm Mobile Number</label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="tel" value={confirmMobile} onChange={(e) => setConfirmMobile(e.target.value)} placeholder="Retype your mobile number" className={errors.confirmMobile ? errorInputClass : inputClass} />
          </div>
          <FieldError field="confirmMobile" />
        </div>

        {/* CNIC */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">CNIC / ID Number</label>
          <div className="relative">
            <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" value={cnic} onChange={(e) => setCnic(e.target.value)} placeholder="34101-XXXXXXX-X" maxLength={15} className={errors.cnic ? errorInputClass : inputClass} />
          </div>
          <FieldError field="cnic" />
        </div>

        {/* Confirm CNIC */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">Confirm CNIC</label>
          <div className="relative">
            <CreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" value={confirmCnic} onChange={(e) => setConfirmCnic(e.target.value)} placeholder="Retype your CNIC number" maxLength={15} className={errors.confirmCnic ? errorInputClass : inputClass} />
          </div>
          <FieldError field="confirmCnic" />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@domain.com" className={errors.email ? errorInputClass : inputClass} />
          </div>
          <FieldError field="email" />
        </div>

        {/* Confirm Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">Confirm Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="email" value={confirmEmail} onChange={(e) => setConfirmEmail(e.target.value)} placeholder="Retype your email address" className={errors.confirmEmail ? errorInputClass : inputClass} />
          </div>
          <FieldError field="confirmEmail" />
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
              placeholder="Minimum 8 characters"
              className={`w-full h-12 pl-11 pr-12 rounded-xl border ${errors.password ? "border-destructive" : "border-input"} bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all`}
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <FieldError field="password" />
        </div>

        {/* Confirm Password */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">Confirm Password</label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Retype your password"
              className={`w-full h-12 pl-11 pr-12 rounded-xl border ${errors.confirmPassword ? "border-destructive" : "border-input"} bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all`}
            />
            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <FieldError field="confirmPassword" />
        </div>

        {/* CNIC Front Image */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">CNIC Front Image</label>
          <div className={`relative flex items-center gap-3 p-3 rounded-xl border ${errors.cnicFront ? "border-destructive" : "border-input"} bg-background`}>
            <Upload className="w-5 h-5 text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              {cnicFront ? (
                <span className="text-sm text-foreground truncate block">{cnicFront.name}</span>
              ) : (
                <span className="text-sm text-muted-foreground">Upload front side of CNIC</span>
              )}
            </div>
            <label className="px-3 py-1.5 rounded-lg bg-muted text-xs font-semibold text-foreground cursor-pointer hover:bg-muted/80 transition-colors shrink-0">
              Browse
              <input type="file" accept=".jpg,.jpeg,.png,.pdf" className="hidden" onChange={(e) => handleFileChange(e, setCnicFront, "cnicFront")} />
            </label>
          </div>
          <p className="text-xs text-muted-foreground">Supported formats: JPG, PNG, PDF (Max size: 500KB)</p>
          <FieldError field="cnicFront" />
        </div>

        {/* CNIC Back Image */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/70 uppercase tracking-wider font-body">CNIC Back Image</label>
          <div className={`relative flex items-center gap-3 p-3 rounded-xl border ${errors.cnicBack ? "border-destructive" : "border-input"} bg-background`}>
            <Upload className="w-5 h-5 text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              {cnicBack ? (
                <span className="text-sm text-foreground truncate block">{cnicBack.name}</span>
              ) : (
                <span className="text-sm text-muted-foreground">Upload back side of CNIC</span>
              )}
            </div>
            <label className="px-3 py-1.5 rounded-lg bg-muted text-xs font-semibold text-foreground cursor-pointer hover:bg-muted/80 transition-colors shrink-0">
              Browse
              <input type="file" accept=".jpg,.jpeg,.png,.pdf" className="hidden" onChange={(e) => handleFileChange(e, setCnicBack, "cnicBack")} />
            </label>
          </div>
          <p className="text-xs text-muted-foreground">Supported formats: JPG, PNG, PDF (Max size: 500KB)</p>
          <FieldError field="cnicBack" />
        </div>

        {/* Terms */}
        <div className="space-y-1">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded border-input accent-primary"
            />
            <span className="text-sm text-muted-foreground">
              I agree to the <a href="#" className="text-primary font-semibold hover:text-primary/80">Terms and Conditions</a>
            </span>
          </label>
          <FieldError field="terms" />
        </div>

        <button type="submit" className="w-full h-12 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors">
          Create Account
        </button>
      </form>
    </motion.div>
  );
};

export default RegisterForm;
