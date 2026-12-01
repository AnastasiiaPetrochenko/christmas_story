import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  countriesApi,
  discoveryApi,
  postsApi,
  recipesApi,
  usersApi,
  type PostFilters,
  type RecipeFilters,
} from '@/api';
import { useAuthStore } from '@/stores/auth';
import type { Continent, Paginated, Post } from '@/types/api';

export const qk = {
  countries: (q: object) => ['countries', q] as const,
  featured: ['countries', 'featured'] as const,
  journey: ['countries', 'journey'] as const,
  country: (slug: string) => ['country', slug] as const,
  posts: (f: PostFilters) => ['posts', f] as const,
  post: (id: string) => ['post', id] as const,
  comments: (id: string) => ['comments', id] as const,
  recipes: (f: RecipeFilters) => ['recipes', f] as const,
  recipe: (id: string) => ['recipe', id] as const,
  trending: ['dishes', 'trending'] as const,
  profile: (u: string) => ['profile', u] as const,
  userPosts: (u: string, kind: 'posts' | 'likes') => ['userPosts', u, kind] as const,
  favorites: ['favorites'] as const,
  categories: ['categories'] as const,
  search: (q: string) => ['search', q] as const,
  activity: ['activity'] as const,
  stats: ['stats'] as const,
};

const nextPage = <T,>(last: Paginated<T>) => (last.hasMore ? last.page + 1 : undefined);

export const useCountries = (query: { q?: string; continent?: Continent; profile?: boolean; sort?: 'name' | 'popular' } = {}) =>
  useQuery({
    queryKey: qk.countries(query),
    queryFn: () => countriesApi.list(query).then((r) => r.items),
    staleTime: 5 * 60_000,
    placeholderData: keepPreviousData,
  });

export const useFeaturedCountries = () =>
  useQuery({ queryKey: qk.featured, queryFn: () => countriesApi.featured(6).then((r) => r.items), staleTime: 5 * 60_000 });

export const useJourney = () =>
  useQuery({ queryKey: qk.journey, queryFn: () => countriesApi.journey().then((r) => r.stops), staleTime: 10 * 60_000 });

export const useCountry = (slug: string) =>
  useQuery({ queryKey: qk.country(slug), queryFn: () => countriesApi.get(slug), enabled: Boolean(slug) });

export const usePostsFeed = (filters: PostFilters) =>
  useInfiniteQuery({
    queryKey: qk.posts(filters),
    queryFn: ({ pageParam }) => postsApi.list(filters, pageParam),
    initialPageParam: 1,
    getNextPageParam: nextPage,
    placeholderData: keepPreviousData,
  });

export const usePost = (id: string) => useQuery({ queryKey: qk.post(id), queryFn: () => postsApi.get(id), enabled: Boolean(id) });

export const useComments = (id: string) =>
  useQuery({ queryKey: qk.comments(id), queryFn: () => postsApi.comments(id).then((r) => r.items), enabled: Boolean(id) });

export const useRecipes = (filters: RecipeFilters) =>
  useInfiniteQuery({
    queryKey: qk.recipes(filters),
    queryFn: ({ pageParam }) => recipesApi.list(filters, pageParam),
    initialPageParam: 1,
    getNextPageParam: nextPage,
    placeholderData: keepPreviousData,
  });

export const useRecipe = (id: string) => useQuery({ queryKey: qk.recipe(id), queryFn: () => recipesApi.get(id), enabled: Boolean(id) });

export const useTrendingDishes = () =>
  useQuery({ queryKey: qk.trending, queryFn: () => recipesApi.trending(8).then((r) => r.items), staleTime: 5 * 60_000 });

export const useProfile = (username: string) =>
  useQuery({ queryKey: qk.profile(username), queryFn: () => usersApi.profile(username), enabled: Boolean(username) });

export const useUserPosts = (username: string, kind: 'posts' | 'likes') =>
  useInfiniteQuery({
    queryKey: qk.userPosts(username, kind),
    queryFn: ({ pageParam }) => (kind === 'posts' ? usersApi.posts(username, pageParam) : usersApi.likes(username, pageParam)),
    initialPageParam: 1,
    getNextPageParam: nextPage,
    enabled: Boolean(username),
  });

export const useFavorites = () => {
  const authed = useAuthStore((s) => Boolean(s.token));
  return useQuery({ queryKey: qk.favorites, queryFn: () => usersApi.favorites().then((r) => r.items), enabled: authed });
};

export const useCategories = () =>
  useQuery({ queryKey: qk.categories, queryFn: () => discoveryApi.categories().then((r) => r.items), staleTime: Infinity });

export const useSearch = (q: string) =>
  useQuery({
    queryKey: qk.search(q),
    queryFn: () => discoveryApi.search(q),
    enabled: q.trim().length >= 2,
    placeholderData: keepPreviousData,
  });

export const useStats = () => useQuery({ queryKey: qk.stats, queryFn: discoveryApi.stats, staleTime: 60_000 });

/** Applies a partial update to a post wherever it is cached (feeds, detail, profiles). */
export function usePatchPostCache() {
  const qc = useQueryClient();
  return (postId: string, patch: Partial<Post>) => {
    qc.setQueryData<Post>(qk.post(postId), (old) => (old ? { ...old, ...patch } : old));
    const updatePages = (old: { pages: Paginated<Post>[]; pageParams: unknown[] } | undefined) =>
      old && {
        ...old,
        pages: old.pages.map((p) => ({ ...p, items: p.items.map((it) => (it.id === postId ? { ...it, ...patch } : it)) })),
      };
    qc.setQueriesData({ queryKey: ['posts'] }, updatePages);
    qc.setQueriesData({ queryKey: ['userPosts'] }, updatePages);
  };
}

export function useToggleLike() {
  const patch = usePatchPostCache();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ post }: { post: Post }) => (post.likedByMe ? postsApi.unlike(post.id) : postsApi.like(post.id)),
    onMutate: ({ post }) => {
      // Optimistic update
      patch(post.id, { likedByMe: !post.likedByMe, likeCount: post.likeCount + (post.likedByMe ? -1 : 1) });
    },
    onSuccess: (res, { post }) => patch(post.id, { likedByMe: res.liked, likeCount: res.likeCount }),
    onError: (_err, { post }) => patch(post.id, { likedByMe: post.likedByMe, likeCount: post.likeCount }),
    onSettled: () => qc.invalidateQueries({ queryKey: ['userPosts'] }),
  });
}

export function useToggleFavorite(slug: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (saved: boolean) => (saved ? usersApi.removeFavorite(slug) : usersApi.addFavorite(slug)),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.country(slug) });
      qc.invalidateQueries({ queryKey: qk.favorites });
    },
  });
}
