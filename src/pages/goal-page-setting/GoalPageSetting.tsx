import { Alert, Typography } from 'antd';
import { useState } from 'react';
import { fetchServer2 } from '../../fetchServer.ts';
import { useDeviceDetection } from '../../hooks/useDeviceDetection.ts';
import { showSuccess } from '../../notification/notification.ts';
import AddButton from '../../ui-components/Button/AddButton.tsx';
import { showConfirmation } from '../../ui-components/confirmation.tsx';
import GenericModal from '../../ui-components/GenericModal.tsx';
import GoalPageListView from './GoalPageListView.tsx';
import GoalPageSettingModal from './GoalPageSettingModal.tsx';
import GoalPageTable from './GoalPageTable.tsx';
const { Title } = Typography;


export default function GoalPageSetting({ onClose }: { onClose: () => void }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [recordToEdit, setRecordToEdit] = useState<any>(null);
  const [shouldRefetch, setShouldRefetch] = useState<number | null>(new Date().getTime());
  const [data, setData] = useState<any[] | null>(null);

  const { isDesktop } = useDeviceDetection();


  const handleDelete = async (record: any) => {
    const confirmed = await showConfirmation({
      title: 'Are you sure you want to delete this goal?',
      content: 'This action cannot be undone.',
      okText: 'Yes',
      cancelText: 'No'
    });
    if (confirmed) {

      const response = await fetchServer2(`/api/goal/remove`, {
        _id: record._id
      });
      if (response.error) return;

      showSuccess('Goal deleted successfully');
      setShouldRefetch(new Date().getTime());

    }
  };

  return (
    <GenericModal
      title="Goals Settings"
      onCancel={onClose}
    >
      <div className="p-[24px]">
        <br />
        <div className="flex justify-between items-center mb-[24px]">
          <Title level={4} className="dark:text-white m-0"></Title>
          <div className="mr-[10px]">
            <AddButton text="Add new Goal" onClick={() => setModalVisible(true)} />
          </div>
        </div>

        {data && data.length === 0 && <Alert
          message="Goals"
          description={
            <div className="text-gray-600 dark:text-gray-400">
              <p>Goals allow you to track specific user actions on your website. and then you can create funnel from it. You can:</p>
              <ul className="list-disc ml-[24px] mt-[8px]">
                <li>Track form submissions</li>
                <li>Monitor button clicks</li>
                <li>Track page visits</li>
                <li>Measure custom events</li>
              </ul>
              <p className="mt-[8px]">Set up goals to measure conversions and track important user interactions.</p>
            </div>
          }
          type="info"
          showIcon
          className="mb-[24px]"
          closable

        />}

        {isDesktop ? <GoalPageTable shouldRefetch={shouldRefetch as number} onEdit={(record) => {
          setModalVisible(true);
          setRecordToEdit(record);

        }} onDelete={handleDelete} data={data || []} setData={setData} />
          :
          <GoalPageListView shouldRefetch={shouldRefetch as number} onEdit={(record) => {
            setModalVisible(true);
            setRecordToEdit(record);

          }} onDelete={handleDelete} data={data || []} setData={setData} />
        }



        {modalVisible && <GoalPageSettingModal
          record={recordToEdit}
          onClose={() => {
            setModalVisible(false);
          }}
          onSave={() => {

            setRecordToEdit(null);
            setModalVisible(false);
            setShouldRefetch(new Date().getTime());
          }}
        />
        }
      </div>
    </GenericModal>
  );
}
