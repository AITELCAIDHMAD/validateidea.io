import { create } from 'zustand';
import { devtools, PersistStorage } from 'zustand/middleware';

import { isDemo } from '../config/config-front-end';
import { KPIsProps } from '../dashboard/KPIs';
import { getTimeRange, isEmpty } from '../helper/helper-front-end';
import { Template } from '../modals/project-steps/SelectTemplateStep';
import { Filter, Visitor } from './models';




export interface Domain {
    _id?: string;
    domain: string;
    subdomain: string;
}

export type TimeName =
    | 'realtime'
    | 'today'
    | 'week'
    | 'month'
    | 'year'
    | 'yesterday'
    | '3daysago'
    | 'custom'
    | 'lastweek'
    | 'lastmonth'
    | 'lastyear';



export type AIProvider = 'openai' | 'gemini' | 'anthropic' | 'builtin';

export interface AIModel {
    value: string;
    label: string;
}

interface GlobalStore {


    apiKey: string;
    setApiKey: (apiKey: string) => void;


    aiProvider: AIProvider;
    setAiProvider: (aiProvider: AIProvider) => void;


    selectedModel: AIModel;
    setSelectedModel: (model: AIModel) => void;


    fetchAgainUserData: number;
    setFetchAgainUserData: (fetchAgainUserData: number) => void;


    templateData: Template | null;
    setTemplateData: (template: Template | null) => void;


    collapsed: boolean;
    setCollapsed: (collapsed: boolean) => void;

    selectedDomain: string | null;
    setSelectedDomain: (domain: string) => void;

    selectedDomainObject: Domain | null;
    setSelectedDomainObject: (domain: Domain | null) => void;

    selectedFilters: Filter[];
    setSelectedFilters: (filters: Filter[]) => void;

    timeRange: {
        name: TimeName | null;
        startDate: string | null;
        endDate: string | null;
    };
    setTimeRange: (name: TimeName, start: string, end: string) => void;



    listDomain: string[];
    setListDomain: (list: string[]) => void;


    listDomainObject: Domain[];
    setListDomainObject: (list: Domain[]) => void;

    visitorCount: number;
    setVisitorCount: (count: number) => void;

    visitors: Visitor[];
    setVisitors: (visitors: Visitor[]) => void;

    timeFilter: 'hourly' | 'daily' | 'weekly' | 'monthly';
    setTimeFilter: (tf: 'hourly' | 'daily' | 'weekly' | 'monthly') => void;

    chartData: any[];
    setChartData: (data: any[]) => void;

    kpiData: KPIsProps[];
    setKpiData: (data: KPIsProps[]) => void;

    topSource: any[];
    setTopSource: (data: any[]) => void;

    topPage: any[];
    setTopPage: (data: any[]) => void;

    topLocation: any[];
    setTopLocation: (data: any[]) => void;

    topDevice: any[];
    setTopDevice: (data: any[]) => void;

    topBrowser: any[];
    setTopBrowser: (data: any[]) => void;

    topOs: any[];
    setTopOs: (data: any[]) => void;

    topResolution: any[];
    setTopResolution: (data: any[]) => void;

    topSize: any[];
    setTopSize: (data: any[]) => void;

    topRegion: any[];
    setTopRegion: (data: any[]) => void;

    topCity: any[];
    setTopCity: (data: any[]) => void;

    goalData: any[];
    setGoalData: (data: any[]) => void;

    utmData: any[];
    setUTMData: (data: any[]) => void;

    funnelData: any[];
    setFunnelData: (data: any[]) => void;

    topChannel: any[];
    setTopChannel: (data: any[]) => void;

    topCustomValue: any[];
    setTopCustomValue: (data: any[]) => void;

    analyticDataIsLoading: boolean;
    setAnalyticDataIsLoading: (loading: boolean) => void;

    analyticData: any;
    setAnalyticData: (data: any) => void;

    shouldFetchAIInsight: boolean;
    setShouldFetchAIInsight: (value: boolean) => void;

    topTimezone: any[];
    setTopTimezone: (data: any[]) => void;

    topLanguage: any[];
    setTopLanguage: (data: any[]) => void;

    topTheme: any[];
    setTopTheme: (data: any[]) => void;

    currentTime: number;
    setCurrentTime: (time: number) => void;

    moveToTime: number;
    setMoveToTime: (time: number) => void;
}

type PersistedState = Pick<GlobalStore,
    'collapsed' |
    'selectedDomain' |
    'selectedDomainObject' |
    'selectedFilters' |
    'timeRange' |
    'listDomain'>;


const getDefaultSelectedTimeName = (): TimeName => {

    // first check if demo make it year
    if (isDemo) return 'month';

    // second check localStorage
    const saved = localStorage.getItem('selectedTimeName');
    if (!isEmpty(saved)) return saved as TimeName;

    // if not found, return today
    return 'today';
}

const storage: PersistStorage<PersistedState> = {
    getItem: (name) => {
        const str = localStorage.getItem(name);
        if (!str) return null;
        return JSON.parse(str);
    },
    setItem: (name, value) => {
        localStorage.setItem(name, JSON.stringify(value));
    },
    removeItem: (name) => localStorage.removeItem(name),
};

