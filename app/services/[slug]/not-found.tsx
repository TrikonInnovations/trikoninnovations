import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-400">
          404 · Not Found
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-950">
          Service not found
        </h1>
        <p className="text-sm text-neutral-600">
          The service you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="pt-2">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-900 hover:border-neutral-950 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            View all services
          </Link>
        </div>
      </div>
    </div>
  );
}
