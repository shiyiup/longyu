import React, { useEffect, useState } from 'react';
import { PortalDeckItem, ThemeMode } from './data/designerProfile';
import { soundEngine } from './engines/soundEngine';
import { ControlDeck } from './components/ControlDeck';
import { ExperienceDrawer } from './components/ExperienceDrawer';
import { ManagementSandbox } from './components/ManagementSandbox';
import { OpticalLoupe } from './components/OpticalLoupe';
import { TicketPrinter } from './components/TicketPrinter';
import { StationView, TopTelemetryBar } from './components/TopTelemetryBar';
import { ViewportModal } from './components/ViewportModal';
import { InspectOriginRect, WorkspaceBoard } from './components/WorkspaceBoard';
import { AdvisoryViewport } from './components/viewports/AdvisoryViewport';
import { AiLabViewport } from './components/viewports/AiLabViewport';
import { NotesReaderViewport } from './components/viewports/NotesReaderViewport';
import { PortfolioViewport } from './components/viewports/PortfolioViewport';
import { SkillVaultViewport } from './components/viewports/SkillVaultViewport';

const STATION_ORDER: Record<StationView, number> = {
  desk: 0,
  management: 1,
  printer: 2,
};

/**
 * 龙御（LongYu）秩序工坊主应用入口
 * 说明：统一协调四套视觉系统、实时设计令牌推子、三大工位、五大异构卡匣光学视口与个人经历档案抽屉。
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
  const [pointerPos, setPointerPos] = useState({ x: 640, y: 360 });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty('--rhythm-radius', `${cornerRadius}px`);
    document.documentElement.style.setProperty('--rhythm-grid-alpha', String(gridStrength));
  }, [cornerRadius, gridStrength]);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      setPointerPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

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

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
  };

  /** 统一切换三大工位：记录方向用于极轻盈缓冲入场，并平滑复位顶部滚动 */
  const handleChangeStation = (nextStation: StationView) => {
    if (nextStation === activeStation) return;
    setStationDir(
      STATION_ORDER[nextStation] >= STATION_ORDER[activeStation] ? 'forward' : 'backward',
    );
    setActiveStation(nextStation);
    if (window.scrollY > 4) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleDeskOrder = () => {
    const nextType: 'tidy' | 'scatter' = isDeskTidy ? 'scatter' : 'tidy';
    const nextTidy = !isDeskTidy;
    setIsDeskTidy(nextTidy);

    if (activeStation !== 'desk') {
      handleChangeStation('desk');
      window.setTimeout(() => {
        setDeskOrderCmd((prev) => ({ type: nextType, seq: prev.seq + 1 }));
      }, 60);
    } else {
      setDeskOrderCmd((prev) => ({ type: nextType, seq: prev.seq + 1 }));
    }
  };

  const closeDeckAndJump = (station: StationView) => {
    setActiveDeck(null);
    setDeckOrigin(null);
    handleChangeStation(station);
  };

  /** 根据插入光学检视舱的不同卡匣，渲染完全独立的异构视口规则 */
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
        theme={theme}
        pointerPos={pointerPos}
      />

      <main className="atelier-main">
        <div
          key={activeStation}
          className={`station-transition-shell ${stationDir !== 'none' ? `is-dir-${stationDir}` : ''}`}
        >
          {activeStation === 'desk' && (
            <WorkspaceBoard
              orderCommand={deskOrderCmd}
              onDeskDisturbed={() => setIsDeskTidy(false)}
              activeDeckId={activeDeck?.id ?? null}
              onOpenDeck={(deck, originRect) => {
                setDeckOrigin(originRect);
                setActiveDeck(deck);
              }}
              onJumpToPrinter={() => {
                soundEngine.playDetent(2);
                handleChangeStation('printer');
              }}
              onJumpToManagement={() => {
                soundEngine.playDetent(1);
                handleChangeStation('management');
              }}
              onOpenExperience={() => setExperienceOpen(true)}
            />
          )}

          {activeStation === 'management' && (
            <ManagementSandbox
              onJumpToPrinter={() => {
                soundEngine.playDetent(2);
                handleChangeStation('printer');
              }}
            />
          )}

          {activeStation === 'printer' && <TicketPrinter />}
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
        onToggleLoupe={() => setLoupeEnabled((v) => !v)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        isDeskTidy={isDeskTidy}
        onToggleDeskOrder={handleToggleDeskOrder}
      />

      <ViewportModal
        deck={activeDeck}
        originRect={deckOrigin}
        onClose={() => {
          setActiveDeck(null);
          setDeckOrigin(null);
        }}
      >
        {renderViewportContent()}
      </ViewportModal>

      <ExperienceDrawer
        open={experienceOpen}
        onClose={() => setExperienceOpen(false)}
        onJumpToPrinter={() => handleChangeStation('printer')}
      />

      <OpticalLoupe active={loupeEnabled} pos={pointerPos} theme={theme} />
    </div>
  );
};

export default App;
