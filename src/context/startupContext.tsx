import React, { createContext, ReactNode, useContext, useEffect } from 'react';
import { fetchServer2 } from '../fetchServer';
import { useAuth } from './AuthContext';
import { Domain, useGlobal } from './globalContext';



const StartupContext = createContext<any>(undefined);

export const useStartup = () => {
    const context = useContext(StartupContext);
    if (context === undefined) {
        throw new Error('useStartup must be used within a StartupProvider');
    }
    return context;
};

interface StartupProviderProps {
    children: ReactNode;
}

export const StartupProvider: React.FC<StartupProviderProps> = ({ children }) => {

    const { userData, setUserData } = useAuth();
    const listDomain = useGlobal(state => state.listDomain);
    const setListDomain = useGlobal(state => state.setListDomain);
    const selectedDomain = useGlobal(state => state.selectedDomain);
    const setSelectedDomain = useGlobal(state => state.setSelectedDomain);
    const setSelectedDomainObject = useGlobal(state => state.setSelectedDomainObject);
    const setListDomainObject = useGlobal(state => state.setListDomainObject);
    const selectedDomainObject = useGlobal(state => state.selectedDomainObject);
    const fetchAgainUserData = useGlobal(state => state.fetchAgainUserData);

    useEffect(() => {
        const initializeApp = async () => {
            // don't check if the URL is /private/reset-password or /status/:handle
            if (window.location.pathname.includes('/private/') || window.location.pathname.startsWith('/status/')) return;

            const user = await fetchServer2('/api/validateideaUser/get2', {
                userId: userData?.userId,
                userEmail: userData?.userEmail,
            });
            if (user.error) return;

            if (user) {
                setUserData(user);
                localStorage.setItem('userData', JSON.stringify(user))
                localStorage.setItem('userId', user?.userId)
            }

            const listDomains = user?.domains?.map((domain: Domain) => domain?.domain)?.filter(Boolean) || [];

            setListDomain(listDomains);
            setListDomainObject(user?.domains || []);


            if (listDomains.length === 0 || !selectedDomain) {
                setSelectedDomain(listDomains?.[0]);
            }


            if (listDomains.length === 0 || !selectedDomainObject) {
                setSelectedDomainObject(user?.domains?.find((domain: Domain) => domain?.domain === listDomains?.[0]) || null);
            }





            // delete saved recording viewed
            localStorage.removeItem('openedRecordings');



        }
        initializeApp();
    }, [fetchAgainUserData]); // on start initialize the app


    return (
        <StartupContext.Provider value={{}}>
            {children}
        </StartupContext.Provider>
    );
};
