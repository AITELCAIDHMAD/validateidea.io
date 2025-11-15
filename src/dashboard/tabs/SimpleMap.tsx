import { Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { ComposableMap, Geographies, Geography, Point, ZoomableGroup } from 'react-simple-maps';
import { VisitorType } from '../../ui-components/MapTab';
const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const SimpleMap = ({ visitors }: { visitors: VisitorType[] }) => {
  const [tooltipContent, setTooltipContent] = useState('');
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [visitorsByCountry, setVisitorsByCountry] = useState<{ [key: string]: number }>({});
  const [countryCodeMap, setCountryCodeMap] = useState<{ [key: string]: string }>({});
  const [position, setPosition] = useState({ coordinates: [0, 0], zoom: 1 });

  // Add these handler functions outside the render phase2
  const handleMouseEnter = (rsmKey: string) => {
    setHoveredCountry(rsmKey);
  };

  const handleMouseLeave = () => {
    setHoveredCountry(null);
  };

  useEffect(() => {
    // Process visitor data to group by country
    const countryData: { [key: string]: number } = {};
    const codeMap: { [key: string]: string } = {};

    visitors.forEach(visitor => {
      if (visitor.ISO_numeric) {
        // Store the country code in uppercase to ensure matching
        const countryCode = visitor.ISO_numeric?.toUpperCase();
        countryData[countryCode] = (countryData[countryCode] || 0) + visitor.uniquePageCount;
      }
    });

    setVisitorsByCountry(countryData);
    setCountryCodeMap(codeMap);

  }, [visitors]);

  // Helper function to get visitor count for a country
  const getVisitorCount = (countryCode: string) => {
    // Try direct match first
    if (visitorsByCountry[countryCode]) {
      return visitorsByCountry[countryCode];
    }

    // Try with uppercase
    const upperCode = countryCode?.toUpperCase();
    if (visitorsByCountry[upperCode]) {
      return visitorsByCountry[upperCode];
    }


    return 0;
  };

  const getFillColor = (count: number, isHovered: boolean) => {
    if (count === 0) {
      return isHovered ? '#E6F7FF' : '#F0F2F5';
    }

    // Fixed color scale based on visitor count
    if (count <= 10) return isHovered ? '#69C0FF' : '#91D5FF';
    if (count <= 50) return isHovered ? '#40A9FF' : '#69C0FF';
    if (count <= 100) return isHovered ? '#1890FF' : '#40A9FF';
    return isHovered ? '#096DD9' : '#1890FF';
  };

  // Add a debug function to check country code matching
  const debugCountryMatch = (geoCountryCode: string) => {
    const count = getVisitorCount(geoCountryCode);
    return count > 0;
  };

  const handleMoveEnd = (position: {
    coordinates: [number, number];
    zoom: number;
  }) => {
    setPosition(position);
  };

  return (
    <div className="relative w-full h-full p-[16px] bg-white dark:bg-main-dark rounded-[8px] shadow-sm">
      <ComposableMap
        projectionConfig={{ scale: 190, center: [0, 0] }}
        width={1000}
        style={{ width: '100%', height: 'calc(100% - 60px)', backgroundColor: 'transparent' }}
        className="transition-colors duration-300"
      >
        <ZoomableGroup
          zoom={position.zoom}
          center={position.coordinates as Point}
          onMoveEnd={handleMoveEnd}
          minZoom={1}
          maxZoom={8}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const countryCode = geo.id;
                const visitorCount = getVisitorCount(countryCode);
                const countryName = geo.properties.name;
                const isHovered = hoveredCountry === geo.rsmKey;
                const tooltipText = ` ${countryName}: \n ${Number(visitorCount)} Unique Visitors`;

                return (
                  <Tooltip
                    title={tooltipText}
                    key={geo.rsmKey}
                  >
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onMouseEnter={() => handleMouseEnter(geo.rsmKey)}
                      onMouseLeave={handleMouseLeave}
                      style={{
                        default: {
                          fill: getFillColor(visitorCount, false),
                          stroke: '#FFFFFF',
                          strokeWidth: 0.5,
                          outline: 'none',
                          transition: 'all 250ms',
                        },
                        hover: {
                          fill: getFillColor(visitorCount, true),
                          stroke: '#FFFFFF',
                          strokeWidth: 1,
                          outline: 'none',
                          cursor: 'pointer',
                          transition: 'all 250ms',
                        },
                        pressed: {
                          fill: '#003A8C',
                          stroke: '#FFFFFF',
                          strokeWidth: 1,
                          outline: 'none',
                        },
                      }}
                      className="dark:opacity-90"
                    />
                  </Tooltip>
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      <div className="absolute bottom-[20px] right-[20px] flex items-center gap-[16px] text-[12px] text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-[8px]">
          <div className="w-[12px] h-[12px] rounded-[2px] bg-[#1890FF]"></div>
          <span>Has visitors</span>
        </div>
        <div className="flex items-center gap-[8px]">
          <div className="w-[12px] h-[12px] rounded-[2px] bg-[#F0F2F5] dark:bg-gray-700"></div>
          <span>No visitors</span>
        </div>
      </div>
    </div>
  );
};

export default SimpleMap;
