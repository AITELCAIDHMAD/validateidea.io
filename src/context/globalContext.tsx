import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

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

interface GlobalStore {
    selectedDomain: string | null;
    setSelectedDomain: (domain: string) => void;

    timeRange: {
        name: TimeName | null;
        startDate: string | null;
        endDate: string | null;
    };
    setTimeRange: (name: TimeName, start: string, end: string) => void;

    listDomain: string[];
    setListDomain: (list: string[]) => void;
}

export const useGlobal = create<GlobalStore>()(
    devtools(
        (set, get) => ({
            selectedDomain: localStorage.getItem('selectedDomain') || null,
            setSelectedDomain: (domain) => {
                localStorage.setItem('selectedDomain', domain);
                set({ selectedDomain: domain });
            },

            timeRange: (() => {
                const savedName = localStorage.getItem('selectedTimeName') as TimeName | null;
                const savedStart = localStorage.getItem('startDate');
                const savedEnd = localStorage.getItem('endDate');
                return {
                    name: savedName,
                    startDate: savedStart,
                    endDate: savedEnd,
                };
            })(),
            setTimeRange: (name: TimeName, start: string, end: string) => {
                const newRange = { name, startDate: start, endDate: end };
                const current = get().timeRange;

                if (
                    newRange.name !== current.name ||
                    newRange.startDate !== current.startDate ||
                    newRange.endDate !== current.endDate
                ) {
                    localStorage.setItem('selectedTimeName', newRange.name);
                    localStorage.setItem('startDate', newRange.startDate);
                    localStorage.setItem('endDate', newRange.endDate);
                    set({ timeRange: newRange });
                }
            },

            listDomain: (() => {
                const saved = localStorage.getItem('listDomain');
                return saved ? JSON.parse(saved) : [];
            })(),
            setListDomain: (list) => {
                localStorage.setItem('listDomain', JSON.stringify(list));
                set({ listDomain: list });
            },
        })
    )
);
