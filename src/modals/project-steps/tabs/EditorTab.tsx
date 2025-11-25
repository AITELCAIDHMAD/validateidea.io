import grapesjs, { Editor } from 'grapesjs';
import gjsBlocksBasic from 'grapesjs-blocks-basic';
import gjsNavbar from 'grapesjs-navbar';
import gjsPluginExport from 'grapesjs-plugin-export';
import gjsPluginForms from 'grapesjs-plugin-forms';
import gjsPresetWebpage from 'grapesjs-preset-webpage';
import gjsStyleBg from 'grapesjs-style-bg';
import gjsTooltip from 'grapesjs-tooltip';
import gjsTyped from 'grapesjs-typed';
import 'grapesjs/dist/css/grapes.min.css';
import { useEffect, useRef } from 'react';
import { Template } from '../SelectTemplateStep';

import gjsTailwind from 'grapesjs-tailwind';
import { uploadFiles } from '../../../fetchServer';
import { form1, form10, form11, form12, form13, form14, form15, form16, form17, form18, form19, form2, form20, form21, form22, form23, form24, form25, form3, form4, form5, form6, form7, form8, form9 } from './FormsComponent';


export default function EditorTab({ templateData, onBodyChange }: { templateData: Template | null, onBodyChange: (bodyPart: string, css: string) => void }) {
    const editorRef = useRef<Editor | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);


    useEffect(() => {
        if (containerRef.current && !editorRef.current && templateData?.html) {
            editorRef.current = grapesjs.init({
                container: containerRef.current,
                height: '100vh',
                width: '100%',
                storageManager: false,
                components: templateData?.html || '',
                plugins: [
                    gjsPresetWebpage,
                    gjsBlocksBasic,
                    gjsPluginForms,
                    gjsNavbar,
                    gjsTooltip,
                    gjsTyped,
                    gjsStyleBg,
                    gjsPluginExport,
                    gjsTailwind,
                ],
                pluginsOpts: {
                    [gjsPresetWebpage as any]: {
                        modalImportTitle: 'Import Template',
                        modalImportLabel: '<div style="margin-bottom: 10px; font-size: 13px;">Paste your HTML/CSS code here</div>',
                        modalImportContent: (editor: Editor) => {
                            return editor.getHtml() + '<style>' + editor.getCss() + '</style>';
                        },
                    },
                    [gjsBlocksBasic as any]: {},
                    [gjsPluginForms as any]: {},
                    [gjsNavbar as any]: {},
                    [gjsPluginExport as any]: {
                        inlineCss: true,
                    },
                    [gjsTailwind as any]: {},
                },
                domComponents: {
                    // Forces all new component styles to be inline
                    stylePrefix: '',
                },
                cssComposer: {
                    rules: [],
                },


                canvas: {
                    styles: [
                        'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css',
                        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
                        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
                    ],
                    scripts: [
                        'https://cdn.tailwindcss.com',
                        'https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js',
                    ],
                },
                styleManager: {
                    sectors: [
                        {
                            name: 'General',
                            open: true,
                            buildProps: ['float', 'display', 'position', 'top', 'right', 'left', 'bottom'],
                        },
                        {
                            name: 'Dimension',
                            open: false,
                            buildProps: ['width', 'height', 'max-width', 'min-height', 'margin', 'padding'],
                        },
                        {
                            name: 'Typography',
                            open: false,
                            buildProps: ['font-family', 'font-size', 'font-weight', 'letter-spacing', 'color', 'line-height', 'text-align', 'text-decoration', 'text-shadow'],
                        },
                        {
                            name: 'Decorations',
                            open: false,
                            buildProps: ['background-color', 'border-radius', 'border', 'box-shadow', 'background'],
                        },
                        {
                            name: 'Extra',
                            open: false,
                            buildProps: ['transition', 'perspective', 'transform'],
                        },
                        {
                            name: 'Flex',
                            open: false,
                            buildProps: ['flex-direction', 'flex-wrap', 'justify-content', 'align-items', 'align-content', 'order', 'flex-basis', 'flex-grow', 'flex-shrink', 'align-self'],
                        },
                    ],
                },
                blockManager: {
                    appendTo: '#blocks',
                },
                layerManager: {
                    appendTo: '#layers',
                },
                traitManager: {
                    appendTo: '#traits',
                },
                selectorManager: {
                    appendTo: '#styles',
                },
                panels: {
                    defaults: [
                        {
                            id: 'layers',
                            el: '.panel__right',
                            resizable: {
                                maxDim: 350,
                                minDim: 200,
                                tc: false,
                                cl: true,
                                cr: false,
                                bc: false,
                            },
                        },
                        {
                            id: 'panel-switcher',
                            el: '.panel__switcher',
                            buttons: [

                                {
                                    id: 'show-style',
                                    active: true,
                                    label: '<i class="fa fa-paint-brush"></i>',
                                    command: 'show-styles',
                                    togglable: false,
                                },
                                {
                                    id: 'show-traits',
                                    active: true,
                                    label: '<i class="fa fa-cog"></i>',
                                    command: 'show-traits',
                                    togglable: false,
                                },
                            ],
                        },
                        {
                            id: 'panel-devices',
                            el: '.panel__devices',
                            buttons: [
                                {
                                    id: 'device-desktop',
                                    label: '<i class="fa fa-desktop"></i>',
                                    command: 'set-device-desktop',
                                    active: true,
                                    togglable: false,
                                },
                                {
                                    id: 'device-tablet',
                                    label: '<i class="fa fa-tablet"></i>',
                                    command: 'set-device-tablet',
                                    togglable: false,
                                },
                                {
                                    id: 'device-mobile',
                                    label: '<i class="fa fa-mobile"></i>',
                                    command: 'set-device-mobile',
                                    togglable: false,
                                },
                            ],
                        },
                    ],
                },
                deviceManager: {
                    devices: [
                        {
                            name: 'Desktop',
                            width: '',
                        },
                        {
                            name: 'Tablet',
                            width: '768px',
                            widthMedia: '992px',
                        },
                        {
                            name: 'Mobile',
                            width: '320px',
                            widthMedia: '480px',
                        },
                    ],
                },
                assetManager: {
                    upload: '/api/upload/files',
                    uploadFile: async (e: any) => {
                        const files = e.dataTransfer ? e.dataTransfer.files : e.target.files;
                        const formData = new FormData();

                        for (let i = 0; i < files.length; i++) {
                            formData.append('files', files[i]);
                        }

                        // Show loading indicator
                        const loadingAsset = {
                            src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iNTAiIHZpZXdCb3g9IjAgMCA1MCA1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyNSIgY3k9IjI1IiByPSIyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTg5MGZmIiBzdHJva2Utd2lkdGg9IjMiPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9InN0cm9rZS1kYXNoYXJyYXkiIGR1cj0iMXMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiB2YWx1ZXM9IjAgMTI1OzEyNSAwIi8+PC9jaXJjbGU+PC9zdmc+',
                            type: 'image',
                            name: 'Uploading...'
                        };
                        editorRef.current?.Assets.add([loadingAsset]);

                        try {
                            const response = await uploadFiles('/api/upload/files', formData);

                            // Remove loading indicator
                            const assets = editorRef.current?.Assets.getAll();
                            const loadingIndex = assets?.findIndex((a: any) => a.get('name') === 'Uploading...');
                            if (loadingIndex !== undefined && loadingIndex !== -1) {
                                editorRef.current?.Assets.remove(assets?.at(loadingIndex));
                            }

                            if (response.error) {
                                return [];
                            }

                            const S3_BASE_URL = "https://nbg1.your-objectstorage.com/bugrecorder-upload";


                            const uploadedAssets = response.filePaths.map((url: string) => ({
                                src: S3_BASE_URL + '/' + url,
                                type: 'image',
                                name: url.split('/').pop()
                            }))

                            // add assets to editor
                            editorRef.current?.Assets.add(uploadedAssets);

                            return uploadedAssets;
                        } catch (error) {
                            console.error('Error uploading file:', error);

                            // Remove loading indicator on error
                            const assets = editorRef.current?.Assets.getAll();
                            const loadingIndex = assets?.findIndex((a: any) => a.get('name') === 'Uploading...');
                            if (loadingIndex !== undefined && loadingIndex !== -1) {
                                editorRef.current?.Assets.remove(assets?.at(loadingIndex));
                            }

                            return [];
                        }
                    },
                },
            });


            editorRef.current.on('load', () => {
                const cats = editorRef.current?.BlockManager.getCategories() as any;

                let i = 10;
                cats.each(cat => {
                    if (!cat.get('order')) cat.set('order', i++);
                });

                // your AA should always be top
                const aaCat = cats.where({ id: 'Forms' })[0];
                if (aaCat) aaCat.set('order', 1);

                editorRef.current?.BlockManager?.render();
            });


            editorRef.current.DomComponents.addType('full-row', {
                model: {
                    defaults: {
                        tagName: 'div',
                        attributes: { class: 'full-row-item' },
                        styles: `
                      .full-row-item {
                        display: block;
                        width: 100%;
                      }
                    `,
                    },
                },
            });


            editorRef.current.BlockManager.add('signup-form-21', form21);

            editorRef.current.BlockManager.add('signup-form-22', form22);

            editorRef.current.BlockManager.add('signup-form-23', form23);
            editorRef.current.BlockManager.add('signup-form-24', form24);
            editorRef.current.BlockManager.add('signup-form-25', form25);

            editorRef.current.BlockManager.add('signup-form-2', form1);

            editorRef.current.BlockManager.add('signup-form-2', form2);

            editorRef.current.BlockManager.add('signup-form-3', form3);

            editorRef.current.BlockManager.add('signup-form-4', form4);

            editorRef.current.BlockManager.add('signup-form-5', form5);
            editorRef.current.BlockManager.add('signup-form-6', form6);

            editorRef.current.BlockManager.add('signup-form-7', form7);

            editorRef.current.BlockManager.add('signup-form-8', form8);

            editorRef.current.BlockManager.add('signup-form-9', form9);

            editorRef.current.BlockManager.add('signup-form-10', form10);

            editorRef.current.BlockManager.add('signup-form-11', form11);

            editorRef.current.BlockManager.add('signup-form-12', form12);

            editorRef.current.BlockManager.add('signup-form-13', form13);

            editorRef.current.BlockManager.add('signup-form-14', form14);

            editorRef.current.BlockManager.add('signup-form-15', form15);

            editorRef.current.BlockManager.add('signup-form-16', form16);

            editorRef.current.BlockManager.add('signup-form-17', form17);

            editorRef.current.BlockManager.add('signup-form-18', form18);

            editorRef.current.BlockManager.add('signup-form-19', form19);

            editorRef.current.BlockManager.add('signup-form-20', form20);

            // Add custom commands
            editorRef.current.Commands.add('set-device-desktop', {
                run: (editor) => editor.setDevice('Desktop'),
            });
            editorRef.current.Commands.add('set-device-tablet', {
                run: (editor) => editor.setDevice('Tablet'),
            });
            editorRef.current.Commands.add('set-device-mobile', {
                run: (editor) => editor.setDevice('Mobile'),
            });
            editorRef.current.Commands.add('show-styles', {
                run: (editor) => {
                    const sm = editor.StyleManager;
                    sm.render();
                },
            });
            editorRef.current.Commands.add('show-traits', {
                run: (editor) => {
                    const tm = editor.TraitManager;
                    tm.render();
                },
            });

            // Force inline CSS styles
            editorRef.current.on('component:update', (cmp) => {
                const style = cmp.getStyle();
                if (style && Object.keys(style).length) {
                    cmp.setStyle(style); // forces inline style refresh
                }
            });

            // Force inline styles on component add
            editorRef.current.on('component:add', (cmp) => {
                const convertToInline = (comp: any) => {
                    const styles = comp.getStyle();
                    if (Object.keys(styles).length > 0) {
                        comp.addStyle(styles);
                    }
                    comp.components().forEach(convertToInline);
                };
                convertToInline(cmp);
            });

            // Convert existing styles to inline on load
            const components = editorRef.current.getComponents();
            components.forEach((component: any) => {
                const convertToInline = (comp: any) => {
                    const styles = comp.getStyle();
                    if (Object.keys(styles).length > 0) {
                        comp.addStyle(styles);
                    }
                    comp.components().forEach(convertToInline);
                };
                convertToInline(component);
            });

            // Listen for changes and update templateData
            editorRef.current.on('update', () => {
                if (editorRef.current && templateData) {
                    const bodyPart = editorRef.current.getHtml();


                    onBodyChange(bodyPart, editorRef.current.getCss() || '');
                }
            });

            // Load external scripts and styles dynamically
            editorRef.current.on('canvas:ready', () => {
                const iframeHead = editorRef.current?.Canvas.getDocument().head;

                if (iframeHead) {
                    // Load external stylesheets
                    const stylesheets = [
                        'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css',
                        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
                        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
                    ];

                    stylesheets.forEach(href => {
                        const link = document.createElement('link');
                        link.rel = 'stylesheet';
                        link.href = href;
                        iframeHead.appendChild(link);
                    });

                    // Load external scripts
                    const scripts = [
                        'https://cdn.tailwindcss.com',
                        'https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js',
                    ];

                    scripts.forEach(src => {
                        const script = document.createElement('script');
                        script.src = src;
                        iframeHead.appendChild(script);
                    });
                }
            });
        }

        return () => {
            if (editorRef.current) {
                editorRef.current.destroy();
                editorRef.current = null;
            }
        };
    }, []);

    return (

        <>
            <div style={{ height: '100vh', width: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    backgroundColor: '#444',
                    color: '#fff',
                    borderBottom: '1px solid #333'
                }}>
                    <div style={{ display: 'inline-block' }}>
                        <div className="panel__devices"></div>
                    </div>
                    <div style={{ display: 'inline-block' }}>
                        <div className="panel__switcher"></div>
                    </div>
                </div>
                <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                    <div style={{
                        width: '250px',
                        backgroundColor: '#f8f8f8',
                        borderRight: '1px solid #ddd',
                        overflow: 'auto'
                    }}>
                        <div id="blocks" style={{ padding: '0px' }}></div>
                    </div>
                    <div style={{ flex: 1 }}>
                        <div ref={containerRef} style={{ height: '100%', width: '100%' }} />

                    </div>
                    <div style={{
                        width: '200px',
                        backgroundColor: '#f8f8f8',
                        borderLeft: '1px solid #ddd',
                        overflow: 'auto'
                    }}>
                        <div className="panel__right" style={{ height: '100%' }}>
                            <div id="traits" style={{ padding: '0px' }}></div>
                            <div id="styles" style={{ padding: '0px' }}></div>
                            <div id="attributes" style={{ padding: '0px' }}></div>
                            <div id="settings" style={{ padding: '0px' }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
