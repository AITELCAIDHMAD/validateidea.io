import { Form, Input, InputNumber, Tabs } from 'antd';
import { useEffect, useState } from 'react';
import { fetchServer2 } from '../../fetchServer';
import { showError, showSuccess } from '../../notification/notification';
import SaveButton from '../../ui-components/Button/SaveButton';
import GenericModal from '../../ui-components/GenericModal';

interface GoalPageSettingModalProps {
  record: any;
  onClose: () => void;
  onSave: (item: any) => void;
}

export default function GoalPageSettingModal({ onClose, record, onSave }: GoalPageSettingModalProps) {
  const [customEventForm] = Form.useForm();
  const [pageViewForm] = Form.useForm();
  const [scrollDepthForm] = Form.useForm();
  const [activeTab, setActiveTab] = useState(record?.type || 'custom-event');

  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const handleModalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e?.preventDefault();
        handleSave();
      }
    };

    document.addEventListener('keydown', handleModalKeyDown);

    return () => {
      document.removeEventListener('keydown', handleModalKeyDown);
    };
  }, [activeTab]);

  useEffect(() => {
    if (record) {
      switch (record.type) {
        case 'custom-event':
          customEventForm.setFieldsValue(record);
          break;
        case 'page-view':
          pageViewForm.setFieldsValue(record);
          break;
        case 'scroll-depth':
          scrollDepthForm.setFieldsValue(record);
          break;
      }
    }

    return () => {
      customEventForm.resetFields();
      pageViewForm.resetFields();
      scrollDepthForm.resetFields();
      setActiveTab('custom-event');

    }
  }, [record]);

  const handleSave = () => {
    let currentForm: any;
    switch (activeTab) {
      case 'custom-event':
        currentForm = customEventForm;
        break;
      case 'page-view':
        currentForm = pageViewForm;
        break;
      case 'scroll-depth':
        currentForm = scrollDepthForm;
        break;
    }

    currentForm.validateFields().then(async (values: any) => {
      const item = {
        ...values,
        _id: record?._id,
        type: activeTab
      }

      setLoading(true);
      const response = await fetchServer2("/api/goal/create", item)
      setLoading(false);
      if (response.error) {
        showError(response.error);
        return;
      }
      currentForm.resetFields();
      showSuccess(record ? "Goal updated successfully" : "Goal created successfully");
      onSave(item);
    });
  };

  return (
    <GenericModal
      width="40%"
      title={record ? "Edit Goal" : "Create Goal"}
      onCancel={onClose}
      footer={[
        <div key="save-button" className="flex justify-end px-[16px]">
          <SaveButton label="Save Goal" onClick={handleSave} />
        </div>
      ]}
    >
      <Tabs
        className="p-[24px]"
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          {
            key: 'custom-event',
            label: 'Custom Event',
            children: (
              <Form form={customEventForm} layout="vertical">
                <div className="mb-[16px] text-gray-500 dark:text-gray-400">
                  <h3 className="font-bold mb-[8px]">Custom Event Tracking Instructions</h3>
                  <p className="mb-[16px]">Custom Events require manual configuration on your site using HTML attributes:</p>

                  <h4 className="font-semibold mb-[8px]">1. Track Click Events</h4>
                  <p className="mb-[8px]">Add the <code className="bg-gray-100 dark:bg-main-dark px-[4px] py-[2px] rounded">track-click=&quot;goal-name&quot;</code> attribute to any clickable element:</p>
                  <pre className="bg-gray-100 dark:bg-main-dark p-[16px] rounded-[8px] font-mono overflow-x-auto mb-[16px]">
                    <code className="text-blue-500">
                      &lt;button track-click=&quot;signup-click&quot;&gt;Sign Up Now&lt;/button&gt;
                      &lt;a track-click=&quot;learn-more&quot;&gt;Learn More&lt;/a&gt;
                    </code>
                  </pre>

                  <h4 className="font-semibold mb-[8px]">2. Track Form Submissions</h4>
                  <p className="mb-[8px]">Add the <code className="bg-gray-100 dark:bg-main-dark px-[4px] py-[2px] rounded">track-form-submit=&quot;goal-name&quot;</code> attribute to your form:</p>
                  <pre className="bg-gray-100 dark:bg-main-dark p-[16px] rounded-[8px] font-mono overflow-x-auto">
                    <code className="text-blue-500">
                      &lt;form track-form-submit=&quot;contact-form&quot;&gt;
                      &lt;input type=&quot;email&quot; name=&quot;email&quot; /&gt;
                      &lt;button type=&quot;submit&quot;&gt;Send&lt;/button&gt;
                      &lt;/form&gt;
                    </code>
                  </pre>

                  <p className="mt-[16px] text-sm">Note: The goal name you specify in the attribute must match the Event Name field below. if you need help contact us, we will setup them for you.</p>
                </div>
                <Form.Item
                  name="eventName"
                  label="Event Name"
                  rules={[{ required: true, message: 'Please input event name' }]}
                >
                  <Input placeholder="Enter event name" className="dark:bg-gray-700 dark:text-white" />
                </Form.Item>
                <Form.Item
                  name="displayName"
                  label="Display Name"
                  rules={[{ required: true, message: 'Please input display name' }]}
                >
                  <Input placeholder="Enter display name" className="dark:bg-gray-700 dark:text-white" />
                </Form.Item>
              </Form>
            )
          },
          {
            key: 'page-view',
            label: 'Page View',
            children: (
              <Form form={pageViewForm} layout="vertical">
                <Form.Item
                  name="pageDepth"
                  label="Page Depth"
                  rules={[{ required: true, message: 'Please input page depth' }]}
                >
                  <Input min={1} className="w-full dark:bg-gray-700 dark:text-white" />
                </Form.Item>
                <Form.Item
                  name="displayName"
                  label="Display Name"
                  rules={[{ required: true, message: 'Please input display name' }]}
                >
                  <Input placeholder="Enter display name" className="dark:bg-gray-700 dark:text-white" />
                </Form.Item>
              </Form>
            )
          },
          {
            key: 'scroll-depth',
            label: 'Scroll Depth',
            children: (
              <Form form={scrollDepthForm} layout="vertical">
                <Form.Item
                  name="scrollPercentage"
                  label="Scroll Percentage Threshold (1-100)"
                  rules={[{ required: true, message: 'Please input scroll percentage' }]}
                >
                  <InputNumber min={1} max={100} className="w-full dark:bg-gray-700 dark:text-white" />
                </Form.Item>
                <Form.Item
                  name="pagePath"
                  label="Page Path"
                  rules={[{ required: true, message: 'Please input page path' }]}
                >
                  <Input placeholder="Enter page path" className="dark:bg-gray-700 dark:text-white" />
                </Form.Item>
                <Form.Item
                  name="displayName"
                  label="Display Name"
                  rules={[{ required: true, message: 'Please input display name' }]}
                >
                  <Input placeholder="Enter display name" className="dark:bg-gray-700 dark:text-white" />
                </Form.Item>
              </Form>
            )
          }
        ]}
      />
    </GenericModal>
  );
}
