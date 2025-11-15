import { Tag } from "antd";
import { useState } from "react";
import { useGlobal } from "../../context/globalContext";
import { fetchServer2 } from "../../fetchServer";
import { getEmptyPaginationResponse } from "../../helper/helper-front-end";
import GenericListView from "../../mobile/mobile-ui-component/generic-list-view";
import { showError } from "../../notification/notification";
import DeleteButton from "../../ui-components/Button/DeleteButton";
import EditButton from "../../ui-components/Button/EditButton";
import TagButton from "../../ui-components/Button/TagButton";

export default function GoalPageListView({
  shouldRefetch,
  onEdit,
  onDelete,
  data,
  setData
}: {
  shouldRefetch: number;
  onEdit: (record: any) => void;
  onDelete: (record: any) => void;
  data: any[],
  setData: (data: any[]) => void
}) {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(false);
  const selectedDomain = useGlobal(state => state.selectedDomain);

  const handleEdit = (record: any) => {
    // Navigate to edit page or open edit modal
    onEdit(record);
  };

  const renderItem = (item: any, index: number) => {
    const eventText = `${item?.pagePath ? item?.pagePath : ''} ${item?.eventName ? `(${item?.eventName})` : ''} ${item?.scrollPercentage ? `(${item?.scrollPercentage}%)` : ''}`;

    return (
      <div key={item._id || index} className="p-[16px] border-b border-gray-100 dark:border-gray-700 last:border-b-0 bg-white dark:bg-main-dark2 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
        <div className="flex flex-col gap-[12px]">
          {/* Header with Display Name and Actions */}
          <div className="flex items-center justify-between">
            <Tag
              color="blue"
              className="rounded-[6px] px-[12px] py-[4px] text-[14px] font-medium border-0 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
            >
              {item.displayName}
            </Tag>
            <div className="flex gap-[8px]">
              <EditButton onClick={() => handleEdit(item)} />
              <DeleteButton onClick={() => onDelete(item)} />
            </div>
          </div>

          {/* Event Information */}
          <div className="flex flex-col gap-[8px]">
            <div className="flex items-center gap-[8px]">
              <span className="text-[12px] font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Event:</span>
              <Tag
                color="geekblue"
                className="rounded-[6px] px-[12px] py-[4px] text-[13px] font-medium border-0 bg-geekblue-100 dark:bg-geekblue-900 text-geekblue-700 dark:text-geekblue-300 max-w-[250px] truncate"
                title={eventText}
              >
                {eventText}
              </Tag>
            </div>

            {/* Type and Domain */}
            <div className="flex items-center gap-[16px] flex-wrap">
              <div className="flex items-center gap-[8px]">
                <span className="text-[12px] font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type:</span>
                <span className="text-[13px] font-medium text-gray-700 dark:text-gray-300 capitalize px-[8px] py-[2px] bg-gray-100 dark:bg-gray-700 rounded-[4px]">
                  {item.type}
                </span>
              </div>
              <div className="flex items-center gap-[8px]">
                <span className="text-[12px] font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Domain:</span>
                <TagButton text={item.domain} color={'default'} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const fetchGoals = async (params: {
    page: number;
    pageSize: number;
    searchText?: string;
    globalSearch?: string;
    filters?: Record<string, any>;
  }) => {
    if (!selectedDomain) return getEmptyPaginationResponse(params);
    try {
      setLoading(true);
      setGoals([]);
      const response = await fetchServer2('/api/goal/all', {
        ...params
      });

      if (response.error) {
        showError(response.error);
        return getEmptyPaginationResponse(params);
      }
      setGoals(response.data);
      setData(response.data);
      return response;
    } catch (error) {
      showError('Failed to fetch goals');
      return {
        data: [],
        pagination: {
          total: 0,
          current: params.page,
          pageSize: params.pageSize,
          totalPages: 0
        }
      };
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="">
      <GenericListView
        shouldRefetch={shouldRefetch}
        listKey="goals"
        renderItem={renderItem}
        emptyText="No goals found"
        showPagination={true}
        fetchData={fetchGoals}
        rowKey={(record) => record._id}
      />
    </div>
  );
}