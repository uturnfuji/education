import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { TabBar } from './components/ui';
import { useProgress } from './state/ProgressProvider';
import Home from './screens/Home';
import Play from './screens/Play';
import Profile from './screens/Profile';
import SeasonScreen from './screens/SeasonScreen';
import { CardDetail, Learn, MapScreen, Quiz, Zukan } from './screens/Tabs';
import Welcome from './screens/Welcome';

const TAB_PATHS = [/^\/$/, /^\/map$/, /^\/zukan/, /^\/learn$/, /^\/season\//];

function Shell() {
  const { progress } = useProgress();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (!progress.profile && pathname !== '/welcome') return <Navigate to="/welcome" replace />;
  const showTabs = !!progress.profile && TAB_PATHS.some((r) => r.test(pathname));

  return (
    <div className="app">
      <Routes>
        <Route path="/welcome" element={progress.profile ? <Navigate to="/" replace /> : <Welcome />} />
        <Route path="/" element={<Home />} />
        <Route path="/season/:seasonId" element={<SeasonScreen />} />
        <Route path="/play/:seasonId/:chapterId" element={<Play />} />
        <Route path="/map" element={<MapScreen />} />
        <Route path="/zukan" element={<Zukan />} />
        <Route path="/zukan/:cardId" element={<CardDetail />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/learn/:unitId" element={<Quiz />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {showTabs && <TabBar />}
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}
