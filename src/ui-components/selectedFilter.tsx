import { CloseOutlined, FilterOutlined } from '@ant-design/icons';
import { Button, Tag } from 'antd';
import { useCallback, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useGlobal } from '../context/globalContext';
import { capitalize } from '../helper/utils';

const formatName = (name: string | null | undefined): string => {
  if (!name) return '';

  const nameLower = name.toLowerCase();

  if (nameLower === 'custom_data') {
    return 'Custom Data';
  }

  if (nameLower.startsWith('utm_')) {
    return 'UTM ' + capitalize(nameLower.replace('utm_', ''));
  }

  return capitalize(nameLower);
}

const AppliedFilter = () => {
  const setSelectedFilters = useGlobal(state => state.setSelectedFilters);
  const timeRange = useGlobal(state => state.timeRange);
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  // Get filters from URL
  const getFiltersFromUrl = useCallback(() => {
    const filters: { id: string; name: string; value: string; type: string }[] = [];
    const params = new URLSearchParams(location.search || '');

    params.forEach((value, key) => {
      if (!value || !key) return;

      const values = value.split(',').filter(Boolean);
      values.forEach(val => {
        filters.push({
          id: `${key}-${val}`,
          name: key.charAt(0).toUpperCase() + key.slice(1),
          value: decodeURIComponent(val),
          type: key
        });
      });
    });
    return filters;
  }, [location.search]);

  const onRemoveFilter = (filterId: string) => {
    if (!filterId) return;

    const filterToRemove = filters.find(f => f.id === filterId);
    if (!filterToRemove?.type) return;

    const currentParams = Object.fromEntries(searchParams.entries());
    const values = currentParams[filterToRemove.type]?.split(',') || [];
    const updatedValues = values.filter(v => v !== filterToRemove.value);

    if (!updatedValues.length) {
      searchParams.delete(filterToRemove.type);
    } else {
      searchParams.set(filterToRemove.type, updatedValues.join(','));
    }

    setSearchParams(searchParams);
  };

  const onClearAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  // Get current filters
  const filters = getFiltersFromUrl();

  // Update filters when URL changes
  useEffect(() => {
    const currentFilters = getFiltersFromUrl();
    if (setSelectedFilters) {
      setSelectedFilters(currentFilters);
    }
  }, [location.search, setSelectedFilters, getFiltersFromUrl, timeRange]);

  return (
    <div className="p-[16px] bg-white dark:bg-main-dark2 rounded-[8px] shadow-md">
      {!filters?.length ? (
        <p className="text-[14px] text-gray-500 dark:text-gray-400 flex items-center">
          <FilterOutlined className="mr-[8px]" style={{ color: 'orange' }} />
          No filters applied
        </p>
      ) : (
        <div>
          <div className="flex justify-between items-center mb-[12px]">
            <div className="text-[14px] text-gray-700 dark:text-gray-300">
              Applied Filters:
            </div>
            <Button
              data-tooltip-id="global"
              data-tooltip-content="Clear All"
              size="small"
              onClick={onClearAllFilters}
              className="text-[12px] text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
            >
              Clear All
            </Button>
          </div>

          <div className="flex flex-wrap gap-[8px]">
            {filters.map((filter) => filter && (
              <Tag
                key={filter.id}
                className="flex items-center bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-[4px] text-[12px] h-[28px] px-[8px]"
                closable
                closeIcon={<CloseOutlined className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200" />}
                onClose={() => onRemoveFilter(filter.id)}
              >
                {formatName(filter.name)}: {filter.value || ''}
              </Tag>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AppliedFilter;
