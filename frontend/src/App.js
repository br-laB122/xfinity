import { useMemo, useState } from "react";
import "./App.css";
import {
  Lock,
  ShieldCheck,
  FileText,
  FileSearch,
  ScrollText,
  ToggleLeft,
  HeartPulse,
  Play,
  Cookie,
  Mail,
  Smartphone,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

const PURPLE = "#6527be";

function Footer() {
  const links = [
    { label: "Web Terms Of Service", icon: ScrollText },
    { label: "CA Notice at Collection", icon: FileSearch },
    { label: "Privacy Policy", icon: FileText },
    { label: "Your Privacy Choices", icon: ToggleLeft },
    { label: "Health Privacy Notice", icon: HeartPulse },
    { label: "Ad Choices", icon: Play },
  ];
  return (
    <footer data-testid="site-footer" className="w-full mt-auto">
      <div className="max-w-xl mx-auto px-6 py-10 flex flex-col items-center gap-6">
        <p data-testid="footer-copyright" className="text-[#9a9a9a] text-base">© 2026 R-E-S-T-Y</p>
        {links.map(({ label, icon: Icon }) => (
          <a
            key={label}
            href="#"
            onClick={(e) => e.preventDefault()}
            data-testid={`footer-link-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
            className="flex items-center gap-3 text-black text-lg hover:underline"
          >
            <Icon size={20} strokeWidth={1.75} />
            {label}
          </a>
        ))}
      </div>
      <button
        data-testid="cookie-preferences-button"
        className="w-full bg-black text-white py-4 flex items-center justify-center gap-2 text-base hover:bg-[#1a1a1a] transition-colors"
      >
        <Cookie size={18} />
        Cookie Preferences
      </button>
    </footer>
  );
}

function Wordmark() {
  return (
    <div className="w-full border-b border-[#e5e2ef]">
      <h1
        data-testid="wordmark"
        className="text-center py-4 text-2xl font-extrabold tracking-tight text-black"
        style={{ fontStyle: "italic" }}
      >
        R-E-S-T-Y
      </h1>
    </div>
  );
}

function PrimaryButton({ children, onClick, testid, disabled }) {
  return (
    <button
      data-testid={testid}
      onClick={onClick}
      disabled={disabled}
      className="rounded-md px-12 py-4 text-white text-lg font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
      style={{ backgroundColor: PURPLE }}
    >
      {children}
    </button>
  );
}

function StepWelcome({ onReset }) {
  return (
    <div data-testid="step-welcome" className="min-h-screen flex flex-col bg-white">
      <main className="max-w-xl w-full mx-auto px-6 pt-16">
        <div data-testid="welcome-icon" className="rounded-2xl p-5 inline-flex" style={{ color: PURPLE }}>
          <Lock size={84} strokeWidth={1.5} />
        </div>
        <h1 data-testid="welcome-title" className="mt-8 text-4xl sm:text-5xl font-extrabold text-black leading-tight">
          Reset your R-E-S-T-Y password
        </h1>
        <p data-testid="welcome-body" className="mt-6 text-lg leading-relaxed text-black max-w-md">
          As part of our commitment to you, R-E-S-T-Y routinely reviews and monitors account security.
          Please update your password to help protect you and your account.
        </p>
        <div className="mt-12 flex items-center gap-10">
          <PrimaryButton testid="welcome-reset-button" onClick={onReset}>
            Reset password
          </PrimaryButton>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            data-testid="welcome-learn-more-link"
            className="text-lg font-semibold text-black hover:underline"
          >
            Learn more
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function StepIdentity({ identifier, setIdentifier, onContinue }) {
  const [error, setError] = useState("");
  const submit = () => {
    if (!identifier.trim()) {
      setError("Please enter your email, mobile number, or username.");
      return;
    }
    setError("");
    onContinue();
  };
  return (
    <div data-testid="step-identity" className="min-h-screen flex flex-col bg-white">
      <Wordmark />
      <main className="max-w-xl w-full mx-auto px-6 pt-10">
        <div
          data-testid="identity-icon"
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "#f3eefa" }}
        >
          <ShieldCheck size={44} style={{ color: PURPLE }} strokeWidth={1.75} />
        </div>
        <h1 data-testid="identity-title" className="mt-8 text-4xl sm:text-5xl font-extrabold text-black">
          Reset your password
        </h1>
        <label
          htmlFor="identifier-input"
          data-testid="identity-label"
          className="block mt-10 text-lg text-black"
        >
          Enter your R-E-S-T-Y ID
        </label>
        <input
          id="identifier-input"
          data-testid="identifier-input"
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Email, mobile, or username"
          className="mt-3 w-full rounded-md border border-[#8a8a8a] bg-[#f4f3fa] px-5 py-4 text-lg text-black placeholder-[#9a93ab] focus:outline-none focus:ring-2"
          style={{ "--tw-ring-color": PURPLE }}
        />
        {error && (
          <p data-testid="identifier-error" className="mt-2 text-sm text-red-600">
            {error}
          </p>
        )}
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          data-testid="identity-forgot-link"
          className="inline-block mt-5 text-lg font-bold hover:underline"
          style={{ color: PURPLE }}
        >
          Forgot?
        </a>
        <div className="mt-10">
          <PrimaryButton testid="identity-continue-button" onClick={submit}>
            Continue
          </PrimaryButton>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function StepMethod({ identifier, method, setMethod, onContinue, onBack }) {
  const maskedEmail = useMemo(() => {
    const v = identifier.trim();
    if (v.includes("@")) {
      const [local, domain] = v.split("@");
      const shown = local.slice(0, 2);
      return `${shown}${"•".repeat(Math.max(local.length - 2, 3))}@${domain}`;
    }
    return `${v.slice(0, 2)}${"•".repeat(5)}@d••••.com`;
  }, [identifier]);

  const options = [
    {
      id: "email",
      icon: Mail,
      title: "Email me a link",
      detail: maskedEmail,
    },
    {
      id: "sms",
      icon: Smartphone,
      title: "Text me a code",
      detail: "+1 ••• ••• 42",
    },
  ];

  return (
    <div data-testid="step-method" className="min-h-screen flex flex-col bg-white">
      <Wordmark />
      <main className="max-w-xl w-full mx-auto px-6 pt-10">
        <button
          data-testid="method-back-button"
          onClick={onBack}
          className="flex items-center gap-2 text-base font-semibold text-black hover:underline"
        >
          <ArrowLeft size={18} /> Back
        </button>
        <h1 data-testid="method-title" className="mt-8 text-4xl sm:text-5xl font-extrabold text-black leading-tight">
          How should we reach you?
        </h1>
        <p data-testid="method-body" className="mt-6 text-lg text-black">
          Choose where we should send your password reset instructions.
        </p>
        <div className="mt-10 flex flex-col gap-4">
          {options.map(({ id, icon: Icon, title, detail }) => {
            const selected = method === id;
            return (
              <button
                key={id}
                data-testid={`method-option-${id}`}
                onClick={() => setMethod(id)}
                className={`flex items-center gap-4 w-full rounded-lg border-2 px-5 py-5 text-left transition-colors ${
                  selected ? "bg-[#f7f4fd]" : "bg-white border-[#d8d5e3] hover:border-[#b9b2cc]"
                }`}
                style={selected ? { borderColor: PURPLE } : undefined}
              >
                <span
                  className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: selected ? PURPLE : "#f3eefa", color: selected ? "#fff" : PURPLE }}
                >
                  <Icon size={24} />
                </span>
                <span>
                  <span className="block text-lg font-bold text-black">{title}</span>
                  <span data-testid={`method-detail-${id}`} className="block text-base text-[#5f5a6e]">
                    {detail}
                  </span>
                </span>
                <span
                  data-testid={`method-radio-${id}`}
                  className="ml-auto w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0"
                  style={{ borderColor: selected ? PURPLE : "#b9b2cc" }}
                >
                  {selected && <span className="w-3 h-3 rounded-full" style={{ backgroundColor: PURPLE }} />}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-10">
          <PrimaryButton testid="method-continue-button" onClick={onContinue}>
            Continue
          </PrimaryButton>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function StepConfirmation({ identifier, method, onRestart }) {
  const channel = method === "sms" ? "text message" : "email";
  return (
    <div data-testid="step-confirmation" className="min-h-screen flex flex-col bg-white">
      <Wordmark />
      <main className="max-w-xl w-full mx-auto px-6 pt-10">
        <div
          data-testid="confirmation-icon"
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "#eaf7ec" }}
        >
          <CheckCircle2 size={44} className="text-green-600" strokeWidth={1.75} />
        </div>
        <h1 data-testid="confirmation-title" className="mt-8 text-4xl sm:text-5xl font-extrabold text-black">
          Check your {channel}
        </h1>
        <p data-testid="confirmation-body" className="mt-6 text-lg leading-relaxed text-black max-w-md">
          We've sent password reset instructions for <span className="font-semibold">{identifier}</span> by{" "}
          {channel}. Follow the link to choose a new password. The link expires in 30 minutes.
        </p>
        <div className="mt-12 flex items-center gap-10">
          <PrimaryButton testid="confirmation-restart-button" onClick={onRestart}>
            Back to start
          </PrimaryButton>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            data-testid="confirmation-resend-link"
            className="text-lg font-semibold text-black hover:underline"
          >
            Resend
          </a>
        </div>
        <p data-testid="demo-note" className="mt-10 text-sm text-[#8a8496]">
          Demo prototype — no message is actually sent.
        </p>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState("welcome");
  const [identifier, setIdentifier] = useState("");
  const [method, setMethod] = useState("email");

  const restart = () => {
    setIdentifier("");
    setMethod("email");
    setStep("welcome");
  };

  return (
    <div data-testid="app-root">
      {step === "welcome" && <StepWelcome onReset={() => setStep("identity")} />}
      {step === "identity" && (
        <StepIdentity
          identifier={identifier}
          setIdentifier={setIdentifier}
          onContinue={() => setStep("method")}
        />
      )}
      {step === "method" && (
        <StepMethod
          identifier={identifier}
          method={method}
          setMethod={setMethod}
          onContinue={() => setStep("confirmation")}
          onBack={() => setStep("identity")}
        />
      )}
      {step === "confirmation" && (
        <StepConfirmation identifier={identifier} method={method} onRestart={restart} />
      )}
    </div>
  );
}