export const useGlobal = create<GlobalStore>()(
    devtools(
        (set, get) => ({
            // persisted states
            fetchAgainUserData: 0,
            setFetchAgainUserData: (fetchAgainUserData) => {
                set({ fetchAgainUserData: fetchAgainUserData });
            },

            collapsed: false,
            setCollapsed: (collapsed) => {
                localStorage.setItem('collapsed', String(collapsed));
                set({ collapsed: collapsed });
            },


            apiKey: localStorage.getItem('apiKey') || '',
            setApiKey: (apiKey) => {
                set({ apiKey: apiKey });
                localStorage.setItem('apiKey', apiKey);
            },

            aiProvider: !isEmpty(localStorage.getItem('aiProvider')) ? localStorage.getItem('aiProvider') as AIProvider : 'builtin',
            setAiProvider: (aiProvider) => {
                set({ aiProvider: aiProvider });
                localStorage.setItem('aiProvider', JSON.stringify(aiProvider));
            },

            selectedModel: !isEmpty(localStorage.getItem('selectedModel')) ? JSON.parse(localStorage.getItem('selectedModel') || '{}') : { value: 'default', label: 'Default Model (Limited)' },
            setSelectedModel: (model) => {
                set({ selectedModel: model });
                localStorage.setItem('selectedModel', JSON.stringify(model));
            },

            templateData: null,
            setTemplateData: (template) => {
                set({ templateData: template });
            },

            selectedDomain: !isEmpty(localStorage.getItem('selectedDomain')) ? localStorage.getItem('selectedDomain') : null,
            setSelectedDomain: (domain) => {
                localStorage.setItem('selectedDomain', domain);
                set({ selectedDomain: domain });
            },

            selectedDomainObject: !isEmpty(localStorage.getItem('selectedDomainObject')) ? JSON.parse(localStorage.getItem('selectedDomainObject') || '{}') : null,
            setSelectedDomainObject: (domain) => {
                localStorage.setItem('selectedDomainObject', JSON.stringify(domain));
                set({ selectedDomainObject: domain });
            },

            selectedFilters: (() => {
                const saved = localStorage.getItem('selectedFilters');
                return !isEmpty(saved) ? JSON.parse(saved || '[]') : [];
            })(),
            setSelectedFilters: (filters) => {
                localStorage.setItem('selectedFilters', JSON.stringify(filters));
                set({ selectedFilters: filters });
            },

            listDomainObject: [],
            setListDomainObject: (list) => {
                set({ listDomainObject: list });
            },


            timeRange: {
                name: getDefaultSelectedTimeName(),
                startDate: getTimeRange(getDefaultSelectedTimeName()).startDate,
                endDate: getTimeRange(getDefaultSelectedTimeName()).endDate,
            },
            setTimeRange: (name: TimeName, start: string, end: string) => {
                const newRange = { name, startDate: start, endDate: end };
                const current = get().timeRange;

                // only update if something actually changed
                if (
                    newRange.name !== current.name ||
                    newRange.startDate !== current.startDate ||
                    newRange.endDate !== current.endDate
                ) {
                    // batch localStorage updates
                    localStorage.setItem('selectedTimeName', newRange.name);
                    localStorage.setItem('startDate', newRange.startDate);
                    localStorage.setItem('endDate', newRange.endDate);

                    // ✅ single set call → one render
                    set({ timeRange: newRange });
                }
            },


            listDomain: (() => {
                const saved = localStorage.getItem('listDomain');
                return !isEmpty(saved) ? JSON.parse(saved || '[]') : [];
            })(),
            setListDomain: (list) => {
                localStorage.setItem('listDomain', JSON.stringify(list));
                set({ listDomain: list });
            },

            // non-persisted states
            visitorCount: 0,
            setVisitorCount: (count) => set({ visitorCount: count }),

            visitors: [],
            setVisitors: (visitors) => set({ visitors }),

            timeFilter: 'hourly',
            setTimeFilter: (timeFilter) => set({ timeFilter }),

            chartData: [],
            setChartData: (chartData) => set({ chartData }),

            kpiData: [],
            setKpiData: (kpiData) => set({ kpiData }),

            topSource: [],
            setTopSource: (topSource) => set({ topSource }),

            topPage: [],
            setTopPage: (topPage) => set({ topPage }),

            topLocation: [],
            setTopLocation: (topLocation) => set({ topLocation }),

            topDevice: [],
            setTopDevice: (topDevice) => set({ topDevice }),

            topBrowser: [],
            setTopBrowser: (topBrowser) => set({ topBrowser }),

            topOs: [],
            setTopOs: (topOs) => set({ topOs }),

            topResolution: [],
            setTopResolution: (topResolution) => set({ topResolution }),

            topSize: [],
            setTopSize: (topSize) => set({ topSize }),

            topRegion: [],
            setTopRegion: (topRegion) => set({ topRegion }),

            topCity: [],
            setTopCity: (topCity) => set({ topCity }),

            goalData: [],
            setGoalData: (goalData) => set({ goalData }),

            utmData: [],
            setUTMData: (utmData) => set({ utmData }),

            funnelData: [],
            setFunnelData: (funnelData) => set({ funnelData }),

            topChannel: [],
            setTopChannel: (topChannel) => set({ topChannel }),

            topCustomValue: [],
            setTopCustomValue: (topCustomValue) => set({ topCustomValue }),

            analyticDataIsLoading: false,
            setAnalyticDataIsLoading: (loading) => set({ analyticDataIsLoading: loading }),

            analyticData: {},
            setAnalyticData: (data) => set({ analyticData: data }),

            shouldFetchAIInsight: false,
            setShouldFetchAIInsight: (val) => set({ shouldFetchAIInsight: val }),

            topTimezone: [],
            setTopTimezone: (data) => set({ topTimezone: data }),

            topLanguage: [],
            setTopLanguage: (data) => set({ topLanguage: data }),

            topTheme: [],
            setTopTheme: (data) => set({ topTheme: data }),

            currentTime: 0,
            setCurrentTime: (time) => set({ currentTime: time }),

            moveToTime: 0,
            setMoveToTime: (time) => set({ moveToTime: time }),
        }),


    )
);
