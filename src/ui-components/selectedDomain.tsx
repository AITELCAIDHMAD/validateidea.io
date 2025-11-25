import { PlusOutlined, SearchOutlined, SettingOutlined } from '@ant-design/icons';
import { Button, Input } from 'antd';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobal } from '../context/globalContext';
import { findParentDomainForCustomDomain } from '../context/startupContext';
import Favicon from './Button/Favicon';

export default function SelectedDomain({ size = 'medium' }: { size?: 'medium' | 'small' | 'large' }) {
    const selectedDomain = useGlobal(state => state.selectedDomain);
    const setSelectedDomain = useGlobal(state => state.setSelectedDomain);
    const listDomain = useGlobal(state => state.listDomain);
    const listDomainObject = useGlobal(state => state.listDomainObject);
    const setSelectedDomainObject = useGlobal(state => state.setSelectedDomainObject);
    const selectedDomainObject = useGlobal(state => state.selectedDomainObject);
    const [searchTerm, setSearchTerm] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const navigate = useNavigate();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent | TouchEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, []);

    const filteredDomains = useMemo(() => {
        return listDomain?.filter(domain => {
            if (!domain) return false;
            if (!searchTerm) return true;
            return domain.toLowerCase().includes(searchTerm.toLowerCase());
        }) || [];
    }, [listDomain, searchTerm]);

    const handleDomainSelect = (domain: string) => {
        setSelectedDomain(domain);
        setIsOpen(false);
        setSearchTerm('');

        setSelectedDomainObject(findParentDomainForCustomDomain(domain, listDomainObject) || null);
    };

    const handleAddDomain = () => {
        navigate('/domain');
    };

    const handleDomainSettingsClicked = () => {
        navigate('/domain');
    };

    return (
        <div className="relative " ref={dropdownRef}>

            <button
                data-tooltip-id="global"
                data-tooltip-content="Select Domain"
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    w-full flex items-center justify-between px-3 sm:px-2
                    py-[8px] 
                    text-xs sm:text-xs
                    bg-white dark:bg-main-dark2 
                    border border-gray-200 dark:border-gray-600 
                    rounded-lg
                    hover:border-blue-300 dark:hover:border-blue-300
                    active:border-blue-500 dark:active:border-blue-400
                    hover:shadow-lg
                    shadow-sm 
                    transition-all duration-200
                    touch-manipulation
                    min-w-[300px]
         
                   
                `}
            >
                <div className="flex items-center space-x-2 sm:space-x-3">
                    <Favicon domain={selectedDomain || ''} />
                    <span className={`
                        text-gray-700 dark:text-gray-300 
                        font-semibold tracking-wide
                        ${size === 'small' ? 'text-xs sm:text-xs' : size === 'large' ? 'text-base sm:text-lg' : 'text-sm sm:text-base'}
                        truncate
                    `}>
                        {selectedDomain || '🌐 Select Domain'}
                    </span>
                </div>
                <svg
                    className={`
                        ${size === 'small' ? 'w-3 h-3 sm:w-3 sm:h-3' : size === 'large' ? 'w-5 h-5 sm:w-6 sm:h-6' : 'w-4 h-4 sm:w-5 sm:h-5'}
                        text-gray-500 dark:text-gray-400
                        transition-transform duration-300 ease-in-out
                        ml-2
                        ${isOpen ? 'rotate-180' : ''}
                        flex-shrink-0
                    `}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <div style={{ zIndex: 1000 }} className="absolute w-full min-w-[280px] sm:w-[300px] mt-2 bg-white dark:bg-main-dark border border-gray-200 dark:border-gray-600 rounded-lg shadow-xl z-50 transform transition-all duration-200 scale-100 opacity-100 left-0 sm:left-auto">
                    {/* Arrow pointer - hidden on mobile for cleaner look */}
                    <div className="hidden sm:block absolute -top-2 left-6 w-4 h-4 rotate-45 bg-white dark:bg-main-dark border-l border-t border-gray-200 dark:border-gray-600"></div>

                    <div className="flex items-center gap-4 p-4 border-b border-gray-200 dark:border-gray-600">
                        <Input
                            allowClear
                            prefix={<SearchOutlined className="text-gray-400 dark:text-gray-500 text-[14px]" />}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search ..."
                            className="flex-1 p-2 text-sm bg-gray-50 dark:bg-gray-700  rounded-md hover:border-blue-300 dark:hover:border-blue-300 active:border-blue-500 dark:active:border-blue-400 focus:border-blue-500 dark:focus:border-blue-400"
                        />
                        <button
                            data-tooltip-id="global"
                            data-tooltip-content="Close"
                            onClick={() => setIsOpen(false)}
                            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 rounded-md"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="max-h-60 sm:max-h-80 overflow-y-auto py-1">
                        {filteredDomains.length > 0 ? (
                            filteredDomains.map(domain => (
                                <div
                                    key={domain}
                                    onClick={() => handleDomainSelect(domain)}
                                    className={`px-3 sm:px-4 py-3 sm:py-3 text-sm sm:text-base cursor-pointer transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 active:bg-gray-200 dark:active:bg-gray-600 touch-manipulation
                                        ${selectedDomain === domain ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-700 dark:text-gray-300'}`}
                                >
                                    <div className="flex items-center gap-2">
                                        <Favicon domain={domain} />
                                        <span className="truncate block">{domain}</span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="px-6 sm:px-8 py-4 text-sm sm:text-base text-gray-500 dark:text-gray-400 text-center">
                                No domains found
                            </div>
                        )}
                    </div>

                    <div className='flex gap-2 p-[12px] border-t border-gray-200 dark:border-gray-600'>
                        <Button
                            data-tooltip-id="global"
                            data-tooltip-content="Add New Domain"
                            onClick={handleAddDomain}
                            type="primary"
                            className="flex-1 h-[32px] text-[12px] flex items-center justify-center bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 border-0"
                            icon={<PlusOutlined />}
                        >
                            Add New Domain
                        </Button>
                        <Button
                            data-tooltip-id="global"
                            data-tooltip-content="Domain settings"
                            onClick={handleDomainSettingsClicked}
                            className="h-[32px] px-[12px] text-[12px] flex items-center justify-center bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600"
                            icon={<SettingOutlined />}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
