import { EyeOutlined } from '@ant-design/icons'
import { Space, Tag, Typography } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import GenericTable from '../../components/GenericTable'
import { useGlobal } from '../../context/globalContext'
import { fetchServer2 } from '../../fetchServer'
import { getEmptyPaginationResponse } from '../../helper/helper-front-end'
import { showSuccess } from '../../notification/notification'
import AddButton from '../../ui-components/Button/AddButton'
import DeleteButton from '../../ui-components/Button/DeleteButton'
import EditButton from '../../ui-components/Button/EditButton'
import RenderDomain from '../../ui-components/Button/RenderDomain'
import ViewButton from '../../ui-components/Button/ViewButton'
import { showConfirmation } from '../../ui-components/confirmation'
import ParseDate from '../../ui-components/ParseDate'
import FunnelSettingModal from './FunnelSettingModal'
import FunnelViewerModal from './FunnelViewerModal'
const { Title } = Typography



export default function FunnelPage() {
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isViewerModalVisible, setIsViewerModalVisible] = useState(false)

  const [recordToEdit, setRecordToEdit] = useState<any>(null)
  const [recordToView, setRecordToView] = useState<any>(null)


  //start refetch when any filter has changed
  const selectedDomain = useGlobal(state => state.selectedDomain);
  const timeRange = useGlobal(state => state.timeRange);
  const [shouldRefetch, setShouldRefetch] = useState(new Date().getTime());

  const [data, setData] = useState<any[] | null>(null);

  interface FunnelModel {
    name: string;
    steps: string[];
    domain: string;
    updatedAt: string;
  }


  useEffect(() => {

    setShouldRefetch(new Date().getTime());
  }, [selectedDomain, timeRange])


  // end listen to filter changes

  const columns = [
    {
      title: 'Funnel Name',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: any) => (
        <div
          className="flex items-center cursor-pointer"
          onClick={() => handleView(record)}
        >
          <EyeOutlined className="mr-2 text-blue-500" />
          <Typography.Text className="dark:text-white">
            <Tag color="blue">{name}</Tag>
          </Typography.Text>
        </div>
      )
    },
    {
      title: 'Steps',
      dataIndex: 'steps',
      key: 'steps',
      render: (steps: string[]) => `${steps.length} steps`
    },
    {
      title: 'Domain Name',
      dataIndex: 'domain',
      key: 'domain',
      render: (domainToShow: string) => <RenderDomain name={domainToShow} />
    },
    {
      title: 'Last update',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      render: (date: string) => <ParseDate date={date} format="MM-dd-yyyy HH:mm:ss" />
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space>
          <ViewButton onClick={() => handleView(record)} />
          <EditButton onClick={() => handleEdit(record)} />
          <DeleteButton onClick={() => handleDelete(record._id)} />
        </Space>
      )
    }
  ]

  const fetchFunnelData = useCallback(async (params: any) => {

    if (!selectedDomain) {
      return getEmptyPaginationResponse(params);
    }
    const response = await fetchServer2('/api/funnel/all', params);

    if (response.error) {
      return getEmptyPaginationResponse(params);
    }

    return response
  }, [selectedDomain]);

  const handleView = (record: any) => {
    setRecordToView(record)
    setIsViewerModalVisible(true)
  }

  const handleEdit = (record: any) => {
    setRecordToEdit(record)
    setIsModalVisible(true)
  }

  const handleDelete = async (id: string) => {
    const deleteConfirmation = await showConfirmation({
      title: 'Delete Funnel',
      content: 'Are you sure you want to delete this funnel?'
    })

    if (!deleteConfirmation) {
      return
    }

    const response = await fetchServer2(`/api/funnel/remove`, {
      id
    })

    if (response.error) return;

    showSuccess('Funnel deleted successfully')
    setShouldRefetch(new Date().getTime())
  }

  const handleSubmit = async (values: any) => {
    const response = await fetchServer2('/api/funnel/create', {
      ...values,
      domain: selectedDomain
    })

    if (response.error) return;

    showSuccess('Funnel saved successfully')
    setIsModalVisible(false)
    setShouldRefetch(new Date().getTime())
  }

  const handleCreate = () => {
    setRecordToEdit(null)
    setIsModalVisible(true)
  }

  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex justify-between items-center mb-[16px] px-[16px] pt-[16px]">
        <Title level={4} className="dark:text-white m-0"></Title>
        <div className="hidden md:block">
          <AddButton text="Add new Funnel" onClick={() => handleCreate()} />
        </div>
      </div>

      <div className="h-full overflow-auto">
        <GenericTable
          emptyText="No Funnels found"
          columns={columns}
          tableKey="funnels"
          fetchData={fetchFunnelData}
          shouldRefetch={shouldRefetch}
          data={data || []}
          setData={setData}
        />
      </div>

      {isModalVisible && (
        <FunnelSettingModal
          onClose={() => setIsModalVisible(false)}
          onSave={handleSubmit}
          recordToEdit={recordToEdit}
        />
      )}

      {isViewerModalVisible && (
        <FunnelViewerModal
          funnel={recordToView}
          onClose={() => setIsViewerModalVisible(false)}
        />
      )}
    </div>
  )
}
