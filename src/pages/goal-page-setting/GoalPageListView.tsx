import { useState } from "react";
import { useGlobal } from "../../context/globalContext";
import { fetchServer2 } from "../../fetchServer";
import { getEmptyPaginationResponse } from "../../helper/helper-front-end";
import { showError } from "../../notification/notification";
import DeleteButton from "../../ui-components/Button/DeleteButton";
import EditButton from "../../ui-components/Button/EditButton";
import TagButton from "../../ui-components/Button/TagButton";
import GenericListView from "../../ui-components/generic-list-view";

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
      <div key={item._id || index} className="group relative p-[20px] border-b border-gray-100 dark:border-gray-700 last:border-b-0 bg-white dark:bg-main-dark2 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-transparent dark:hover:from-blue-900/10 dark:hover:to-transparent transition-all duration-200">
        {/* Accent bar on hover */}
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-blue-500 dark:bg-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

        <div className="flex flex-col gap-[16px]">
          {/* Header with Display Name and Actions */}
          <div className="flex items-start justify-between gap-[12px]">
            <div className="flex items-center gap-[12px] flex-1 min-w-0">
              <div className="flex-shrink-0 w-[8px] h-[8px] rounded-full bg-blue-500 dark:bg-blue-400 shadow-sm shadow-blue-500/50" />
              <h3 className="text-[16px] font-semibold text-gray-900 dark:text-gray-100 truncate">
                {item.displayName}
              </h3>
            </div>
            <div className="flex gap-[8px] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <EditButton onClick={() => handleEdit(item)} />
              <DeleteButton onClick={() => onDelete(item)} />
            </div>
          </div>

          {/* Event Information */}
          <div className="flex flex-col gap-[12px] pl-[20px]">
            <div className="flex items-start gap-[12px]">
              <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider min-w-[60px] pt-[6px]">Event</span>
              <div className="flex-1 min-w-0">
                <div className="inline-flex items-center gap-[8px] px-[14px] py-[6px] bg-gradient-to-r from-blue-50 to-blue-100/50 dark:from-blue-900/30 dark:to-blue-800/20 rounded-[8px] border border-blue-200/50 dark:border-blue-700/50 max-w-full">
                  <svg className="w-[14px] h-[14px] text-blue-600 dark:text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="text-[13px] font-medium text-blue-700 dark:text-blue-300 truncate" title={eventText}>
                    {eventText}
                  </span>
                </div>
              </div>
            </div>

            {/* Type and Domain */}
            <div className="flex items-center gap-[24px] flex-wrap">
              <div className="flex items-center gap-[12px]">
                <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider min-w-[60px]">Type</span>
                <span className="text-[13px] font-medium text-gray-700 dark:text-gray-300 capitalize px-[12px] py-[4px] bg-gray-100 dark:bg-gray-700 rounded-[6px] border border-gray-200 dark:border-gray-600">
                  {item.type}
                </span>
              </div>
              <div className="flex items-center gap-[12px]">
                <span className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider min-w-[60px]">Domain</span>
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