import { DownloadOutlined, DownOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Button, Dropdown } from 'antd';

interface ExportButtonProps {
  onExport: (type: 'current' | 'all') => void;
  isExportLoading: boolean;
}

const ExportButton = ({ onExport, isExportLoading }: ExportButtonProps) => {
  const items: MenuProps['items'] = [
    {
      key: 'current',
      label: 'Export Current Data',
      onClick: () => onExport('current')
    },
    {
      key: 'all',
      label: 'Export All Data',
      onClick: () => onExport('all')
    }
  ];

  return (
    <Dropdown menu={{ items }} placement="bottomRight">
      <Button
        data-tooltip-id="global"
        data-tooltip-content="Export"
        loading={isExportLoading}
        icon={<DownloadOutlined />}
        type="primary"
        className="flex items-center dark:bg-gray-700 dark:text-white dark:border-gray-600"
      >
        Export <DownOutlined className="ml-2" />
      </Button>
    </Dropdown>
  );
};

export default ExportButton;
