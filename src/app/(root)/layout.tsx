// Navbar, Footer and Providers live in app/layout.tsx so every route shares them.
export default function RootGroupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
