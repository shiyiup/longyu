import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { PortalDeckItem, PortalDeckType, ThemeMode } from './data/designerProfile';
import { soundEngine } from './engines/soundEngine';
import { ControlDeck } from './components/ControlDeck';
import { OpticalLoupe } from './components/OpticalLoupe';
import { StationView, TopTelemetryBar } from './components/TopTelemetryBar';
import { ViewportModal } from './components/ViewportModal';
import { InspectOriginRect, WorkspaceBoard } from './components/WorkspaceBoard';

const STATION_ORDER: Record<StationView, number> = {
  desk: 0,
  management: 1,
  printer: 2,
};

/** 非首屏工位与五大光学视口按需加载器（支持悬停静默预取，大幅缩减首屏 JS 体积） */
const loadManagementSandbox = () => import('./components/ManagementSandbox');
const loadTicketPrinter = () => import('./components/TicketPrinter');
const loadExperienceDrawer = () => import('./components/ExperienceDrawer');

const VIEWPORT_LOADERS: Record<PortalDeckType, () => Promise<unknown>> = {
  portfolio: () => import('./components/viewports/PortfolioViewport'),
  ailab: () => import('./components/viewports/AiLabViewport'),
  skills: () => import('./components/viewports/SkillVaultViewport'),
  notes: () => import('./components/viewports/NotesReaderViewport'),
  advisory: () => import('./components/viewports/AdvisoryViewport'),
};

const ManagementSandbox = lazy(() =>
  loadManagementSandbox().then((m) => ({ default: m.ManagementSandbox })),
);
const TicketPrinter = lazy(() =>
  loadTicketPrinter().then((m) => ({ default: m.TicketPrinter })),
);
const ExperienceDrawer = lazy(() =>
  loadExperienceDrawer().then((m) => ({ default: m.ExperienceDrawer })),
);
const PortfolioViewport = lazy(() =>
  import('./components/viewports/PortfolioViewport').then((m) => ({
    default: m.PortfolioViewport,
  })),
);
const AiLabViewport = lazy(() =>
  import('./components/viewports/AiLabViewport').then((m) => ({ default: m.AiLabViewport })),
);
const SkillVaultViewport = lazy(() =>
  import('./components/viewports/SkillVaultViewport').then((m) => ({
    default: m.SkillVaultViewport,
  })),
);
const NotesReaderViewport = lazy(() =>
  import('./components/viewports/NotesReaderViewport').then((m) => ({
    default: m.NotesReaderViewport,
  })),
);
const AdvisoryViewport = lazy(() =>
  import('./components/viewports/AdvisoryViewport').then((m) => ({
    default: m.AdvisoryViewport,
  })),
);

/**
 * 龙御（LongYu）秩序工坊主应用入口
 * 说明：统一协调四套视觉系统、实时设计令牌推子、三大工位、五大异构卡匣光学视口与个人经历档案抽屉；
 *       非首屏模块按需拆包加载，实时指针坐标下沉至 DOM 零重渲染通道。
 */
