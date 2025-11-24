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
    height?: string;
    editorWidth?: string;
}

const CodeEditor = forwardRef<HTMLDivElement, CodeEditorProps>(
    (
        {
            value,
            maxWidth,
            onChange,
            mode,
            minLines,
            maxLines,
            isLoading,
            height = '600px',
            editorWidth = '50%'
        },
        ref
    ) => {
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
            <div ref={ref} className="w-full flex gap-4 flex-col sm:flex-row" style={{ height }}>
                {/* Code Editor Section */}
                <div
                    className="relative"
                    style={{ width: editorWidth }}
                >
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
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 rounded-lg">
                            <Spin size="large" />
                        </div>
                    )}
                </div>

                {/* Preview Section */}
                <div className="flex-1 border border-gray-300 rounded-lg overflow-hidden bg-white shadow-sm">
                    <div className="h-8 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-300 flex items-center px-4">
                        <div className="flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            <span className="text-xs font-medium text-gray-600 ml-2">
                                Live Preview
                            </span>
                        </div>
                    </div>
                    <iframe
                        srcDoc={editorValue}
                        title="HTML Preview"
                        className="w-full h-[calc(100%-2rem)] border-0"
                        sandbox="allow-scripts allow-same-origin"
                    />
                </div>
            </div>
        );
    }
);

CodeEditor.displayName = 'CodeEditor';

export default CodeEditor;