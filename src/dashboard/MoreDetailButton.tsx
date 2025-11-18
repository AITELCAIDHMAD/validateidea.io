import { ExpandOutlined } from '@ant-design/icons';

export default function MoreDetailButton({ onClick }: { onClick: () => void }) {
  return (
    <div className="flex flex-row items-center gap-[8px] mb-[20px]">
      <button data-tooltip-id="global" data-tooltip-content="More Details" onClick={onClick} className="flex items-center justify-center gap-[8px] px-[16px] py-[8px] bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 text-white rounded-[4px] mx-auto mt-[20px] text-[14px] font-medium transition-colors">
        <ExpandOutlined />
        More Details
      </button>
    </div>
  );
}