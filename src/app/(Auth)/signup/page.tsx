"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { signIn, signUp } from "@/lib/auth-client";
import { cn, isEmail, isUrl, validatePassword } from "@/lib/utils";

type Errors = Partial<Record<"name" | "email" | "photoURL" | "password", string>>;

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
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
        onClick={() => signIn.social({ provider: "github", callbackURL: "/" })}
        className="btn btn-outline w-full"
      >
        <GitHubIcon className="size-4" /> Sign up with GitHub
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