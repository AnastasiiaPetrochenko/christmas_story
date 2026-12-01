import { http, request } from '@/lib/http';
import type {
  ActivityEvent,
  AdventCalendar,
  AdventDoorDetail,
  AuthResponse,
  Category,
  Comment,
  Continent,
  CountryCard,
  CountryDetail,
  Difficulty,
  DishCourse,
  FavoriteCountry,
  JourneyStop,
  Paginated,
  PlatformStats,
  Post,
  PrivateProfile,
  Profile,
  RecipeCard,
  RecipeFull,
  SantaGroupDetail,
  SantaGroupSummary,
  SantaInvite,
  SantaMessage,
  SantaThread,
  SantaWish,
  GameAnswerResult,
  GameStart,
  LeaderboardEntry,
  QuizCountryResult,
  QuizQuestionView,
  DailyToday,
  DailyStart,
  DailyStats,
  SearchResults,
  TrendingDish,
} from '@/types/api';

export interface PostFilters {
  q?: string;
  country?: string;
  continent?: Continent;
  category?: string;
  hasRecipe?: boolean;
  sort?: 'newest' | 'popular';
  limit?: number;
}

export interface RecipeFilters {
  q?: string;
  continent?: Continent;
  country?: string;
  course?: DishCourse;
  difficulty?: Difficulty;
  source?: 'all' | 'curated' | 'community';
  maxMinutes?: number;
  limit?: number;
}

export const authApi = {
  login: (body: { email: string; password: string }) => http.post<AuthResponse>('/auth/login', body),
  register: (body: { email: string; username: string; displayName: string; password: string; countrySlug?: string | null }) =>
    http.post<AuthResponse>('/auth/register', body),
  me: () => http.get<{ user: PrivateProfile }>('/auth/me'),
};

export const usersApi = {
  profile: (username: string) => http.get<Profile>(`/users/${username}`),
  posts: (username: string, page: number) => http.get<Paginated<Post>>(`/users/${username}/posts`, { page }),
  likes: (username: string, page: number) => http.get<Paginated<Post>>(`/users/${username}/likes`, { page }),
  updateMe: (form: FormData) => http.patch<{ user: PrivateProfile }>('/users/me', form),
  favorites: () => http.get<{ items: FavoriteCountry[] }>('/users/me/favorites'),
  addFavorite: (slug: string) => http.put<{ saved: boolean }>(`/users/me/favorites/${slug}`),
  removeFavorite: (slug: string) => http.delete<{ saved: boolean }>(`/users/me/favorites/${slug}`),
};

export const countriesApi = {
  list: (query: { q?: string; continent?: Continent; profile?: boolean; sort?: 'name' | 'popular' } = {}) =>
    http.get<{ items: CountryCard[] }>('/countries', query),
  featured: (limit = 6) => http.get<{ items: CountryCard[] }>('/countries/featured', { limit }),
  random: () => http.get<CountryCard>('/countries/random'),
  journey: () => http.get<{ stops: JourneyStop[] }>('/countries/journey'),
  get: (slug: string) => http.get<CountryDetail>(`/countries/${slug}`),
};

export const recipesApi = {
  list: (filters: RecipeFilters, page: number) => http.get<Paginated<RecipeCard>>('/recipes', { ...filters, page }),
  get: (id: string) => http.get<RecipeFull>(`/recipes/${id}`),
  trending: (limit = 8) => http.get<{ items: TrendingDish[] }>('/dishes/trending', { limit }),
};

export const postsApi = {
  list: (filters: PostFilters, page: number) => http.get<Paginated<Post>>('/posts', { ...filters, page }),
  get: (id: string) => http.get<Post>(`/posts/${id}`),
  create: (form: FormData) => http.post<Post>('/posts', form),
  update: (id: string, form: FormData) => http.patch<Post>(`/posts/${id}`, form),
  remove: (id: string) => http.delete<void>(`/posts/${id}`),
  like: (id: string) => http.put<{ liked: boolean; likeCount: number }>(`/posts/${id}/like`),
  unlike: (id: string) => http.delete<{ liked: boolean; likeCount: number }>(`/posts/${id}/like`),
  comments: (id: string) => http.get<Paginated<Comment>>(`/posts/${id}/comments`, { limit: 50 }),
  addComment: (id: string, body: string) => http.post<Comment>(`/posts/${id}/comments`, { body }),
  removeComment: (commentId: string) => http.delete<void>(`/comments/${commentId}`),
};

export const discoveryApi = {
  categories: () => http.get<{ items: Category[] }>('/categories'),
  search: (q: string, limit = 6) => http.get<SearchResults>('/search', { q, limit }),
  activity: (limit = 12) => http.get<{ items: ActivityEvent[] }>('/activity/recent', { limit }),
  stats: () => http.get<PlatformStats>('/stats'),
};

