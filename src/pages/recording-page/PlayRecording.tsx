import { ReloadOutlined, RightCircleOutlined } from '@ant-design/icons';
import { Button, Empty, Modal, Spin } from 'antd';
import { useCallback, useEffect, useRef, useState } from 'react';
import rrwebPlayer from 'rrweb-player';
import 'rrweb-player/dist/style.css';
import { useGlobal } from '../../context/globalContext';
import { useTheme } from '../../context/ThemeContext';
import CloseIcon from '../../ui-components/Button/CloseIcon';
import './rrweb.css';

// eslint-disable-next-line react-refresh/only-export-components
export default ({ events, onShowNext, isLoading, enableShowNextRecording = false, setIsCurrentRecordingPlaying }: { events: any[] | null, onShowNext?: () => void, isLoading: boolean, enableShowNextRecording?: boolean, setIsCurrentRecordingPlaying?: (isPlaying: boolean) => void }) => {
  const playerRef = useRef<HTMLDivElement | null>(null);
  const playerInstanceRef = useRef<any>(null);
  const [showEndControls, setShowEndControls] = useState(false);

  const setCurrentTime = useGlobal(state => state.setCurrentTime);
  const moveToTime = useGlobal(state => state.moveToTime);

  const { darkMode } = useTheme();

  const watcherRef = useRef<NodeJS.Timeout | null>(null);
  const timeWatcherRef = useRef<NodeJS.Timeout | null>(null);




  const clearPlayer = useCallback(() => {
    if (playerInstanceRef.current) {
      playerInstanceRef.current.pause();
      playerInstanceRef.current.destroy?.();
      playerInstanceRef.current = null;

      // Clear the container
      if (playerRef.current) {
        playerRef.current.innerHTML = '';
      }
    }
  }, []);

  const initPlayer = useCallback(() => {
    if (!playerRef.current || !events || events.length < 2) return;


    // Cleanup existing player instance and watchers
    clearPlayer();

    // Clear existing watchers
    if (watcherRef.current) {
      clearInterval(watcherRef.current);
      watcherRef.current = null;
    }
    if (timeWatcherRef.current) {
      clearInterval(timeWatcherRef.current);
      timeWatcherRef.current = null;
    }

    // Ensure the container is empty before creating new player
    playerRef.current.innerHTML = '';


    setIsCurrentRecordingPlaying?.(true);
    // Create new player
    const player = new rrwebPlayer({
      target: playerRef.current,

      props: {
        events: events,
        showController: true,
        inactiveColor: darkMode ? '#facc15' : '#fef08a',
        autoPlay: true,
        width: window.innerWidth < 768 ? window.innerWidth - 32 : 730,
        // Adjust height calculation to leave room for controls
        height: window.innerWidth < 768 ? Math.min((window.innerWidth - 32) * 0.5625, window.innerHeight - 120) : 400,
        speedOption: window.innerWidth < 768 ? [1, 2] : [1, 2, 4],
        skipInactive: true,
        speed: 2
      }
    });

    const savedSpeed = Number(localStorage.getItem('recording-speed') || '2');
    if (savedSpeed) player?.setSpeed(savedSpeed)
    else player?.setSpeed(2);


    const originalSetSpeed = player?.getReplayer()?.speedService?.send.bind(player?.getReplayer()?.speedService);
    player.getReplayer().speedService.send = (event: any) => {
      const speed = event?.payload?.speed;
      console.log("User set speed", speed);
      if (speed == 1 || speed == 2 || speed == 4) {
        localStorage.setItem('recording-speed', speed.toString() || '2');
      }

      originalSetSpeed?.(event);
    };



    player?.getReplayer()?.on('finish', () => {
      // Watch for playback end if next recording enabled
      if (enableShowNextRecording) {
        setShowEndControls(true);
      }

      setIsCurrentRecordingPlaying?.(false);
    });

    playerInstanceRef.current = player;

    const replayer = player.getReplayer();
    // Watch for current time to sync with activities
    timeWatcherRef.current = setInterval(() => {
      const currentTime = replayer.getCurrentTime();
      setCurrentTime(currentTime);
    }, 100); // Update every 100ms

  }, [events, darkMode, enableShowNextRecording, setCurrentTime, clearPlayer, setIsCurrentRecordingPlaying]);


  useEffect(() => {
    if (events == null) {
      // Ensure we clean up everything
      clearPlayer();
      if (watcherRef.current) {
        clearInterval(watcherRef.current);
        watcherRef.current = null;
      }
      if (timeWatcherRef.current) {
        clearInterval(timeWatcherRef.current);
        timeWatcherRef.current = null;
      }
      if (playerRef.current) {
        playerRef.current.innerHTML = '';
      }
      setIsCurrentRecordingPlaying?.(false);
      return;
    }

    if (events && events.length < 2 && enableShowNextRecording) {
      setShowEndControls(true);
    }

  }, [events, clearPlayer, setIsCurrentRecordingPlaying, enableShowNextRecording]);

  const renderTemplate = useCallback((isLoading: boolean) => {
    return (
      <div className="m-2 rounded-[16px] flex flex-col items-center justify-center h-fit min-h-[300px] md:min-h-[400px] bg-white dark:bg-main-dark2 border-2 border-gray-300 dark:border-gray-600">
        <div className="flex flex-col items-center justify-center space-y-4 p-8">
          {isLoading ? (
            <Spin size="large" />
          ) : (<><Empty description="No Recording to Play"></Empty></>)}
        </div>
      </div>
    );
  }, []);

  useEffect(() => {
    // Always clear the player when loading state changes
    if (isLoading) {
      clearPlayer();
      if (playerRef.current) {
        playerRef.current.innerHTML = '';
      }
      return;
    }

    // Only initialize player when not loading and we have events
    if (!isLoading && events && events.length > 2) {
      initPlayer();
    }

    return () => {
      clearPlayer();
      if (watcherRef.current) {
        clearInterval(watcherRef.current);
        watcherRef.current = null;
      }
      if (timeWatcherRef.current) {
        clearInterval(timeWatcherRef.current);
        timeWatcherRef.current = null;
      }
    };
  }, [events, darkMode, enableShowNextRecording, setCurrentTime, initPlayer, isLoading, clearPlayer]);

  // Watch for moveToTime changes and update player position
  useEffect(() => {
    if (moveToTime !== null && playerInstanceRef.current) {
      try {
        playerInstanceRef.current.goto(moveToTime);
      } catch (error) {
        console.error('Error seeking to time:', error);
      }
    }
  }, [moveToTime]);

  const handleShowNext = useCallback(() => {
    clearPlayer();
    onShowNext?.();
    setShowEndControls(false);

  }, [onShowNext, setShowEndControls, clearPlayer]);

  return (
    <div className="w-full h-full rounded-[16px] ">
      <div className="w-full h-full">
        <div className="relative rounded-[16px] h-full">
          {isLoading && (
            <div className="absolute inset-0 z-[200] bg-white dark:bg-main-dark2">
              {renderTemplate(true)}
            </div>
          )}
          {!isLoading && events === null && renderTemplate(false)}
          {!isLoading && events !== null && (
            <>
              {events.length > 2 ? (
                <div
                  ref={playerRef}
                  className="rounded-[16px] w-full h-full z-[100] bg-white dark:bg-main-dark2 flex flex-col justify-center relative"
                  style={{
                    maxHeight: '100vh',
                    '--rr-player-margin-bottom': '80px'
                  } as React.CSSProperties}
                />
              ) : (
                renderTemplate(false)
              )}
            </>
          )}
        </div>
      </div>

      <Modal
        maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
        closeIcon={<CloseIcon />}
        title={`${(events || [])?.length < 2 ? "No User Interactions for this session" : "Session Ended"}`}
        open={showEndControls}
        onCancel={() => setShowEndControls(false)}
        footer={[
          <div key="footer-container" className="mt-[20px] flex flex-col sm:flex-row justify-center items-center  w-full gap-2">
            <Button
              data-tooltip-id="global"
              data-tooltip-content="Replay Current"
              disabled={(events || [])?.length < 2}
              key="replay"
              className="w-full sm:w-auto" // Ensure consistent width
              onClick={() => { setShowEndControls(false); initPlayer(); }}
            >
              <ReloadOutlined className="mr-2" /> Replay Current
            </Button>
            <Button
              data-tooltip-id="global"
              data-tooltip-content="Play Next Session"
              key="next"
              type="primary"
              className="w-full" // Ensure consistent width
              style={{ backgroundColor: '#4CAF50' }}
              onClick={() => { handleShowNext(); }}
            >
              <RightCircleOutlined className="mr-2 font-bold" /> Play Next Session
            </Button>
          </div>
        ]}
        centered
        className="[&_.ant-modal-close]:hover:bg-transparent"
        bodyStyle={{

          alignItems: 'center'
        }}
        width={400}
      >
      </Modal>
    </div>
  );
};
