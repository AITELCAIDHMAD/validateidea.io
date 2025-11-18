import { ExpandOutlined } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import Globe from 'globe.gl';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GenericData } from '../pages/analytic-page/AnalyticPage';
import CloseIcon from './Button/CloseIcon';
import Favicon from './Button/Favicon';
import { VisitorType } from './MapTab';
// yes2233


interface GlobePoint {
  lat: number;
  lng: number;
  size: number;
  color: string;
  label: string;
  countryName: string;
  uniquePageCount: number;
  flag: string;
}



const GlobeGlMap = function GlobeGlMap({ visitors, referers }: { visitors: VisitorType[], referers: GenericData[] }) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalReady, setIsModalReady] = useState(false);
  const [isScrollEnabled, setIsScrollEnabled] = useState(false);
  const [isFullscreenScrollEnabled, setIsFullscreenScrollEnabled] = useState(false);
  const [lastTapTime, setLastTapTime] = useState(0);
  const globeContainer = useRef<HTMLDivElement>(null);
  const fullscreenGlobeContainer = useRef<HTMLDivElement>(null);
  const globe = useRef<any>(null);
  const fullscreenGlobe = useRef<any>(null);

  // Memoize image URLs
  const globeImageUrl = useMemo(() => '//unpkg.com/three-globe/example/img/earth-blue-marble.jpg', []);
  const backgroundImageUrl = useMemo(() => '//unpkg.com/three-globe/example/img/night-sky.png', []);


  // Memoize preload images function
  const preloadImages = useMemo(() => {
    const loadImage = (url: string) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = url;
      });
    };

    return () => Promise.all([
      loadImage(globeImageUrl),
      loadImage(backgroundImageUrl)
    ]);
  }, [globeImageUrl, backgroundImageUrl]);

  // Memoize HTML element creation function
  const createHtmlElement = useMemo(() => {
    return (d: VisitorType) => {
      const el = document.createElement('div');
      el.innerHTML = `
        <div style="
          color: white;
          background: rgba(0, 0, 0, 0.8);
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
          transform: translate(-50%, -100%);
          pointer-events: none;
        ">
         ${d.flag}  ${d.countryName} : ${d.uniquePageCount} visitors
        </div>
      `;
      return el;
    };
  }, []);

  // Memoize globe initialization configuration
  const initGlobeConfig = useMemo(() => {
    return (container: HTMLDivElement, isFullscreen = false) => {
      const globeInstance = new Globe(container)
        .globeImageUrl(globeImageUrl)
        .backgroundImageUrl(backgroundImageUrl)
        .width(container.clientWidth)
        .height(isFullscreen ? container.clientHeight : 700)
        .pointOfView({ lat: 46, lng: 14, altitude: 1.8 })
        .htmlElementsData([])
        .htmlElement(createHtmlElement)
        .pointsData([])
        .pointColor(() => '#1890ff')
        .pointAltitude(0)
        .pointRadius('size')
        .pointsMerge(true);

      // Optimize initial render
      globeInstance.renderer().setPixelRatio(window.devicePixelRatio || 1);

      // Configure controls
      const controls = globeInstance.controls();
      controls.enableZoom = false;
      controls.enableRotate = true;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.7;

      // Optimize camera position
      const camera = globeInstance.camera();
      camera.position.z = 200;

      // Force initial render
      globeInstance.renderer().render(globeInstance.scene(), camera);

      return globeInstance;
    };
  }, [globeImageUrl, backgroundImageUrl, createHtmlElement]);

  const cleanupGlobe = useCallback((globeInstance: any) => {
    if (globeInstance) {
      try {
        // Stop auto-rotation
        if (globeInstance.controls) {
          globeInstance.controls().autoRotate = false;
        }

        // Clear data
        globeInstance.pointsData([]);
        globeInstance.htmlElementsData([]);

        // Remove event listeners and dispose of resources
        if (globeInstance._destructor) {
          globeInstance._destructor();
        }

        // Additional cleanup for Three.js objects
        if (globeInstance.scene) {
          globeInstance.scene.clear();
        }

        if (globeInstance.renderer) {
          globeInstance.renderer.dispose();
        }
      } catch (error) {
        console.warn('Error during globe cleanup:', error);
      }
    }
  }, []);

  // Function to enable/disable scroll zoom on globe
  const toggleGlobeZoom = (globeInstance: any, enable: boolean) => {
    if (!globeInstance || !globeInstance.controls) return;

    const controls = globeInstance.controls();
    if (enable) {
      controls.enableZoom = true;
      controls.enableRotate = true;
    } else {
      controls.enableZoom = false;
      // Keep rotation enabled for better UX, just disable zoom
    }
  };

  // Function to handle globe interactions for scroll control
  const setupGlobeScrollControl = useCallback((globeInstance: any, containerElement: HTMLDivElement, setScrollState: (enabled: boolean) => void) => {
    if (!globeInstance || !containerElement) return;

    // Handle double tap/click for mobile
    const handleTap = (e: MouseEvent | TouchEvent) => {

      // Desktop behavior remains the same
      toggleGlobeZoom(globeInstance, true);
      setScrollState(true);

    };



    // Disable scroll when mouse leaves globe
    const handleMouseLeave = () => {
      toggleGlobeZoom(globeInstance, false);
      setScrollState(false);
    };

    // Add event listeners
    containerElement.addEventListener('click', handleTap);
    containerElement.addEventListener('touchend', handleTap);

    containerElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      containerElement.removeEventListener('click', handleTap);
      containerElement.removeEventListener('touchend', handleTap);

      containerElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const initGlobe = useCallback((container: HTMLDivElement, isFullscreen = false) => {
    const globeInstance = initGlobeConfig(container, isFullscreen);

    // Preload images and update loading state
    preloadImages().then(() => {
      if (globeInstance) {
        globeInstance.controls().update();
      }
    });

    return globeInstance;
  }, [initGlobeConfig, preloadImages]);

  const updateGlobeData = useCallback((globeInstance: any) => {
    if (!globeInstance) return;

    // Optimize data updates by reducing unnecessary calculations
    const pointsData = visitors.map(visitor => ({
      lat: visitor?.coordinates?.[1] || 0,
      lng: visitor?.coordinates?.[0] || 0,
      size: Math.max(0.5, Math.min(1, visitor?.uniquePageCount / 50)),
      color: '#ffffff',
      countryName: visitor?.countryName,
      flag: visitor?.flag,
      uniquePageCount: visitor?.uniquePageCount
    }));

    // Batch updates
    globeInstance
      .pointsData(pointsData)
      .htmlElementsData(pointsData);
  }, [visitors]);

  useEffect(() => {
    if (!globe.current && globeContainer.current) {

      // Initialize globe with a slight delay to allow React to render loading state
      requestAnimationFrame(() => {
        if (globeContainer.current) {
          globe.current = initGlobe(globeContainer.current);

          // Setup scroll control after globe is initialized
          if (globe.current) {
            setupGlobeScrollControl(globe.current, globeContainer.current, setIsScrollEnabled);
          }
        }
      });

      // Optimize resize handler
      const handleResize = () => {
        if (globeContainer.current && globe.current) {
          globe.current.width(globeContainer.current.clientWidth);
        }
      };

      // Use ResizeObserver instead of window resize event
      const resizeObserver = new ResizeObserver(handleResize);
      if (globeContainer.current) {
        resizeObserver.observe(globeContainer.current);
      }

      return () => {
        resizeObserver.disconnect();
        cleanupGlobe(globe.current);
        globe.current = null;
      };
    }
  }, []);

  // Optimize modal globe initialization
  useEffect(() => {
    if (!isModalVisible) {
      setIsModalReady(false);
      return;
    }

    const initModalGlobe = () => {
      if (fullscreenGlobeContainer.current) {
        cleanupGlobe(fullscreenGlobe.current);
        fullscreenGlobe.current = initGlobe(fullscreenGlobeContainer.current, true);
        updateGlobeData(fullscreenGlobe.current);

        // Setup scroll control for fullscreen globe
        if (fullscreenGlobe.current) {
          setupGlobeScrollControl(fullscreenGlobe.current, fullscreenGlobeContainer.current, setIsFullscreenScrollEnabled);
        }

        // Force resize after initialization to ensure proper rendering
        setTimeout(() => {
          window.dispatchEvent(new Event('resize'));
          setIsModalReady(true);
        }, 300);
      }
    };

    // Delay initialization slightly to ensure modal is fully rendered
    setTimeout(initModalGlobe, 100);

    return () => {
      cleanupGlobe(fullscreenGlobe.current);
      fullscreenGlobe.current = null;
      setIsFullscreenScrollEnabled(false);
    };

  }, [isModalVisible, setupGlobeScrollControl, cleanupGlobe, initGlobe, updateGlobeData]);

  // Optimize data updates
  useEffect(() => {
    requestAnimationFrame(() => {
      if (globe.current) {
        updateGlobeData(globe.current);
      }
      if (isModalVisible && isModalReady && fullscreenGlobe.current) {
        updateGlobeData(fullscreenGlobe.current);
      }
    });

  }, [visitors, isModalVisible, isModalReady, updateGlobeData]);

  // Reset scroll state when modal closes
  useEffect(() => {
    if (!isModalVisible) {
      setIsFullscreenScrollEnabled(false);
    }
  }, [isModalVisible]);

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      cleanupGlobe(globe.current);
      cleanupGlobe(fullscreenGlobe.current);
      globe.current = null;
      fullscreenGlobe.current = null;
    };
  }, []);

  const showModal = () => setIsModalVisible(true);
  const handleCancel = () => {
    cleanupGlobe(fullscreenGlobe.current);
    fullscreenGlobe.current = null;
    setIsModalVisible(false);
  };



  return (
    <div className="bg-white h-full dark:bg-main-dark2 rounded-[8px] shadow-sm mb-[24px]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-[16px] mb-[16px] px-[8px] md:px-[16px] gap-[12px] md:gap-0">
        <div className="text-[12px] md:text-[14px] text-gray-500 dark:text-gray-400 flex flex-wrap items-center gap-1">
          <span className="font-bold text-black dark:text-white">{visitors?.reduce((sum, visitor) => sum + Number(visitor.uniquePageCount), 0)}</span>
          <span>unique visitors from</span>
          <span className="font-bold text-black dark:text-white">{visitors.length}</span>
          <span>countries •</span>
          <span className="font-bold text-black dark:text-white">{referers.length}</span>
          <span>referrers</span>
          <div className="flex items-center gap-1 overflow-x-auto max-w-full">
            <span>[</span>
            {
              referers.slice(0, 10).map((referer, index) => (
                <span
                  data-tooltip-id="global"
                  data-tooltip-content={referer.name}
                  key={referer.name}
                  className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 flex-shrink-0"
                >
                  <Favicon domain={referer.name} />
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{referer.uniquePageCount}</span>
                </span>
              ))
            }
            {referers.length > 10 && (
              <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">+{referers.length - 10} more</span>
            )}
            <span>]</span>
          </div>
        </div>
        <Button
          data-tooltip-id="global"
          data-tooltip-content="Fullscreen"
          onClick={showModal}
          className="w-full md:w-auto bg-blue-700 hover:bg-blue-800 text-white dark:bg-blue-600 dark:text-white dark:hover:bg-blue-700 px-[12px] md:px-[16px] py-[6px] md:py-[8px] h-auto text-[12px] md:text-[14px] font-bold shadow-md rounded-md transition-all duration-200 flex items-center justify-center md:justify-start gap-[8px]"
        >
          <ExpandOutlined />
          Fullscreen
        </Button>
      </div>

      <div className="relative">


        {/* Scroll control overlay */}
        {!isScrollEnabled && (
          <div className="absolute inset-0 flex items-end justify-center z-20 bg-black bg-opacity-5 rounded-[4px] pointer-events-none pb-[16px]">
            <div className="bg-white dark:bg-main-dark2 px-[16px] py-[8px] rounded-[4px] shadow-lg">
              <p className="text-[12px] md:text-[14px] text-gray-700 dark:text-gray-300 text-center">
                Click or Ctrl+scroll to enable zoom
              </p>
            </div>
          </div>
        )}

        <div
          ref={globeContainer}
          className="h-full w-full rounded-[4px] overflow-hidden"
          style={{ position: 'relative' }}
        />
      </div>

      <Modal
        maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
        closeIcon={<CloseIcon />}
        title="3D Globe - Fullscreen View"
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        width="90%"
        styles={{
          body: { padding: '0px', height: '80vh', overflow: 'hidden' },
          mask: { backgroundColor: 'rgba(0, 0, 0, 0.65)' }
        }}
        style={{ top: '20px' }}
        centered
        className="globe-fullscreen-modal"
        destroyOnClose={true}
        afterOpenChange={(visible) => {
          if (visible) {
            // Force multiple resize events to ensure proper rendering
            setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
            setTimeout(() => window.dispatchEvent(new Event('resize')), 300);
            setTimeout(() => window.dispatchEvent(new Event('resize')), 500);
          }
        }}
      >
        <div className="relative">
          {/* Fullscreen scroll control overlay */}
          {!isFullscreenScrollEnabled && isModalReady && (
            <div className="absolute bottom-[16px] left-[16px] right-[16px] flex items-center justify-center z-20 pointer-events-none">
              <div className="bg-white dark:bg-main-dark2 px-[16px] py-[8px] rounded-[4px] shadow-lg">
                <p className="text-[12px] md:text-[14px] text-gray-700 dark:text-gray-300 text-center">
                  Click or Ctrl+scroll to enable zoom
                </p>
              </div>
            </div>
          )}

          <div
            ref={fullscreenGlobeContainer}
            className="h-[80vh] w-full"
            style={{ position: 'relative', backgroundColor: '#000' }}
          />
        </div>
      </Modal>
    </div>
  );
};

export default GlobeGlMap;