/** Visitor's offset in minutes east of UTC — the server unlocks doors by local date. */
const tz = () => -new Date().getTimezoneOffset();

export const adventApi = {
  calendar: () => http.get<AdventCalendar>('/advent', { tz: tz() }),
  door: (day: number) => http.get<AdventDoorDetail>(`/advent/${day}`, { tz: tz() }),
  open: (day: number) => request<{ day: number; opened: boolean; openedCount: number }>(`/advent/${day}/open`, { method: 'PUT', query: { tz: tz() } }),
};

export interface SantaGroupInput {
  name: string;
  description?: string | null;
  budgetAmount?: number | null;
  currency?: string | null;
  exchangeDate?: string | null;
}

export const santaApi = {
  groups: () => http.get<{ items: SantaGroupSummary[] }>('/santa/groups'),
  group: (id: string) => http.get<SantaGroupDetail>(`/santa/groups/${id}`),
  create: (body: SantaGroupInput) => http.post<SantaGroupDetail>('/santa/groups', body),
  update: (id: string, body: Partial<SantaGroupInput>) => http.patch<SantaGroupDetail>(`/santa/groups/${id}`, body),
  remove: (id: string) => http.delete<void>(`/santa/groups/${id}`),
  invite: (code: string) => http.get<SantaInvite>(`/santa/invite/${code}`),
  join: (code: string) => http.post<{ groupId: string }>(`/santa/invite/${code}/join`),
  newInvite: (id: string) => http.post<{ inviteCode: string }>(`/santa/groups/${id}/invite`),
  removeMember: (id: string, memberId: string) => http.delete<void>(`/santa/groups/${id}/members/${memberId}`),
  saveWishlist: (id: string, wishes: Omit<SantaWish, 'id'>[]) => http.put<{ items: SantaWish[] }>(`/santa/groups/${id}/wishlist`, { wishes }),
  setGift: (id: string, giftSent: boolean) => http.patch<{ giftSent: boolean }>(`/santa/groups/${id}/gift`, { giftSent }),
  addExclusion: (id: string, memberAId: string, memberBId: string) => http.post(`/santa/groups/${id}/exclusions`, { memberAId, memberBId }),
  removeExclusion: (id: string, exclusionId: string) => http.delete<void>(`/santa/groups/${id}/exclusions/${exclusionId}`),
  draw: (id: string) => http.post<SantaGroupDetail>(`/santa/groups/${id}/draw`),
  undoDraw: (id: string) => http.delete<SantaGroupDetail>(`/santa/groups/${id}/draw`),
  messages: (id: string, thread: SantaThread) => http.get<{ items: SantaMessage[] }>(`/santa/groups/${id}/chat/${thread}`),
  send: (id: string, thread: SantaThread, body: string) => http.post<SantaMessage>(`/santa/groups/${id}/chat/${thread}`, { body }),
};

export const gameApi = {
  start: () => http.post<GameStart>('/game/sessions'),
  answer: (id: string, index: number, choice: string) => http.post<GameAnswerResult>(`/game/sessions/${id}/answers`, { index, choice }),
  hint: (id: string, index: number) => http.post<{ clue: string; cost: number }>(`/game/sessions/${id}/hint`, { index }),
  claim: (id: string) => http.post<{ saved: boolean }>(`/game/sessions/${id}/claim`),
  leaderboard: (period: 'week' | 'all') =>
    http.get<{ period: string; entries: LeaderboardEntry[]; me: { best: number } | null }>('/game/leaderboard', { period }),
};

export const quizApi = {
  questions: () => http.get<{ questions: QuizQuestionView[] }>('/quiz'),
  result: (answers: string[]) => http.post<{ result: QuizCountryResult; runnersUp: QuizCountryResult[] }>('/quiz/result', { answers }),
  shared: (slug: string) => http.get<{ result: QuizCountryResult }>(`/quiz/results/${slug}`),
};

/** Anonymous player id for guests (daily challenge streaks), kept in this browser. */
export function guestId() {
  let id = localStorage.getItem('catw-guest-id');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('catw-guest-id', id);
  }
  return id;
}

export const dailyApi = {
  today: () => http.get<DailyToday>('/daily', { tz: tz(), guestId: guestId() }),
  start: () => request<DailyStart>('/daily/start', { method: 'POST', query: { tz: tz(), guestId: guestId() } }),
  stats: () => http.get<DailyStats>('/daily/stats', { tz: tz(), guestId: guestId() }),
  claim: () => http.post<{ moved: number }>('/daily/claim', { guestId: guestId() }),
};
