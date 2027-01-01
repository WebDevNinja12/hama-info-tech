import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-xl font-semibold text-navy">Page not found</h1>
      <Link href="/" className="text-sm text-navy underline">
        Back home
      </Link>
    </div>
  );
}
