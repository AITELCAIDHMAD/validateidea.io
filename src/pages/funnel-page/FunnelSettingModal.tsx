import { ArrowDownOutlined, ArrowUpOutlined, MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Form, Input } from 'antd';
import { useEffect, useState } from 'react';
import { useGlobal } from '../../context/globalContext';
import { fetchServer2 } from '../../fetchServer';
import { useEnterKey } from '../../hooks/enterHook';
import SaveButton from '../../ui-components/Button/SaveButton';
import GenericModal from '../../ui-components/GenericModal';
import MySelection from '../../ui-components/MySelection';
import GoalPageSettingModal from '../goal-page-setting/GoalPageSettingModal';

interface FunnelSettingModalProps {
  recordToEdit: any;
  onClose: () => void;
  onSave: (values: any) => void;
}

export default function FunnelSettingModal({ recordToEdit, onClose, onSave }: FunnelSettingModalProps) {
  const [form] = Form.useForm();
  const [showGoalPageSettingModal, setShowGoalPageSettingModal] = useState(false);
  const [goals, setGoals] = useState<any[]>([]);
  const selectedDomain = useGlobal(state => state.selectedDomain);

  useEnterKey({ selector: '#funnel-save-button' });

  const fetchGoals = async () => {
    if (!selectedDomain) return;
    const response = await fetchServer2('/api/goal/all');
    if (!response.error) setGoals(response.data);
  };

  useEffect(() => { fetchGoals(); }, []);

  useEffect(() => {
    if (recordToEdit) {
      form.setFieldsValue({
        name: recordToEdit.name,
        steps: recordToEdit.steps
      });
    } else {
      form.resetFields();
    }
  }, [recordToEdit, form]);

  const onSelectedOption = (field: any, value: string) => {
    form.setFieldValue(['steps', field], value);
  };

  const handleSave = () => {
    form.validateFields().then(values => {
      onSave(recordToEdit ? { ...recordToEdit, ...values } : values);
      form.resetFields();
      onClose();
    });
  };

  // helpers to move items
  const moveStep = (steps: any[], from: number, to: number) => {
    if (to < 0 || to >= steps.length) return steps;
    const updated = [...steps];
    const [removed] = updated.splice(from, 1);
    updated.splice(to, 0, removed);
    return updated;
  };

  return (
    <>
      <GenericModal
        width="50%"
        title={recordToEdit ? "Update Funnel" : "Create Funnel"}
        onCancel={onClose}
        footer={[
          <div key="save-button" className="flex justify-end px-[16px]">
            <SaveButton
              key="submit"
              type="primary"
              id="funnel-save-button"
              label={recordToEdit ? "Update Funnel" : "Create Funnel"}
              tooltip={recordToEdit ? "Update Funnel" : "Create Funnel"}
              onClick={handleSave}
            />
          </div>
        ]}
      >
        <Form form={form} layout="vertical" className="p-[24px]">
          <Form.Item
            name="name"
            label="Funnel Name"
            rules={[{ required: true, message: 'Please input funnel name' }]}
          >
            <Input placeholder="Enter funnel name" className="dark:bg-gray-700 dark:text-white" />
          </Form.Item>

          <Form.List name="steps">
            {(fields, { add, remove }, { errors }) => (
              <>
                <div className="mb-[16px] text-gray-500 dark:text-gray-400">
                  Each funnel step represents a predefined goal or milestone. Use the arrows to reorder steps.
                </div>

                <div className="space-y-4 mb-[16px]">
                  {fields.map((field, index) => (
                    <Form.Item key={field.key} required={false} label={index === 0 ? "Funnel Steps" : ""}>
                      <div className="flex items-center pl-[10px] justify-center w-full gap-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">

                        {/* Arrows */}
                        <div className="flex flex-col">
                          <ArrowUpOutlined
                            data-tooltip-id="global"
                            data-tooltip-content="Move up"
                            className="cursor-pointer text-gray-500 hover:text-gray-700"
                            onClick={() => {
                              const steps = form.getFieldValue("steps");
                              form.setFieldsValue({
                                steps: moveStep(steps, index, index - 1),
                              });
                            }}
                          />
                          <ArrowDownOutlined
                            data-tooltip-id="global"
                            data-tooltip-content="Move down"
                            className="cursor-pointer text-gray-500 hover:text-gray-700"
                            onClick={() => {
                              const steps = form.getFieldValue("steps");
                              form.setFieldsValue({
                                steps: moveStep(steps, index, index + 1),
                              });
                            }}
                          />
                        </div>

                        {/* Step selector */}
                        <div className="flex-1">
                          <Form.Item
                            {...field}
                            validateTrigger={['onChange', 'onBlur']}
                            rules={[
                              {
                                required: true,
                                whitespace: true,
                                message: "Please select a step or delete this field",
                              },
                            ]}
                            noStyle
                          >
                            <div className="min-w-[400px]">
                              <MySelection
                                optionName={`Step ${index + 1}`}
                                listOptions={goals || []}
                                optionKey="displayName"
                                optionValue="_id"
                                selectedOption={form.getFieldValue(['steps', field.name])}
                                onSelectedOption={(value: string) => onSelectedOption(field.name as any, value)}
                                onNewOptionClicked={() => setShowGoalPageSettingModal(true)}
                              />
                            </div>
                          </Form.Item>
                        </div>

                        {fields.length > 2 && (
                          <MinusCircleOutlined
                            data-tooltip-id="global"
                            data-tooltip-content="Remove this step"
                            className="text-red-500 cursor-pointer mr-[10px]"
                            onClick={() => remove(field.name)}
                          />
                        )}
                      </div>
                    </Form.Item>
                  ))}
                </div>

                <Form.Item>
                  <Button
                    data-tooltip-id="global"
                    data-tooltip-content="Add another step"
                    type="dashed"
                    onClick={() => add()}
                    icon={<PlusOutlined />}
                    className="w-full dark:text-white dark:border-gray-600"
                  >
                    Add another step
                  </Button>
                  <Form.ErrorList errors={errors} />
                </Form.Item>
              </>
            )}
          </Form.List>
        </Form>
      </GenericModal>

      {showGoalPageSettingModal && (
        <GoalPageSettingModal
          onClose={() => setShowGoalPageSettingModal(false)}
          record={null}
          onSave={() => {
            fetchGoals();
            setShowGoalPageSettingModal(false);
          }}
        />
      )}
    </>
  );
}
