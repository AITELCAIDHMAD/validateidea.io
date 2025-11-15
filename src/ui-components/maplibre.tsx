import { ExpandOutlined } from '@ant-design/icons';
import { Button, Modal } from 'antd';
import { Map, Marker, NavigationControl, Popup } from 'maplibre-gl';
import { useEffect, useMemo, useRef, useState } from 'react';
import { GenericData } from '../pages/analytic-page/AnalyticPage';
import CloseIcon from './Button/CloseIcon';
import Favicon from './Button/Favicon';
import { VisitorType } from './MapTab';

export default function MapLibreMap({ visitors, referers }: { visitors: VisitorType[], referers: GenericData[] }) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const fullscreenMapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<Map | null>(null);
  const fullscreenMap = useRef<Map | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const fullscreenMarkersRef = useRef<Marker[]>([]);
  const popupsRef = useRef<Popup[]>([]);
  const fullscreenPopupsRef = useRef<Popup[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isScrollEnabled, setIsScrollEnabled] = useState(false);
  const [isFullscreenScrollEnabled, setIsFullscreenScrollEnabled] = useState(false);

  // Memoize toggleScrollZoom function since it doesn't depend on any state
  const toggleScrollZoom = useMemo(() => (mapInstance: Map | null, enable: boolean) => {
    if (!mapInstance) return;
    if (enable) {
      mapInstance.scrollZoom.enable();
    } else {
      mapInstance.scrollZoom.disable();
    }
  }, []);

  // Memoize setupScrollControl since it only depends on toggleScrollZoom
  const setupScrollControl = useMemo(() => (
    mapInstance: Map | null,
    setScrollState: (enabled: boolean) => void
  ) => {
    if (!mapInstance) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e?.preventDefault();
        toggleScrollZoom(mapInstance, true);
        setScrollState(true);
      }
    };

    const handleMouseLeave = () => {
      toggleScrollZoom(mapInstance, false);
      setScrollState(false);
    };

    mapInstance.getContainer().addEventListener('wheel', handleWheel);
    mapInstance.getContainer().addEventListener('mouseleave', handleMouseLeave);

    return () => {
      mapInstance.getContainer().removeEventListener('wheel', handleWheel);
      mapInstance.getContainer().removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [toggleScrollZoom]);

  // Memoize addMarkersToMap since it only depends on visitors and isMobile
  const addMarkersToMap = useMemo(() => (
    mapInstance: Map | null,
    markersRefArray: React.MutableRefObject<Marker[]>,
    popupsRefArray: React.MutableRefObject<Popup[]>
  ) => {
    if (!mapInstance) return;

    // Clear existing markers and popups
    markersRefArray.current.forEach(marker => {
      if (marker.getPopup()) {
        marker.getPopup()?.remove();
      }
      marker.remove();
    });
    popupsRefArray.current.forEach(popup => popup.remove());
    markersRefArray.current = [];
    popupsRefArray.current = [];

    // Add new markers
    visitors.forEach(visitor => {
      const el = document.createElement('div');
      el.className = 'visitor-marker';
      const markerSize = Math.max(20, Math.min(40, visitor.uniquePageCount / 5));

      el.style.width = `${markerSize}px`;
      el.style.height = `${markerSize}px`;
      el.style.borderRadius = '50%';
      el.style.backgroundColor = 'rgba(24, 144, 255, 0.8)';
      el.style.border = '2px solid white';
      el.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';

      // Create marker first
      const marker = new Marker(el)
        .setLngLat(visitor?.coordinates || [0, 0])
        .addTo(mapInstance);

      // Create and add popup separately
      const popup = new Popup({
        offset: 25,
        closeButton: false,
        className: 'custom-popup',
        maxWidth: '300px',
        closeOnClick: false,
        closeOnMove: false,
        anchor: 'bottom'
      })
        .setLngLat(visitor?.coordinates || [0, 0])
        .setHTML(`
          <div class="text-sm dark:text-black">
            <strong class="text-[12px]">${visitor.flag} ${visitor.countryName}</strong>
            <p class="text-[12px]">${visitor?.uniquePageCount} visitor${visitor?.uniquePageCount !== 1 ? 's' : ''}</p>
          </div>
        `)
        .addTo(mapInstance);

      markersRefArray.current.push(marker);
      popupsRefArray.current.push(popup);
    });
  }, [visitors]);

  // Initialize map when component mounts
  useEffect(() => {
    if (map.current) return; // initialize map only once

    if (mapContainer.current) {
      // Ensure container has proper dimensions before initializing
      const container = mapContainer.current;
      container.style.width = '100%';
      container.style.height = '600px';

      map.current = new Map({
        container: container,
        style: 'https://demotiles.maplibre.org/style.json',
        center: [0, 20],
        zoom: 1.1,
        scrollZoom: false, // Disable scroll zoom by default
        touchZoomRotate: true,
        touchPitch: false,
        dragRotate: false,
        pitchWithRotate: false
      });

      // Add navigation controls - position based on screen size
      map.current.addControl(new NavigationControl(), 'top-right');

      // Setup scroll control
      let cleanupScrollControl: (() => void) | undefined;
      map.current.on('load', () => {
        cleanupScrollControl = setupScrollControl(map.current, setIsScrollEnabled);
      });

      // Add responsive handling
      const handleResize = () => {
        if (map.current) {
          // Force container dimensions update
          if (mapContainer.current) {
            mapContainer.current.style.width = '100%';
            mapContainer.current.style.height = '600px';
          }
          map.current.resize();
        }
      };

      window.addEventListener('resize', handleResize);

      // Wait for map to load and then force a resize to ensure full width
      map.current.on('load', () => {
        setTimeout(() => {
          map.current?.resize();
        }, 100);
      });

      return () => {
        window.removeEventListener('resize', handleResize);
        if (cleanupScrollControl) {
          cleanupScrollControl();
        }
      };
    }

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  // Initialize fullscreen map when modal is opened
  useEffect(() => {
    if (!isModalVisible) return;


    const timer = setTimeout(() => {
      if (!fullscreenMapContainer.current) {
        console.error("Fullscreen map container not found");
        return;
      }

      // Clean up any existing map instance
      if (fullscreenMap.current) {
        fullscreenMap.current.remove();
        fullscreenMap.current = null;
      }

      fullscreenMarkersRef.current = [];
      fullscreenPopupsRef.current = [];

      try {

        // Ensure container has proper dimensions
        const container = fullscreenMapContainer.current;
        container.style.width = '100%';
        container.style.height = '80vh';

        fullscreenMap.current = new Map({
          container: container,
          style: 'https://demotiles.maplibre.org/style.json',
          center: map.current?.getCenter() || [0, 20],
          zoom: map.current?.getZoom() || 1.5,
          scrollZoom: false, // Disable scroll zoom by default
          touchZoomRotate: true,
          touchPitch: false,
          dragRotate: false,
          pitchWithRotate: false
        });

        fullscreenMap.current.addControl(new NavigationControl(), 'top-right');

        // Setup scroll control for fullscreen map
        let cleanupFullscreenScrollControl: (() => void) | undefined;
        fullscreenMap.current.on('load', () => {
          cleanupFullscreenScrollControl = setupScrollControl(fullscreenMap.current, setIsFullscreenScrollEnabled);
        });

        // Multiple resize attempts to ensure proper rendering
        const performResize = () => {
          if (fullscreenMap.current) {
            fullscreenMap.current.resize();
          }
        };

        // Immediate resize
        performResize();

        // Delayed resizes to handle any timing issues
        setTimeout(performResize, 100);
        setTimeout(performResize, 300);
        setTimeout(performResize, 500);

        fullscreenMap.current.once('load', () => {
          performResize();
          if (fullscreenMap.current) {
            addMarkersToMap(fullscreenMap.current, fullscreenMarkersRef, fullscreenPopupsRef);
          }
        });

        return () => {
          if (cleanupFullscreenScrollControl) {
            cleanupFullscreenScrollControl();
          }
        };
      } catch (error) {
        console.error("Error initializing fullscreen map:", error);
      }
    }, 400); // Increased timeout for modal to fully render

    return () => {
      clearTimeout(timer);
      // Clean up fullscreen markers and popups
      fullscreenMarkersRef.current.forEach(marker => {
        if (marker.getPopup()) {
          marker.getPopup()?.remove();
        }
        marker.remove();
      });
      fullscreenPopupsRef.current.forEach(popup => popup.remove());
      fullscreenMarkersRef.current = [];
      fullscreenPopupsRef.current = [];

      if (fullscreenMap.current) {
        fullscreenMap.current.remove();
        fullscreenMap.current = null;
      }
      setIsFullscreenScrollEnabled(false);
    };
  }, [isModalVisible]);

  // Update markers when visitors data changes
  useEffect(() => {
    // Always update main map markers
    addMarkersToMap(map.current, markersRef, popupsRef);

    // Only update fullscreen markers if modal is visible and map exists
    if (isModalVisible && fullscreenMap.current) {
      // Check if map is loaded before adding markers
      if (fullscreenMap.current.loaded()) {
        addMarkersToMap(fullscreenMap.current, fullscreenMarkersRef, fullscreenPopupsRef);
      } else {
        fullscreenMap.current.once('load', () => {
          addMarkersToMap(fullscreenMap.current, fullscreenMarkersRef, fullscreenPopupsRef);
        });
      }
    }
  }, [visitors, isModalVisible]);

  // Clean up tooltips when component unmounts
  useEffect(() => {
    return () => {
      const tooltips = document.querySelectorAll('.marker-tooltip');
      tooltips.forEach(tooltip => {
        if (tooltip.parentNode) {
          tooltip?.parentNode?.removeChild(tooltip);
        }
      });
    };
  }, []);

  // Cleanup all MapLibre objects when component unmounts
  useEffect(() => {
    return () => {
      // Clean up main map markers and popups
      markersRef.current.forEach(marker => {
        if (marker.getPopup()) {
          marker.getPopup()?.remove();
        }
        marker.remove();
      });
      popupsRef.current.forEach(popup => popup.remove());
      markersRef.current = [];
      popupsRef.current = [];

      // Clean up fullscreen map markers and popups
      fullscreenMarkersRef.current.forEach(marker => {
        if (marker.getPopup()) {
          marker.getPopup()?.remove();
        }
        marker.remove();
      });
      fullscreenPopupsRef.current.forEach(popup => popup.remove());
      fullscreenMarkersRef.current = [];
      fullscreenPopupsRef.current = [];

      // Clean up main map
      if (map.current) {
        map.current.remove();
        map.current = null;
      }

      // Clean up fullscreen map
      if (fullscreenMap.current) {
        fullscreenMap.current.remove();
        fullscreenMap.current = null;
      }

      // Clean up any remaining tooltips
      const tooltips = document.querySelectorAll('.marker-tooltip, .custom-popup');
      tooltips.forEach(tooltip => {
        if (tooltip.parentNode) {
          tooltip.parentNode.removeChild(tooltip);
        }
      });
    };
  }, []);

  // Reset scroll state when modal closes
  useEffect(() => {
    if (!isModalVisible) {
      setIsFullscreenScrollEnabled(false);
    }
  }, [isModalVisible]);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  return (
    <div className="bg-white dark:bg-main-dark2 rounded-[8px] shadow-sm mb-[24px]">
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
                Ctrl+scroll to enable zoom
              </p>
            </div>
          </div>
        )}

        <div
          ref={mapContainer}
          className={`h-[600px] w-full rounded-[4px] overflow-hidden block`}
          style={{
            position: 'relative',
            width: '100%',
            minWidth: '100%'
          }}
        />
      </div>

      <Modal
        maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
        closeIcon={<CloseIcon />}
        title={"Visitor Map - Fullscreen View"}
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        width={"90%"}
        style={{ top: '20px' }}
        centered={true}
        className="map-fullscreen-modal"
        destroyOnClose={true}
        afterOpenChange={(visible) => {
          if (visible) {
            // Multiple resize events to ensure proper rendering
            setTimeout(() => {
              window.dispatchEvent(new Event('resize'));
              if (fullscreenMap.current) {
                fullscreenMap.current.resize();
              }
            }, 100);
            setTimeout(() => {
              if (fullscreenMap.current) {
                fullscreenMap.current.resize();
              }
            }, 300);
          }
        }}
      >
        <div className="relative">


          {/* Fullscreen scroll control overlay */}
          {!isFullscreenScrollEnabled && (
            <div className="absolute bottom-[16px] left-[16px] right-[16px] flex items-center justify-center z-20 pointer-events-none">
              <div className="bg-white dark:bg-main-dark2 px-[16px] py-[8px] rounded-[4px] shadow-lg">
                <p className="text-[12px] md:text-[14px] text-gray-700 dark:text-gray-300 text-center">
                  Ctrl+scroll to enable zoom
                </p>
              </div>
            </div>
          )}

          <div
            ref={fullscreenMapContainer}
            className={`h-[80vh] w-full block`}
            style={{
              position: 'relative',
              width: '100%',
              minWidth: '100%'
            }}
          />
        </div>
      </Modal>
    </div>
  );
};
