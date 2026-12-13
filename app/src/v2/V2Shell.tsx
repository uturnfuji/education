import './v2.css';
import { Search } from './screens/Discover';
import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useProgress } from '../state/ProgressProvider';
import Home from './screens/Home';
import Me from './screens/Me';
import Play from './screens/Play';
import Season from './screens/Season';
import { CardDetail, Learn, MapScreen, Quiz, Zukan } from './screens/Tabs';
import { TabBar } from './ui';


const TAB_PATHS = [/^\/v2\/?$/, /^\/v2\/map$/, /^\/v2\/zukan$/, /^\/v2\/learn$/];

/** リニューアル版（没入デザイン）。#/v2/… 以下。進み具合・物語データ・判定ロジックは旧版と共通 */
export default function V2Shell() {
  const { progress } = useProgress();
  const { pathname } = useLocation();

  useEffect(() => {
    document.body.classList.add('v2-body');
    return () => document.body.classList.remove('v2-body');
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (!progress.profile) return <Navigate to="/welcome" replace />;
  const showTabs = /^\/v2\/(search|me|season\/[^/]+)$/.test(pathname) || TAB_PATHS.some((r) => r.test(pathname));

  return (
    <div className="v2">
      <Routes>
        <Route index element={<Home />} />
        <Route path="season/:seasonId" element={<Season />} />
        <Route path="play/:seasonId/:chapterId" element={<Play />} />
        <Route path="search" element={<Search />} />
        <Route path="map" element={<MapScreen />} />
        <Route path="zukan" element={<Zukan />} />
        <Route path="zukan/:cardId" element={<CardDetail />} />
        <Route path="learn" element={<Learn />} />
        <Route path="learn/:unitId" element={<Quiz />} />
        <Route path="me" element={<Me />} />
        <Route path="*" element={<Navigate to="/v2" replace />} />
      </Routes>
      {showTabs && <TabBar />}
    </div>
  );
}
