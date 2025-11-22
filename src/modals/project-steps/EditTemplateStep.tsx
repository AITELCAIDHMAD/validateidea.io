import { Tabs } from 'antd';
import { useState } from 'react';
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

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Tabs
                activeKey={activeTab}
                onChange={setActiveTab}
                style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
                className="edit-template-tabs"
                centered
            >
                <TabPane tab="Drag and Drop Editor" key="ui-editor">
                    <EditorTab templateData={templateData} />
                </TabPane>
                <TabPane tab="Code Editor" key="code-editor">
                    <div style={{ padding: '20px' }}>
                        <CodeEditorTab templateData={templateData} onDataChange={(data) => {
                            console.log(data);
                        }} />
                    </div>
                </TabPane>
                <TabPane tab="Preview" key="preview">
                    <div style={{ padding: '20px' }}>
                        <PreviewTab templateData={templateData} />
                    </div>
                </TabPane>
            </Tabs>
        </div>
    );
}
