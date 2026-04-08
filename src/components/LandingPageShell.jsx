export default function LandingPageShell({
  railItems,
  selectedKey,
  onSelect,
  renderRailItem,
  children,
}) {
  return (
    <section className="min-h-screen bg-[#f3f4f6] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1480px]">
        <div className="rounded-[24px] border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)]">
            <aside className="border-b border-slate-200 bg-[#fafafa] p-4 lg:border-b-0 lg:border-r lg:p-5">
              <div className="space-y-2">
                {railItems.map((item) =>
                  renderRailItem({
                    item,
                    isActive: item.key === selectedKey,
                    onSelect: () => onSelect(item.key),
                  })
                )}
              </div>
            </aside>

            <div className="p-5 sm:p-6 lg:p-8">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
