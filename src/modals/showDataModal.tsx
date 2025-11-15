/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, Input, Modal } from 'antd';
import { useState } from 'react';
import SimpleListView from '../dashboard/SimpleListView';
import SimpleTable from '../dashboard/SimpleTable';
import { useDeviceDetection } from '../hooks/useDeviceDetection';
import CloseIcon from '../ui-components/Button/CloseIcon';


const MAX_DATA_LIMIT = 100;

interface ShowDataModalProps {
  onClose: () => void;
  columns: any[];
  dataSource: any[];
  onRowClick?: (record: any) => void;
  clickableColumnKey?: string; // Key of the column that should be clickable
  title: string;
  isLoading: boolean;
  fetchMoreData: (offset: number) => void;
}

const ShowDataModal = ({ onClose, columns, dataSource, clickableColumnKey, onRowClick, title, isLoading, fetchMoreData }: ShowDataModalProps) => {
  const [searchText, setSearchText] = useState('');

  const { isMobile, isTablet } = useDeviceDetection();

  const [isLoadingMore, setIsLoadingMore] = useState(false);


  const filteredDataSource = dataSource.filter(item =>
    Object.values(item).some(value =>
      String(value).toLowerCase().includes(searchText.toLowerCase())
    )
  );

  const renderItem = (item: any) => {
    return (
      <div className="w-full dark:border-gray-700 p-[12px]">
        <div className="grid grid-cols-1 gap-[8px]">
          {columns.map((column: any, index: number) => (
            <div key={index} className="grid grid-cols-2 ">
              <span className="text-[12px] text-gray-700 dark:text-gray-200 font-bold">{column.title}: </span>
              <span className="text-[12px] text-gray-900 dark:text-gray-50">
                {column.render ? column.render(item[column.dataIndex], item) : item[column.dataIndex]}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };



  return (
    <Modal
      maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
      closeIcon={<CloseIcon />}
      open={true}
      onCancel={onClose}
      footer={null}
      className="dark:bg-main-dark [&_.ant-modal-content]:p-0 [&_.ant-modal-content]:m-0 [&_.ant-modal-content]:bg-white [&_.ant-modal-content]:dark:bg-main-dark w-full [&_.ant-modal-close]:hover:bg-transparent"

      width={1200}
      style={{ top: 20 }}
      title={
        <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900 p-[16px]">
          <h2 className="text-[20px] font-bold text-blue-900 dark:text-blue-50">{title}</h2>
        </div>
      }
      bodyStyle={{ padding: 0 }}
    >
      <div className="bg-gray-50 dark:bg-main-dark min-h-[400px] w-full mt-[20px]">
        <div className="p-[20px]">
          <div className="flex justify-end">
            <Input
              placeholder="Search..."
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              className="mb-[20px] max-w-[30%] min-w-[200px]"
            />
          </div>
          <div className="dark:text-gray-200">
            {isMobile || isTablet ? <SimpleListView dataSource={filteredDataSource} renderItem={renderItem} isLoading={isLoading} /> : <SimpleTable emptyText="No data found" columns={columns} dataSource={filteredDataSource} clickableColumnKey={clickableColumnKey} onRowClick={onRowClick} isLoading={isLoading} />}
          </div>

          {dataSource.length > 0 && dataSource.length % MAX_DATA_LIMIT === 0 && (
            <div className="flex justify-center mt-[20px]">
              <Button
                type="primary"
                loading={isLoadingMore}
                onClick={() => {
                  setIsLoadingMore(true);
                  fetchMoreData(Math.ceil(dataSource.length / MAX_DATA_LIMIT));
                  setIsLoadingMore(false);
                }}
                data-tooltip-id="global"
                data-tooltip-content="Load more data"
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                Load More
              </Button>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default ShowDataModal;
