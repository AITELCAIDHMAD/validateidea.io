import React, { createContext, ReactNode, useContext, useEffect } from 'react';
import { fetchServer2 } from '../fetchServer';
import { useAuth } from './AuthContext';
import { CustomDomain, Domain, useGlobal } from './globalContext';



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


// Helper function to find parent domain object for a custom domain
export const findParentDomainForCustomDomain = (domainName: string, domains: Domain[]): Domain | null => {
    if (!domains) return null;

    for (const domain of domains) {
        // Check if it's the main domain
        if (domain.domain === domainName) {
            return domain;
        }

        // Check if it's a custom domain
        if (domain?.customDomains?.length) {
            const hasCustomDomain = domain.customDomains.some(
                (customDomain: CustomDomain) => customDomain.domain === domainName
            );
            if (hasCustomDomain) {
                return domain;
            }
        }
    }
    return null;
};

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



            // check if it has custom domain

            const listDomains: string[] = user?.domains?.flatMap((domain: Domain) => {
                if (domain?.customDomains?.length) {
                    return domain?.customDomains?.map((customDomain: CustomDomain) => customDomain?.domain);
                }
                return domain?.domain;
            }).filter(Boolean) || [];





            setListDomain(listDomains);
            setListDomainObject(user?.domains || []);



            setSelectedDomain(listDomains?.[0]);
            setSelectedDomainObject(findParentDomainForCustomDomain(selectedDomain || '', user?.domains) || null);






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
