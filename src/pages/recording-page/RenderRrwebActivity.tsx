
import { CaretRightOutlined, ClockCircleOutlined, EyeOutlined, KeyOutlined } from '@ant-design/icons';
import { Card, Empty, Skeleton, Space, Switch, Tag, Timeline, Typography } from 'antd';
import List from 'rc-virtual-list';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useGlobal } from '../../context/globalContext';
import { formatFromMs } from '../../helper/helper-front-end';
const { Text, Title } = Typography;

interface RrwebEvent {
    type: number;
    data: any;
    timestamp: number;
}

interface RenderRrwebActivityProps {
    events: RrwebEvent[];
    isLoading: boolean;
}

const getEventIcon = (type: number, data: any) => {
    switch (type) {
        case 0: // DomContentLoaded
            return <div className="w-4 h-4 flex items-center justify-center">
                <svg className="w-20 h-20 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
            </div>;
        case 1: // Load
            return <div className="w-4 h-4 flex items-center justify-center">
                <svg className="w-20 h-20 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
            </div>;
        case 2: // Full snapshot
            return <EyeOutlined className="text-blue-500" />;
        case 3: // Incremental snapshot
            if (data?.source === 0) { // Mutation
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                    </svg>
                </div>;
            }

            if (data?.source === 3) { // Scroll
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            if (data?.source === 4) { // Viewport resize
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-indigo-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h3a1 1 0 010 2H6.414l2.293 2.293a1 1 0 11-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 010-2h3a1 1 0 011 1v4a1 1 0 01-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L12.586 5H12zm-9 7a1 1 0 012 0v1.586l2.293-2.293a1 1 0 111.414 1.414L6.414 15H8a1 1 0 010 2H4a1 1 0 01-1-1v-4zm13-1a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 010-2h1.586l-2.293-2.293a1 1 0 111.414-1.414L15 13.586V12a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            if (data?.source === 5) { // Input
                return <KeyOutlined className="text-purple-500" />;
            }
            if (data?.source === 6) { // Touch move
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            if (data?.source === 7) { // Media interaction
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-pink-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            if (data?.source === 8) { // Style sheet rule
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            if (data?.source === 9) { // Canvas mutation
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            if (data?.source === 10) { // Font
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 0v12h8V4H6z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            if (data?.source === 11) { // Log
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-violet-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            if (data?.source === 12) { // Drag
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-rose-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L11 6.414V16a1 1 0 11-2 0V6.414L7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            return <CaretRightOutlined className="text-gray-500" />;
        case 4: // Meta event
            return <ClockCircleOutlined className="text-yellow-500" />;
        case 5: // Custom event
            if (data?.tag === 'console-log') {
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            if (data?.tag === 'console-error') {
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                </div>;
            }

            if (data?.tag === 'console-warn') {
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            if (data?.tag === 'console-info') {
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            if (data?.tag === 'console-debug') {
                return <div className="w-4 h-4 flex items-center justify-center">
                    <svg className="w-20 h-20 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                    </svg>
                </div>;
            }
            return <div className="w-4 h-4 flex items-center justify-center">
                <svg className="w-20 h-20 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                </svg>
            </div>;

        default:
            return <CaretRightOutlined className="text-gray-500" />;
    }
};

const getEventDescription = (type: number, data: any) => {
    switch (type) {
        case 0:
            return 'DOM Content Loaded';
        case 1:
            return 'Page Load Complete';
        case 2:
            return 'Page snapshot';
        case 3:
            if (data?.source === 0) { // Mutation
                if (data?.adds && data.adds.length > 0) return 'DOM Elements Added';
                if (data?.removes && data.removes.length > 0) return 'DOM Elements Removed';
                if (data?.texts && data.texts.length > 0) return 'Text Content Changed';
                if (data?.attributes && data.attributes.length > 0) return 'Attributes Modified';
                return 'DOM Mutation';
            }
            if (data?.source === 1) { // Mouse move
                return 'Mouse Movement';
            }
            if (data?.source === 2) { // Mouse interaction
                const interactionType = data?.type;
                switch (interactionType) {
                    case 0: return 'Mouse Up';
                    case 1: return 'Mouse Down';
                    case 2: return 'Click';
                    case 3: return 'Context Menu';
                    case 4: return 'Double Click';
                    case 5: return 'Focus';
                    case 6: return 'Blur';
                    case 7: return 'Touch Start';
                    case 8: return 'Touch Move';
                    case 9: return 'Touch End';
                    case 10: return 'Touch Cancel';
                    default: return 'Mouse Interaction';
                }
            }
            if (data?.source === 3) return 'Scroll';
            if (data?.source === 4) return 'Viewport Resize';
            if (data?.source === 5) { // Input
                if (data?.text) return 'Text Input';
                if (data?.isChecked !== undefined) return 'Checkbox Toggle';
                if (data?.selectedIndex !== undefined) return 'Select Option';
                return 'Input Change';
            }
            if (data?.source === 6) return 'Touch Move';
            if (data?.source === 7) { // Media interaction
                const mediaType = data?.type;
                switch (mediaType) {
                    case 0: return 'Media Play';
                    case 1: return 'Media Pause';
                    case 2: return 'Media Seeked';
                    case 3: return 'Media Volume Change';
                    case 4: return 'Media Rate Change';
                    default: return 'Media Interaction';
                }
            }
            if (data?.source === 8) return 'Style Sheet Rule';
            if (data?.source === 9) return 'Canvas Mutation';
            if (data?.source === 10) return 'Font';
            if (data?.source === 11) return 'Log';
            if (data?.source === 12) return 'Drag';
            return 'DOM Update';
        case 4:
            return 'Meta Event';
        case 5:
            if (data?.tag === 'breadcrumb') return 'Breadcrumb';
            if (data?.tag === 'performance') return 'Performance Metric';
            if (data?.tag === 'navigation') return 'Navigation';
            if (data?.tag === 'ui.click') return 'UI Click';
            if (data?.tag === 'ui.input') return 'UI Input';
            if (data?.tag === 'console-error') return 'Console Error';
            if (data?.tag === 'console-warn') return 'Console Warning';
            if (data?.tag === 'console-info') return 'Console Info';
            if (data?.tag === 'console-debug') return 'Console Debug';
            if (data?.tag === 'console-log') return 'Console Log';
            if (data?.tag === 'http') return 'HTTP Request';
            return 'Custom Event';
        default:
            return 'Unknown Event';
    }
};

const getEventTypeTag = (type: number, data: any) => {
    switch (type) {
        case 0:
            return <Tag color="orange">DOM Ready</Tag>;
        case 1:
            return <Tag color="green">Load</Tag>;
        case 2:
            return <Tag color="blue">Snapshot</Tag>;
        case 3:
            if (data?.source === 0) return <Tag color="red">Mutation</Tag>;
            if (data?.source === 1) return <Tag color="blue">Mouse Move</Tag>;
            if (data?.source === 2) return <Tag color="green">Interaction</Tag>;
            if (data?.source === 3) return <Tag color="cyan">Scroll</Tag>;
            if (data?.source === 4) return <Tag color="indigo">Resize</Tag>;
            if (data?.source === 5) return <Tag color="purple">Input</Tag>;
            if (data?.source === 6) return <Tag color="orange">Touch</Tag>;
            if (data?.source === 7) return <Tag color="pink">Media</Tag>;
            if (data?.source === 8) return <Tag color="teal">Stylesheet</Tag>;
            if (data?.source === 9) return <Tag color="amber">Canvas</Tag>;
            if (data?.source === 10) return <Tag color="emerald">Font</Tag>;
            if (data?.source === 11) return <Tag color="violet">Log</Tag>;
            if (data?.source === 12) return <Tag color="rose">Drag</Tag>;
            return <Tag color="default">Update</Tag>;
        case 4:
            return <Tag color="yellow">Meta</Tag>;
        case 5:
            if (data?.tag === 'console-error') return <Tag color="red">Error</Tag>;
            if (data?.tag === 'console-warn') return <Tag color="yellow">Warning</Tag>;
            if (data?.tag === 'console-info') return <Tag color="blue">Info</Tag>;
            if (data?.tag === 'console-debug') return <Tag color="green">Debug</Tag>;
            if (data?.tag === 'console-log') return <Tag color="gray">Log</Tag>;
            return <Tag color="orange">Custom</Tag>;
        default:
            return <Tag color="default">Unknown</Tag>;
    }
};

const formatTimestamp = (timestamp: number, startTime: number) => {
    const relativeTime = timestamp - startTime;
    return formatFromMs(relativeTime);

};

export default function RenderRrwebActivity({ events, isLoading }: RenderRrwebActivityProps) {
    const { darkMode } = useTheme();
    const startTime = events?.length > 0 ? events?.[0]?.timestamp : 0;
    const listRef = useRef<any>(null); // Reference to rc-virtual-list
    const eventRefsRef = useRef<HTMLDivElement[]>([]);
    const [syncScrolling, setSyncScrolling] = useState(localStorage.getItem("syncScrolling") === "true");

    const currentTime = useGlobal(state => state.currentTime);
    const setMoveToTime = useGlobal(state => state.setMoveToTime);


    useEffect(() => {
        if (!syncScrolling || !listRef.current || !events?.length) return;

        let activeEventIndex = -1;
        let nearestFutureIndex = -1;

        // Find the active event and nearest future event based on currentTime
        for (let i = 0; i < events.length; i++) {
            const eventTime = events[i].timestamp - startTime;
            if (eventTime <= currentTime) {
                activeEventIndex = i;
            } else {
                nearestFutureIndex = i;
                break;
            }
        }

        // Scroll to the active event using rc-virtual-list's API
        if (activeEventIndex >= 0) {
            try {
                const scrollOptions = {
                    index: activeEventIndex,
                    // If we're close to the next event, align to start to show what's coming
                    align: nearestFutureIndex !== -1 &&
                        events[nearestFutureIndex].timestamp - events[activeEventIndex].timestamp < 1000
                        ? 'start' : 'center',
                    smooth: true // Enable smooth scrolling
                };

                // Use requestAnimationFrame to ensure smooth scrolling
                requestAnimationFrame(() => {
                    if (listRef.current) {
                        listRef.current.scrollTo(scrollOptions);
                    }
                });
            } catch (error) {
                console.error('Failed to scroll:', error);
            }
        }
    }, [currentTime, events, startTime, syncScrolling]);

    const handleEventClick = (event: RrwebEvent, index: number) => {
        const relativeTime = event.timestamp - startTime;
        setMoveToTime(relativeTime);
    };


    if (isLoading) {
        return <Skeleton paragraph={{ rows: 10, width: "100%" }} active style={{ marginTop: "10px", padding: "10px" }} />;
    }
    return (
        <div
            className={`px-4 py-6 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}
        >
            <div className="flex items-center justify-end">
                <div className={`flex items-center gap-2 px-3 py-1 rounded-md ${darkMode ? 'bg-gray-700' : 'bg-white'} border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}>
                    <span className={`text-12px ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                        Sync scrolling
                    </span>
                    <Switch
                        data-tooltip-id="global"
                        data-tooltip-content={syncScrolling ? "Disable sync scrolling" : "Enable sync scrolling"}
                        checked={syncScrolling}
                        onChange={(checked) => {
                            setSyncScrolling(checked);
                            localStorage.setItem("syncScrolling", checked.toString());
                        }}
                        style={{
                            backgroundColor: syncScrolling ? '#22c55e' : undefined,
                        }}
                        size="small"
                    />
                </div>
            </div>

            {events?.length === 0 && (
                <Empty className="dark:text-gray-200 text-black-500 text-[15px]" description="No events found" />
            )}

            <List
                ref={listRef}
                data={events || []}
                height={500}
                itemHeight={200}
                itemKey="timestamp"
                className="mt-[30px]"
                virtual={true}
            >
                {(item, index) => (
                    <Timeline
                        mode="left"
                        className="custom-timeline p-[5px] border-r border-gray-200 dark:border-gray-700"
                        items={[{
                            color: currentTime && item.timestamp <= currentTime + startTime ? '#1890ff' : '#d9d9d9',
                            dot: getEventIcon(item.type, item.data),
                            children: (
                                <>

                                    {index === 0 && (
                                        <div className=" p-[10px]">

                                        </div>
                                    )}
                                    <div
                                        ref={el => {
                                            if (el) eventRefsRef.current[index] = el;
                                        }}
                                    >
                                        <Card
                                            size="small"
                                            className={`mb-2 cursor-pointer transition-all duration-200 border-1 border-gray-200 dark:border-gray-700 ${darkMode ? ' border-gray-700' : ' border-gray-200'
                                                } ${currentTime && item.timestamp <= currentTime + startTime ? 'ring-2 ring-blue-500' : ''}`}
                                            onClick={() => handleEventClick(item, events?.indexOf(item))}
                                        >
                                            <Space direction="vertical" size={4} className="w-full">
                                                <div className="flex items-center justify-between">
                                                    <Space>
                                                        {getEventTypeTag(item.type, item.data)}
                                                        <Text className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                                            {getEventDescription(item.type, item.data)}
                                                        </Text>
                                                    </Space>
                                                    <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        {formatTimestamp(item.timestamp, startTime)}
                                                    </Text>
                                                </div>

                                                {item.data?.source === 2 && item.data?.x !== undefined && item.data?.y !== undefined && (
                                                    <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        Position: ({item.data.x}, {item.data.y})
                                                    </Text>
                                                )}

                                                {item.data?.source === 5 && item.data?.text && (
                                                    <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        Input: "{item.data.text.substring(0, 30)}{item.data.text.length > 30 ? '...' : ''}"
                                                    </Text>
                                                )}

                                                {item.data?.source === 3 && item.data?.x !== undefined && item.data?.y !== undefined && (
                                                    <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        Scroll to: ({item.data.x}, {item.data.y})
                                                    </Text>
                                                )}

                                                {item.data?.source === 0 && (
                                                    <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        {item.data?.adds?.length > 0 && `Added: ${item.data.adds.length} elements`}
                                                        {item.data?.removes?.length > 0 && `Removed: ${item.data.removes.length} elements`}
                                                        {item.data?.texts?.length > 0 && `Text changes: ${item.data.texts.length}`}
                                                        {item.data?.attributes?.length > 0 && `Attr changes: ${item.data.attributes.length}`}
                                                    </Text>
                                                )}

                                                {item.data?.source === 4 && item.data?.width && item.data?.height && (
                                                    <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        Size: {item.data.width} x {item.data.height}
                                                    </Text>
                                                )}

                                                {item.data?.source === 7 && item.data?.property && (
                                                    <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        {item.data.property}: {item.data.value}
                                                    </Text>
                                                )}

                                                {item.type === 5 && item.data?.message && !item.data?.tag?.includes('console-')(
                                                    <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        {item.data.message.substring(0, 50)}{item.data.message.length > 50 ? '...' : ''}
                                                    </Text>
                                                )}

                                                {item.type === 5 && item.data?.tag?.includes('console-') && (
                                                    <Text className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                                        {item.data.payload.message.substring(0, 50)}{item.data.payload.message.length > 50 ? '...' : ''}
                                                    </Text>
                                                )}
                                            </Space>
                                        </Card>
                                    </div>


                                    {index === events?.length - 1 && (
                                        <div className=" p-[100px]">

                                        </div>
                                    )}
                                </>
                            )
                        }]}
                    />
                )}
            </List>
        </div>
    );
}
