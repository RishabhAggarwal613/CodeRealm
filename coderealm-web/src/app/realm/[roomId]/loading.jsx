export default function Loading() {
  return (
    <div className="px-4 py-10">
      <div className="animate-pulse space-y-4">
        <div className="h-6 w-40 bg-muted rounded" />
        <div className="h-10 w-full bg-muted rounded" />
        <div className="h-[60vh] w-full bg-muted rounded" />
      </div>
    </div>
  );
}
