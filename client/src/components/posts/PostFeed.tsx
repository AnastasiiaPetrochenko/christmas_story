import type { InfiniteData, UseInfiniteQueryResult } from '@tanstack/react-query';
import type { Paginated, Post } from '@/types/api';
import { PostCard } from './PostCard';
import { CardGridSkeleton, EmptyState, ErrorState, LoadMore } from '@/components/ui/States';

interface Props {
  query: UseInfiniteQueryResult<InfiniteData<Paginated<Post>>, Error>;
  empty: React.ReactNode;
  columns?: string;
}

/** Paginated grid of posts with loading / empty / error states. */
export function PostFeed({ query, empty, columns = 'sm:grid-cols-2 lg:grid-cols-3' }: Props) {
  if (query.isLoading) return <CardGridSkeleton count={6} />;
  if (query.isError) return <ErrorState error={query.error} onRetry={() => query.refetch()} />;

  const posts = query.data?.pages.flatMap((p) => p.items) ?? [];
  if (posts.length === 0) return <>{empty}</>;

  return (
    <>
      <div className={`grid items-start gap-6 ${columns}`} style={{ opacity: query.isPlaceholderData ? 0.6 : 1 }}>
        {posts.map((post, i) => (
          <PostCard key={post.id} post={post} index={i} />
        ))}
      </div>
      <LoadMore hasMore={query.hasNextPage} loading={query.isFetchingNextPage} onClick={() => query.fetchNextPage()} />
    </>
  );
}

export { EmptyState };
