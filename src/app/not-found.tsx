import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-svh flex-col items-start justify-center">
      <h1 className="heading">This page does not exist</h1>
      <p className="mt-6 text-lg text-muted">The address may be mistyped or the page was moved.</p>
      <Link href="/" className="btn btn-solid mt-10">
        Go to the home page
      </Link>
    </section>
  );
}
