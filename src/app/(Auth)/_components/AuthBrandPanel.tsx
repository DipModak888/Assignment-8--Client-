import { LogoMark } from "@/components/shared/Logo";

export default function AuthBrandPanel() {
  return (
    <aside className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
      <div className="absolute -bottom-24 -right-24 size-80 rounded-full bg-accent/90" aria-hidden="true" />
      <div className="relative flex items-center gap-2">
        <LogoMark className="size-10" />
        <span className="font-display text-3xl font-bold">sohay</span>
      </div>
      <div className="relative max-w-md">
        <h2 className="text-4xl font-extrabold leading-tight">Small acts. Shared care.</h2>
        <p className="mt-4 leading-relaxed opacity-90">
          Join neighbours who give their weekends to clothes drives, cleanups and plantations across the city.
        </p>
      </div>
      <p className="relative text-sm opacity-80">Free for volunteers and organisers.</p>
    </aside>
  );
}
