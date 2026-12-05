import Link from "next/link";

export default function EventNotFound() {
  return (
    <div className="container-page section-pad text-center">
      <h1 className="section-title">This event isn&apos;t here anymore</h1>
      <p className="section-sub mx-auto">It may have been deleted by the host.</p>
      <Link href="/upcoming-events" className="btn btn-primary mt-8">Browse upcoming events</Link>
    </div>
  );
}
