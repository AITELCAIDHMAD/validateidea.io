import { List } from 'antd';
import React from 'react';

interface ListData {
  icon?: React.ReactNode;
}

interface SimpleListViewProps<T> {
  dataSource: T[];
  onItemClick?: (record: T) => void;
  renderItem: (item: T) => React.ReactNode;
  isLoading?: boolean;
}

function SimpleListView<T extends ListData>({
  dataSource,
  onItemClick,
  renderItem,
  isLoading
}: SimpleListViewProps<T>) {
  return (
    <div className="w-full h-full rounded-[8px] bg-transparent dark:bg-transparent shadow-md transition-all duration-300 overflow-auto">
      <List<T>
        dataSource={isLoading ? [] : dataSource}
        renderItem={(item) => (
          <List.Item
            onClick={() => onItemClick?.(item)}
            className="cursor-pointer text-black dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            {renderItem(item)}
          </List.Item>
        )}
        className="h-full w-full"
        loading={isLoading}
      />
    </div>
  );
}

export default SimpleListView;
