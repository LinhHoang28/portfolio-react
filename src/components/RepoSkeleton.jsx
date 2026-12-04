export function RepoSkeleton() {
  return (
    <ul
      aria-busy="true"
      aria-label="Đang tải repo"
      className="mx-auto mt-4 grid max-w-lg gap-2"
    >
      {[1, 2, 3].map((n) => (
        <li
          key={n}
          className="h-11 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800"
        />
      ))}
    </ul>
  );
}
