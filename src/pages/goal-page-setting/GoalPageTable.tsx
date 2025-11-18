import { Tag } from "antd";
import { ColumnsType } from "antd/es/table";
import { useCallback, useState } from "react";
import { useGlobal } from "../../context/globalContext";
import { fetchServer2 } from "../../fetchServer";
import { getEmptyPaginationResponse } from "../../helper/helper-front-end";
import { showError } from "../../notification/notification";
import DeleteButton from "../../ui-components/Button/DeleteButton";
import EditButton from "../../ui-components/Button/EditButton";
import TagButton from "../../ui-components/Button/TagButton";
import GenericTable from "../../ui-components/genericTable";

export default function GoalPageTable({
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

  const columns = [
    {
      title: 'Display Name',
      dataIndex: 'displayName',
      key: 'displayName',
      render: (text: string, record: any) => {
        return (
          <Tag
            color="blue"
            className="rounded-[6px] px-[12px] py-[4px] text-[14px] font-medium border-0 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
          >
            {text}
          </Tag>
        )
      }
    },
    {
      title: 'Event',
      render: (text: string, record: any) => {
        const eventText = `${record?.pagePath ? record?.pagePath : ''} ${record?.eventName ? `(${record?.eventName})` : ''} ${record?.scrollPercentage ? `(${record?.scrollPercentage}%)` : ''}`;
        return (
          <Tag
            color="geekblue"
            className="rounded-[6px] px-[12px] py-[4px] text-[14px] font-medium border-0 bg-geekblue-100 dark:bg-geekblue-900 text-geekblue-700 dark:text-geekblue-300 max-w-[300px] truncate"
            title={eventText}
          >
            {eventText}
          </Tag>
        )
      }

    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <span className="text-[14px] font-medium text-gray-700 dark:text-gray-300 capitalize px-[8px] py-[4px] bg-gray-100 dark:bg-gray-700 rounded-[4px]">
          {type}
        </span>
      )
    },
    {
      title: 'Domain',
      dataIndex: 'domain',
      key: 'domain',
      render: (domain: string) => <TagButton text={domain} color={'default'} />
    },

    {
      title: '',
      key: 'actions',
      render: (_: any, record: any) => (
        <div className="flex gap-[8px] justify-end">
          <EditButton onClick={() => handleEdit(record)} />
          <DeleteButton onClick={() => onDelete(record)} />
        </div>
      )
    }
  ];

  const fetchGoals = useCallback(async (params: {
    page: number;
    pageSize: number;
    column?: string;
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
  }, [selectedDomain]);

  return (
    <div className="">

      <GenericTable
        columns={columns as ColumnsType<any>}
        data={data}
        searchPlaceholder="Search goals"
        searchFields={['displayName', 'event', 'type', 'domain']}
        pageSize={10}
        showSearch={true}
        totalLabel="goals"
      />
    </div>
  );
}