import Skeleton from './Skeleton.jsx';
import Container from './Container.jsx';

/**
 * PageSkeleton — a generic page-shaped loading placeholder (hero band +
 * a row of cards), used as the <Suspense> fallback in AppRoutes.jsx
 * while a lazy-loaded page chunk downloads. Since users are almost
 * always mid-navigation when this shows (not a cold app load — that's
 * SplashScreen's job), it appears below the already-rendered Navbar.
 */
export default function PageSkeleton() {
  return (
    <div className="pt-32" role="status" aria-label="Ukurasa unapakia">
      <Container className="pb-20">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-4 h-10 w-2/3 max-w-md" />
        <Skeleton className="mt-3 h-4 w-1/2 max-w-sm" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-3 rounded-lg border border-ink/5 p-5">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
