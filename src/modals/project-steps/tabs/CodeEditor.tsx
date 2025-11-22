import "ace-builds/src-noconflict/ace";
import "ace-builds/src-noconflict/ext-language_tools";
import "ace-builds/src-noconflict/ext-searchbox";
import "ace-builds/src-noconflict/mode-html";
import "ace-builds/src-noconflict/mode-javascript";
import "ace-builds/src-noconflict/mode-json";
import "ace-builds/src-noconflict/mode-xml";
import "ace-builds/src-noconflict/theme-tomorrow_night";
import { Spin } from "antd";
import { forwardRef, useEffect, useState } from 'react';
import AceEditor from "react-ace";

interface CodeEditorProps {
    value?: string;
    onChange?: (value: string) => void;
    mode: string;
    minLines?: number;
    maxLines?: number;
    isLoading?: boolean;
    maxWidth?: string;
}

const CodeEditor = forwardRef<HTMLDivElement, CodeEditorProps>(({ value, maxWidth, onChange, mode, minLines, maxLines, isLoading }, ref) => {
    const [editorValue, setEditorValue] = useState(value || '');

    useEffect(() => {
        // Update editor value when prop changes
        setEditorValue(value || '');
    }, [value]);

    const handleChange = (newValue: string) => {
        setEditorValue(newValue);
        if (onChange) {
            onChange(newValue);
        }
    };

    return (
        <div ref={ref} className="h-full w-full relative">
            <AceEditor
                style={{
                    height: '100%',
                    width: '100%',
                    border: '1px solid #ccc',
                    borderRadius: '8px',
                    opacity: isLoading ? 0.5 : 1,
                    pointerEvents: isLoading ? 'none' : 'auto',
                    transition: 'opacity 0.2s'
                }}
                mode={mode}
                theme="tomorrow_night"
                onChange={handleChange}
                value={editorValue}
                name="code_editor"
                width="100%"
                minLines={minLines}
                maxLines={maxLines}
                fontSize={13}
                editorProps={{ $blockScrolling: true }}
                enableBasicAutocompletion={true}
                enableLiveAutocompletion={true}
                enableSnippets={true}
                setOptions={{
                    width: maxWidth || '900px',
                    showPrintMargin: true,
                    showGutter: true,
                    showLineNumbers: true,
                    useWorker: false,
                    tabSize: 2,
                    enableBasicAutocompletion: true,
                    enableLiveAutocompletion: true,
                    enableSnippets: true,
                }}
            />

            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
                    <Spin size="large" />
                </div>
            )}
        </div>
    );
});

CodeEditor.displayName = 'CodeEditor';

export default CodeEditor;