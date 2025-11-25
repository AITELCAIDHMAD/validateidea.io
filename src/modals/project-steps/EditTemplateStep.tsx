import { CodeOutlined, EditOutlined, EyeOutlined, RobotOutlined } from '@ant-design/icons';
import { Tabs } from 'antd';
import * as cheerio from 'cheerio';
import { useEffect, useState } from 'react';
import { useGlobal } from '../../context/globalContext';
import { beautifyHTML } from '../../helper/helper-front-end';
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
    onDataChange: (data: Template) => void;
}

export default function EditTemplateStep2() {
    const [activeTab, setActiveTab] = useState('ui-editor');

    const { isMobile } = useDeviceDetection();
    const [showMobileNoteModal, setShowMobileNoteModal] = useState(false);

    const templateData = useGlobal((state) => state.templateData);
    const setTemplateData = useGlobal((state) => state.setTemplateData);


    const onDataChange = (data: Partial<Template>) => {
        setTemplateData({ ...templateData, ...data } as Template);
    };

    useEffect(() => {
        if (isMobile) {
            setShowMobileNoteModal(true);
        }
    }, [isMobile]);

    const handleBodyChange = (bodyPart: string, css: string) => {
        const $ = cheerio.load(templateData?.html || '');


        // add styles to head
        $('head').append(`<style>${css}</style>`);

        const headPart = $('head').html() || '';

        const fullHtml = headPart + bodyPart;
        onDataChange({ ...templateData, html: beautifyHTML(fullHtml) } as Template);
    }

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    padding: '20px 20px 0 20px',
                    marginBottom: '20px'
                }}>
                    <div style={{
                        display: 'inline-flex',
                        backgroundColor: '#f0f0f0',
                        borderRadius: '8px',
                        padding: '4px',
                        gap: '4px'
                    }}>
                        <button
                            onClick={() => setActiveTab('ui-editor')}
                            style={{
                                padding: '8px 20px',
                                border: 'none',
                                borderRadius: '6px',
                                backgroundColor: activeTab === 'ui-editor' ? '#1890ff' : 'transparent',
                                color: activeTab === 'ui-editor' ? '#fff' : '#000',
                                cursor: 'pointer',
                                fontWeight: activeTab === 'ui-editor' ? '600' : '400',
                                transition: 'all 0.3s ease',
                                fontSize: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}
                        >
                            <EditOutlined />
                            UI Editor
                        </button>
                        <button
                            onClick={() => setActiveTab('code-editor')}
                            style={{
                                padding: '8px 20px',
                                border: 'none',
                                borderRadius: '6px',
                                backgroundColor: activeTab === 'code-editor' ? '#1890ff' : 'transparent',
                                color: activeTab === 'code-editor' ? '#fff' : '#000',
                                cursor: 'pointer',
                                fontWeight: activeTab === 'code-editor' ? '600' : '400',
                                transition: 'all 0.3s ease',
                                fontSize: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}
                        >
                            <CodeOutlined />
                            Code Editor
                        </button>
                        <button
                            onClick={() => setActiveTab('ai-editor')}
                            style={{
                                padding: '8px 20px',
                                border: 'none',
                                borderRadius: '6px',
                                backgroundColor: activeTab === 'ai-editor' ? '#1890ff' : 'transparent',
                                color: activeTab === 'ai-editor' ? '#fff' : '#000',
                                cursor: 'pointer',
                                fontWeight: activeTab === 'ai-editor' ? '600' : '400',
                                transition: 'all 0.3s ease',
                                fontSize: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}
                        >
                            <RobotOutlined />
                            AI Editor
                        </button>
                        <button
                            onClick={() => setActiveTab('preview')}
                            style={{
                                padding: '8px 20px',
                                border: 'none',
                                borderRadius: '6px',
                                backgroundColor: activeTab === 'preview' ? '#1890ff' : 'transparent',
                                color: activeTab === 'preview' ? '#fff' : '#000',
                                cursor: 'pointer',
                                fontWeight: activeTab === 'preview' ? '600' : '400',
                                transition: 'all 0.3s ease',
                                fontSize: '14px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                            }}
                        >
                            <EyeOutlined />
                            Preview
                        </button>
                    </div>
                </div>

                <div style={{ flex: 1, overflow: 'auto' }}>
                    {activeTab === 'ui-editor' && <EditorTab templateData={templateData} onBodyChange={handleBodyChange} />}
                    {activeTab === 'code-editor' && (
                        <div style={{ padding: '20px' }}>
                            <CodeEditorTab templateData={templateData} onDataChange={(data) => {
                                onDataChange(data);
                            }} />
                        </div>
                    )}
                    {activeTab === 'ai-editor' && (
                        <div style={{ padding: '20px' }}>
                            <CustomizeTemplateAI templateData={templateData} onCustomize={(data) => {
                                onDataChange({ ...templateData, html: data } as Template);
                            }} />
                        </div>
                    )}
                    {activeTab === 'preview' && (
                        <div style={{ padding: '20px' }}>
                            <PreviewTab templateData={templateData} />
                        </div>
                    )}
                </div>
            </div>

            {isMobile && showMobileNoteModal && <MobileNoteModal isOpen={showMobileNoteModal} onClose={() => { setShowMobileNoteModal(false) }} />}

        </div>
    );
}
