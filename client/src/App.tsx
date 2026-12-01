import { lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { useAuthStore } from '@/stores/auth';
import { authApi } from '@/api';
import HomePage from '@/pages/HomePage';

const ExplorePage = lazy(() => import('@/pages/ExplorePage'));
const CountriesPage = lazy(() => import('@/pages/CountriesPage'));
const CountryPage = lazy(() => import('@/pages/CountryPage'));
const RecipesPage = lazy(() => import('@/pages/RecipesPage'));
const RecipePage = lazy(() => import('@/pages/RecipePage'));
const CommunityPage = lazy(() => import('@/pages/CommunityPage'));
const PostPage = lazy(() => import('@/pages/PostPage'));
const PostEditorPage = lazy(() => import('@/pages/PostEditorPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));
const SettingsPage = lazy(() => import('@/pages/SettingsPage'));
const SearchPage = lazy(() => import('@/pages/SearchPage'));
const JourneyPage = lazy(() => import('@/pages/JourneyPage'));
const AdventPage = lazy(() => import('@/pages/AdventPage'));
const SantaHomePage = lazy(() => import('@/pages/santa/SantaHomePage'));
const SantaGroupPage = lazy(() => import('@/pages/santa/SantaGroupPage'));
const SantaJoinPage = lazy(() => import('@/pages/santa/SantaJoinPage'));
const PlayHubPage = lazy(() => import('@/pages/play/PlayHubPage'));
const DailyPage = lazy(() => import('@/pages/play/DailyPage'));
const GuessGamePage = lazy(() => import('@/pages/play/GuessGamePage'));
const QuizPage = lazy(() => import('@/pages/play/QuizPage'));
const QuizSharedResultPage = lazy(() => import('@/pages/play/QuizPage').then((m) => ({ default: m.QuizSharedResultPage })));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function RequireAuth({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((s) => s.token);
  const location = useLocation();
  if (!token) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  return <>{children}</>;
}

/** Refreshes the cached profile on load so stale/expired sessions are detected early. */
function SessionSync() {
  const token = useAuthStore((s) => s.token);
  useEffect(() => {
    if (!token) return;
    authApi
      .me()
      .then(({ user }) => useAuthStore.getState().setUser(user))
      .catch(() => undefined); // 401 → http client already logs out
  }, [token]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <SessionSync />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="explore" element={<ExplorePage />} />
          <Route path="countries" element={<CountriesPage />} />
          <Route path="countries/:slug" element={<CountryPage />} />
          <Route path="recipes" element={<RecipesPage />} />
          <Route path="recipes/:id" element={<RecipePage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route
            path="community/new"
            element={
              <RequireAuth>
                <PostEditorPage />
              </RequireAuth>
            }
          />
          <Route path="community/:id" element={<PostPage />} />
          <Route
            path="community/:id/edit"
            element={
              <RequireAuth>
                <PostEditorPage />
              </RequireAuth>
            }
          />
          <Route path="u/:username" element={<ProfilePage />} />
          <Route
            path="settings/profile"
            element={
              <RequireAuth>
                <SettingsPage />
              </RequireAuth>
            }
          />
          <Route path="search" element={<SearchPage />} />
          <Route path="journey" element={<JourneyPage />} />
          <Route path="advent" element={<AdventPage />} />
          <Route path="play" element={<PlayHubPage />} />
          <Route path="play/guess" element={<GuessGamePage />} />
          <Route path="play/daily" element={<DailyPage />} />
          <Route path="play/quiz" element={<QuizPage />} />
          <Route path="play/quiz/:slug" element={<QuizSharedResultPage />} />
          <Route path="santa" element={<SantaHomePage />} />
          <Route path="santa/join/:code" element={<SantaJoinPage />} />
          <Route
            path="santa/:id"
            element={
              <RequireAuth>
                <SantaGroupPage />
              </RequireAuth>
            }
          />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
