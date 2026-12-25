export default function ProductDetailLoading() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="h-16 border-b border-slate-200 bg-white" />
      <div className="border-b border-slate-200 bg-white py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-48 animate-pulse rounded bg-slate-200" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="aspect-[16/11] bg-slate-200 lg:col-span-6 lg:aspect-auto lg:min-h-[460px]">
              <div className="animate-shimmer h-full w-full bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            </div>
            <div className="space-y-5 p-6 sm:p-10 lg:col-span-6">
              <div className="h-4 w-36 animate-pulse rounded bg-slate-200" />
              <div className="h-9 w-3/4 animate-pulse rounded bg-slate-200" />
              <div className="h-16 w-full animate-pulse rounded bg-slate-100" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
                <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
              </div>
              <div className="h-28 animate-pulse rounded-xl bg-slate-100" />
              <div className="flex gap-3 pt-4">
                <div className="h-11 flex-1 animate-pulse rounded-xl bg-slate-200" />
                <div className="h-11 flex-1 animate-pulse rounded-xl bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
