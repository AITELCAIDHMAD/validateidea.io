import { Splitter } from "antd";
import React, { useCallback, useEffect } from 'react';
import UserDetails from '../../components/userDetails';
import { BASE_URL } from '../../config/config-front-end';
import { useAuth } from '../../context/AuthContext';
import { useGlobal } from '../../context/globalContext';
import { scrollTo } from '../../helper/helper-front-end';
import { showInfo } from '../../notification/notification';
import TopHeader from '../../ui-components/topHeader';
import PlayRecording from './PlayRecording';
import RecordingTable, { RecordingResult } from './RecordingTable';

import { unpackMultiple } from "msgpackr";
import { useDeviceDetection } from '../../hooks/useDeviceDetection';


interface RecordingEvent {
    type: number;
    data: any;
    timestamp: number;
}

interface Network {
    id: string;
    name: string;
    description: string;
}

interface Error {
    id: string;
    message: string;
    stack: string;
}

interface ConsoleLog {
    id: string;
    message: string;
    type: string;
}


export default function RecordingPage() {
    const [events, setEvents] = React.useState<RecordingEvent[] | null>(null);
    const [isPlaying, setIsPlaying] = React.useState(false);
    const [selectedRecording, setSelectedRecording] = React.useState<RecordingResult | null>(null);
    const [networks, setNetworks] = React.useState<Network[]>([]);
    const [errors, setErrors] = React.useState<Error[]>([]);
    const [consoleLogs, setConsoleLogs] = React.useState<ConsoleLog[]>([]);

    const [recordings, setRecordings] = React.useState<RecordingResult[]>([]);

    const [isLoading, setIsLoading] = React.useState(true);

    const selectedDomain = useGlobal(state => state.selectedDomain);
    const timeRange = useGlobal(state => state.timeRange);
    const { userData } = useAuth();
    const { isDesktop } = useDeviceDetection();
    const [openedRecords, setOpenedRecords] = React.useState<{ [key: string]: boolean }>(() => {
        const saved = localStorage.getItem('openedRecordings');
        return saved ? JSON.parse(saved) : {};
    });

    const [isCurrentRecordingPlaying, setIsCurrentRecordingPlaying] = React.useState(false);

    const selectedDomainObject = useGlobal(state => state.selectedDomainObject);


    // we set setIsLoading to false when selectedDomain is not set
    useEffect(() => {
        if (!selectedDomain) {
            setIsLoading(false);
        }
    }, [selectedDomain])



    const handleSetRecordings = useCallback((recordings: RecordingResult[]) => {
        setIsLoading(false);
        setRecordings(recordings);
        console.log("set recordings", recordings);
    }, [setIsLoading])


    const setEmptyState = useCallback(() => {
        setEvents(null);
        setErrors([]);
        setConsoleLogs([]);
        setNetworks([]);
        setIsPlaying(false);
        setSelectedRecording(null);
    }, [])

    const fetchRRWebEvents = useCallback(async (file_path: string, record: RecordingResult) => {
        try {
            setIsLoading(true);
            setEmptyState();
            let retryCount = 0;
            const maxRetries = 3;
            let binaryData;

            while (retryCount < maxRetries) {
                try {
                    const response = await fetch(`${BASE_URL}/api/s3/recordingAll`, {
                        method: "POST",
                        body: JSON.stringify({ file_path: file_path, from: "recording", userEmail: userData?.userEmail, userId: userData?.userId }),
                        headers: {
                            "Content-Type": "application/json"
                        }
                    });

                    if (!response.ok) {
                        throw new Error(`HTTP error! status: ${response.status}`);
                    }

                    binaryData = await response.arrayBuffer();
                    break;

                } catch (error) {
                    retryCount++;
                    if (retryCount === maxRetries) {
                        throw new Error(`Failed after ${maxRetries} attempts: ${error.message}`);
                    }
                    // Exponential backoff
                    await new Promise(resolve => setTimeout(resolve, Math.pow(2, retryCount) * 1000));
                }
            }


            // check is there is data in the binaryData
            if (!binaryData || binaryData.length === 0) {
                setEmptyState();
                return;
            }



            const data = unpackMultiple(new Uint8Array(binaryData));



            if (!data) {
                setEmptyState();
                return;
            };




            const combined = data.reduce(
                (acc, curr) => {
                    acc.console_logs.push(...(curr.console_logs || []));
                    acc.network_events.push(...(curr.network_events || []));
                    acc.recording_events.push(...(curr.recording_events || []));
                    return acc;
                },
                { console_logs: [], network_events: [], recording_events: [] }
            );


            const errors = combined.console_logs.filter((log: any) => log.type === 'error');

            setEvents(combined.recording_events);
            setErrors(errors);

            setNetworks(combined.network_events);
            setConsoleLogs(combined.console_logs);
            setIsPlaying(true);
            console.log("events", combined.recording_events);

        } catch (error) {
            console.error('Error fetching and decompressing rrweb events: for file Path', file_path, error);
            setEmptyState();
        } finally {
            setIsLoading(false);
        }
    }, [setEvents, setErrors, setConsoleLogs, setNetworks, setIsPlaying, setIsLoading, userData, setEmptyState])


    const handleRowClick = useCallback((record: RecordingResult, from: "click" | "next" | "other") => {
        console.log("handleRowClick", record);
        if (!record) {
            setEmptyState();
            return;
        }


        if (isCurrentRecordingPlaying && timeRange.name === "realtime" && from != "click") {
            return;
        }


        setTimeout(() => {
            setSelectedRecording(record); // Set selected recording immediately
        }, 0);

        setTimeout(() => {
            scrollTo("#header");
        }, 0);


        const newOpenedRecords = {
            ...openedRecords,
            [record.timestamp]: true
        };
        setOpenedRecords(newOpenedRecords);
        localStorage.setItem('openedRecordings', JSON.stringify(newOpenedRecords));

        fetchRRWebEvents(record.recording_path, record);
    }, [fetchRRWebEvents, openedRecords, setOpenedRecords, setSelectedRecording, setEmptyState, isCurrentRecordingPlaying, timeRange.name])

    const handleShowNextVideo = useCallback(async () => {

        setIsPlaying(false);

        // Find index of current recording and play next one
        const currentIndex = recordings.findIndex(r => r.timestamp === selectedRecording?.timestamp);
        if (currentIndex >= 0 && currentIndex < recordings.length - 1) {
            const nextRecording = recordings[currentIndex + 1];
            if (nextRecording) {
                setIsCurrentRecordingPlaying(false);
                setTimeout(() => {
                    handleRowClick(nextRecording, "next");
                }, 100);
            }
        } else {
            showInfo("No more recordings to play in this page");

            // keep the current recording
            setIsPlaying(false);
            setEvents(null);
            setErrors([]);
            setConsoleLogs([]);
            setNetworks([]);
            setSelectedRecording(null);
        }


    }, [recordings, selectedRecording]) // eslint-disable-line react-hooks/exhaustive-deps






    return (
        <div id="recording-page" className='flex flex-col w-full  rounded-[20px] p-[24px]'>
            <div className='flex flex-row justify-between align-center'>
                {isDesktop && <MyBreadcrumb items={[{ title: 'Home' }, { title: 'Recordings' }]} />}
                <TopHeader />
            </div>

            {!selectedDomain && <ErrorBanner message={<><a href="/setting/domain?openModal=true" className="underline">Setup a Domain</a> to start watching recordings</>} />}




            {selectedDomainObject?.enableRecording === false && (
                <ShowDisabledFeatureBanner feature="Recording" />
            )}







            <Splitter className=" rounded-[16px] p-[10px] mt-[20px] overflow-hidden ">
                <Splitter.Panel defaultSize="60%" >
                    <div className='flex flex-col w-full min-h-[600px] overflow-hidden'>
                        <div className=''>
                            <UserDetails data={selectedRecording} isLoading={isLoading} />

                        </div>
                        <PlayRecording
                            events={events as any}
                            onShowNext={handleShowNextVideo}
                            enableShowNextRecording={true}
                            isLoading={isLoading}
                            setIsCurrentRecordingPlaying={setIsCurrentRecordingPlaying}
                        />
                    </div>
                </Splitter.Panel>

                <Splitter.Panel defaultSize="40%">
                    <div className='min-w-[300px] h-[600px] overflow-hidden'>
                        <DevToolComponent
                            isLoading={isLoading}
                            consoleLogs={consoleLogs}
                            networks={networks}
                            errors={errors}
                            showLabel={true}
                            events={events}
                            recordingId={selectedRecording?.timestamp || ""}
                        />
                    </div>
                </Splitter.Panel>
            </Splitter>


            <div className='flex w-full h-full mt-[16px]'>
                <RecordingTable
                    handleRowClick={(record, from) => handleRowClick(record, from)}
                    setRecordings={handleSetRecordings}
                    openedRecords={openedRecords}
                    selectedRecordingId={selectedRecording?.timestamp || ""}
                />
            </div>

        </div>
    );
}
