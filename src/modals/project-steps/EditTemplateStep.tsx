import { Tabs } from 'antd';
import { useEffect, useState } from 'react';
import { useDeviceDetection } from '../../hooks/useDeviceDetection';
import { MobileNoteModal } from '../MobileNoteModal';
import CustomizeTemplateAI from './CustomizeTemplateAI';
import { Template } from './SelectTemplateStep';
import CodeEditorTab from './tabs/CodeEditorTab';
import EditorTab from './tabs/EditorTab';
import PreviewTab from './tabs/PreviewTab';

const { TabPane } = Tabs;

interface EditTemplateStepProps {
    templateData: Template | null;
}

export default function EditTemplateStep2({ templateData }: EditTemplateStepProps) {
    const [activeTab, setActiveTab] = useState('ui-editor');

    const { isMobile } = useDeviceDetection();
    const [showMobileNoteModal, setShowMobileNoteModal] = useState(false);

    useEffect(() => {
        if (isMobile) {
            setShowMobileNoteModal(true);
        }
    }, [isMobile]);

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Tabs
                activeKey={activeTab}
                onChange={setActiveTab}
                style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
                className="edit-template-tabs"
                centered
            >
                <TabPane tab="UI Editor" key="ui-editor">
                    <EditorTab templateData={templateData} />
                </TabPane>
                <TabPane tab="Code Editor" key="code-editor">
                    <div style={{ padding: '20px' }}>
                        <CodeEditorTab templateData={templateData} onDataChange={(data) => {
                            console.log(data);
                        }} />
                    </div>
                </TabPane>
                <TabPane tab="AI Editor" key="ai-editor">
                    <div style={{ padding: '20px' }}>
                        <CustomizeTemplateAI templateData={templateData} />
                    </div>
                </TabPane>
                <TabPane tab="Preview" key="preview">
                    <div style={{ padding: '20px' }}>
                        <PreviewTab templateData={templateData} />
                    </div>
                </TabPane>
            </Tabs>

            {isMobile && showMobileNoteModal && <MobileNoteModal isOpen={showMobileNoteModal} onClose={() => { setShowMobileNoteModal(false) }} />}

        </div>
    );
}
