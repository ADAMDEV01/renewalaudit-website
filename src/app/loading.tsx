export default function Loading() {
  return (
    <section aria-busy="true" aria-label="Loading page">
      <div className="mx-auto max-w-6xl px-4 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl animate-pulse">
          <div className="mx-auto h-3 w-32 rounded-full bg-mist" />
          <div className="mx-auto mt-6 h-10 w-3/4 rounded-2xl bg-mist" />
          <div className="mx-auto mt-4 h-4 w-2/3 rounded-full bg-mist" />
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="h-36 rounded-xl bg-mist" />
            <div className="h-36 rounded-xl bg-mist" />
            <div className="h-36 rounded-xl bg-mist" />
          </div>
        </div>
      </div>
    </section>
  );
}
