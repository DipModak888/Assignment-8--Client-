"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { signIn, signUp } from "@/lib/auth-client";
import { cn, isEmail, isUrl, validatePassword } from "@/lib/utils";

type Errors = Partial<Record<"name" | "email" | "photoURL" | "password", string>>;

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.22z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

export default function SignUpPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", photoURL: "", password: "" });
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const set = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const found: Errors = {};
    if (form.name.trim().length < 2) found.name = "Enter your full name.";
    if (!isEmail(form.email)) found.email = "Enter a valid email address.";
    if (!isUrl(form.photoURL.trim())) found.photoURL = "Enter a valid photo URL starting with http or https.";
    const pw = validatePassword(form.password);
    if (pw) found.password = pw;
    setErrors(found);
    if (Object.keys(found).length) return toast.error(Object.values(found)[0] as string);

    setLoading(true);
    const { error } = await signUp.email({
      name: form.name.trim(),
      email: form.email,
      password: form.password,
      image: form.photoURL.trim(),
    });
    setLoading(false);
    if (error) return toast.error(error.message ?? "Could not create your account.");
    toast.success("Account created. Welcome to Sohay!");
    router.push("/");
    router.refresh();
  }

  async function handleGoogle() {
    const { error } = await signIn.social({ provider: "google", callbackURL: "/" });
    if (error) toast.error(error.message ?? "Google sign-in failed.");
  }

  const input = (key: keyof Errors) => cn("input", errors[key] && "input-error");

  return (
    <div>
      <h1 className="text-3xl font-bold">Create your account</h1>
      <p className="mt-2 text-muted-foreground">It takes less than a minute.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <div>
          <label htmlFor="name" className="label">Name</label>
          <input
            id="name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={input("name")}
          />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={input("email")}
            placeholder="you@example.com"
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="photoURL" className="label">Photo URL</label>
          <input
            id="photoURL"
            type="url"
            value={form.photoURL}
            onChange={(e) => set("photoURL", e.target.value)}
            className={input("photoURL")}
            placeholder="https://..."
          />
          {errors.photoURL && <p className="field-error">{errors.photoURL}</p>}
        </div>
        <div>
          <label htmlFor="password" className="label">Password</label>
          <div className="relative">
            <input
              id="password"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => set("password", e.target.value)}
              className={cn(input("password"), "pr-11")}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {errors.password ? (
            <p className="field-error">{errors.password}</p>
          ) : (
            <p className="mt-1.5 text-xs text-muted-foreground">
              At least 6 characters with an uppercase and a lowercase letter.
            </p>
          )}
        </div>
        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading && <Loader2 className="size-4 animate-spin" />} Create account
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
      </div>
      <button
        type="button"
        onClick={handleGoogle}
        className="btn btn-outline w-full"
      >
        <GoogleIcon className="size-4" /> Sign up with Google
      </button>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/signin" className="font-semibold text-primary hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}