export const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>('swiss');
  const [activeStation, setActiveStation] = useState<StationView>('desk');
  const [stationDir, setStationDir] = useState<'forward' | 'backward' | 'none'>('none');
  const [cornerRadius, setCornerRadius] = useState(6);
  const [gridStrength, setGridStrength] = useState(1);
  const [loupeEnabled, setLoupeEnabled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isDeskTidy, setIsDeskTidy] = useState(false);
  const [deskOrderCmd, setDeskOrderCmd] = useState<{ type: 'tidy' | 'scatter'; seq: number }>({
    type: 'tidy',
    seq: 0,
  });
  const [activeDeck, setActiveDeck] = useState<PortalDeckItem | null>(null);
  const [deckOrigin, setDeckOrigin] = useState<InspectOriginRect | null>(null);
  const [experienceOpen, setExperienceOpen] = useState(false);
  const [experienceMounted, setExperienceMounted] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty('--rhythm-radius', `${cornerRadius}px`);
    document.documentElement.style.setProperty('--rhythm-grid-alpha', String(gridStrength));
  }, [cornerRadius, gridStrength]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (experienceOpen) {
          setExperienceOpen(false);
        } else if (activeDeck) {
          setActiveDeck(null);
          setDeckOrigin(null);
        } else if (loupeEnabled) {
          setLoupeEnabled(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [experienceOpen, activeDeck, loupeEnabled]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  /** 统一切换三大工位：记录方向用于极轻盈缓冲入场，并平滑复位顶部滚动 */
  const handleChangeStation = useCallback((nextStation: StationView) => {
    setActiveStation((curr) => {
      if (nextStation === curr) return curr;
      setStationDir(STATION_ORDER[nextStation] >= STATION_ORDER[curr] ? 'forward' : 'backward');
      return nextStation;
    });
    if (window.scrollY > 4) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  /** 悬停导航标签时静默预加载目标工位代码分包，点击零感知秒开 */
  const handlePreloadStation = useCallback((station: StationView) => {
    if (station === 'management') {
      void loadManagementSandbox();
    } else if (station === 'printer') {
      void loadTicketPrinter();
    }
  }, []);

  /** 悬停或触碰卡匣时静默预加载对应异构视口分包 */
  const handlePreloadDeck = useCallback((deckId: PortalDeckType) => {
    void VIEWPORT_LOADERS[deckId]();
  }, []);

  const handlePreloadExperience = useCallback(() => {
    void loadExperienceDrawer();
  }, []);

  const handleToggleDeskOrder = useCallback(() => {
    setIsDeskTidy((prevTidy) => {
      const nextType: 'tidy' | 'scatter' = prevTidy ? 'scatter' : 'tidy';
      if (activeStation !== 'desk') {
        handleChangeStation('desk');
        window.setTimeout(() => {
          setDeskOrderCmd((prev) => ({ type: nextType, seq: prev.seq + 1 }));
        }, 60);
      } else {
        setDeskOrderCmd((prev) => ({ type: nextType, seq: prev.seq + 1 }));
      }
      return !prevTidy;
    });
  }, [activeStation, handleChangeStation]);

  const closeDeckAndJump = useCallback(
    (station: StationView) => {
      setActiveDeck(null);
      setDeckOrigin(null);
      handleChangeStation(station);
    },
    [handleChangeStation],
  );

  const handleDeskDisturbed = useCallback(() => setIsDeskTidy(false), []);

  const handleOpenDeck = useCallback((deck: PortalDeckItem, originRect: InspectOriginRect) => {
    setDeckOrigin(originRect);
    setActiveDeck(deck);
  }, []);

  const handleJumpToPrinter = useCallback(() => {
    soundEngine.playDetent(2);
    handleChangeStation('printer');
  }, [handleChangeStation]);

  const handleJumpToManagement = useCallback(() => {
    soundEngine.playDetent(1);
    handleChangeStation('management');
  }, [handleChangeStation]);

  const handleOpenExperience = useCallback(() => {
    setExperienceMounted(true);
    setExperienceOpen(true);
  }, []);

  const handleToggleLoupe = useCallback(() => setLoupeEnabled((v) => !v), []);

  const handleCloseDeck = useCallback(() => {
    setActiveDeck(null);
    setDeckOrigin(null);
  }, []);

  /** 根据插入光学检视舱的不同卡匣，按需渲染完全独立的异构视口规则 */
  const renderViewportContent = () => {
    if (!activeDeck) return null;
    switch (activeDeck.id) {
      case 'portfolio':
        return <PortfolioViewport onJumpToPrinter={() => closeDeckAndJump('printer')} />;
      case 'ailab':
        return <AiLabViewport onJumpToPrinter={() => closeDeckAndJump('printer')} />;
      case 'skills':
        return <SkillVaultViewport />;
      case 'notes':
        return <NotesReaderViewport />;
      case 'advisory':
        return (
          <AdvisoryViewport
            onJumpToManagement={() => closeDeckAndJump('management')}
            onJumpToPrinter={() => closeDeckAndJump('printer')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="atelier-app">
      <div className="paper-grain-overlay" aria-hidden="true" />

      <TopTelemetryBar
        activeStation={activeStation}
        onChangeStation={handleChangeStation}
        onPreloadStation={handlePreloadStation}
        theme={theme}
      />

      <main className="atelier-main">
        <div
          key={activeStation}
          className={`station-transition-shell ${stationDir !== 'none' ? `is-dir-${stationDir}` : ''}`}
        >
          {activeStation === 'desk' && (
            <WorkspaceBoard
              orderCommand={deskOrderCmd}
              onDeskDisturbed={handleDeskDisturbed}
              activeDeckId={activeDeck?.id ?? null}
              onOpenDeck={handleOpenDeck}
              onPreloadDeck={handlePreloadDeck}
              onPreloadExperience={handlePreloadExperience}
              onJumpToPrinter={handleJumpToPrinter}
              onJumpToManagement={handleJumpToManagement}
              onOpenExperience={handleOpenExperience}
            />
          )}

          {activeStation === 'management' && (
            <Suspense fallback={<div className="station-lazy-fallback">加载管理平衡仪…</div>}>
              <ManagementSandbox onJumpToPrinter={handleJumpToPrinter} />
            </Suspense>
          )}

          {activeStation === 'printer' && (
            <Suspense fallback={<div className="station-lazy-fallback">加载活字印票台…</div>}>
              <TicketPrinter />
            </Suspense>
          )}
        </div>
      </main>

      <ControlDeck
        theme={theme}
        onChangeTheme={setTheme}
        cornerRadius={cornerRadius}
        onChangeCornerRadius={setCornerRadius}
        gridStrength={gridStrength}
        onChangeGridStrength={setGridStrength}
        loupeEnabled={loupeEnabled}
        onToggleLoupe={handleToggleLoupe}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        isDeskTidy={isDeskTidy}
        onToggleDeskOrder={handleToggleDeskOrder}
      />

      <ViewportModal deck={activeDeck} originRect={deckOrigin} onClose={handleCloseDeck}>
        <Suspense fallback={<div className="viewport-lazy-fallback">载入光学视口模块…</div>}>
          {renderViewportContent()}
        </Suspense>
      </ViewportModal>

      {experienceMounted && (
        <Suspense fallback={null}>
          <ExperienceDrawer
            open={experienceOpen}
            onClose={() => setExperienceOpen(false)}
            onJumpToPrinter={() => handleChangeStation('printer')}
          />
        </Suspense>
      )}

      <OpticalLoupe active={loupeEnabled} theme={theme} />
    </div>
  );
};

export default App;
