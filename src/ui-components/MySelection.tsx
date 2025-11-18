import { useEffect, useRef, useState } from 'react';

interface MySelectionProps {
    listOptions: any[];
    optionKey: string;
    optionValue: string;
    selectedOption: string | null;
    onSelectedOption: (option: string) => void;
    onNewOptionClicked: (option: string) => void;
    optionName: string;
}

export default function MySelection({ listOptions, selectedOption, onNewOptionClicked, onSelectedOption, optionKey, optionValue, optionName }: MySelectionProps) {
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [selected, setSelected] = useState<string | null>(selectedOption);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        setSelected(selectedOption);
    }, [selectedOption]);

    const filteredDomains = listOptions && listOptions?.filter && listOptions?.filter((option) =>
        option[optionKey].toLowerCase().includes(searchTerm.toLowerCase())
    );

    const onSelect = (option: any) => {
        setSelected(option[optionValue]);
        onSelectedOption(option[optionValue]);
        setIsOpen(false);
    };

    const getSelectedOptionDisplay = () => {
        const selectedItem = listOptions && listOptions?.find(option => option[optionValue] === selected);
        return selectedItem ? selectedItem[optionKey] : `Select ${optionName}`;
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                data-tooltip-id="global"
                data-tooltip-content={`Select ${optionName}`}
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between px-2 py-4 text-sm bg-white dark:bg-main-dark2 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-gray-300 dark:hover:border-gray-500 shadow-sm transition-all duration-200 hover:shadow-md"
            >
                <div className="flex items-center gap-4">
                    <span className="w-full text-gray-700 dark:text-gray-300 font-semibold text-base">{getSelectedOptionDisplay()}</span>
                </div>
                <svg className={`w-5 h-5 text-gray-500 dark:text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute w-[300px] mt-2 bg-white dark:bg-main-dark2 border border-gray-200 dark:border-gray-600 rounded-lg shadow-xl z-50 transform transition-all duration-200 scale-100 opacity-100">
                    <div className="absolute -top-2 left-6 w-4 h-4 rotate-45 bg-white dark:bg-main-dark2 border-l border-t border-gray-200 dark:border-gray-600"></div>

                    <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-600">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search options..."
                            className="flex-1 px-2 py-2 mr-3 text-base bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition-all duration-200"
                            autoFocus
                        />
                        <button
                            data-tooltip-id="global"
                            data-tooltip-content="Close"
                            onClick={() => setIsOpen(false)}
                            className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="max-h-80 overflow-y-auto py-1">
                        {filteredDomains && filteredDomains?.length > 0 ? (
                            filteredDomains?.map((option) => (
                                <div
                                    key={option[optionValue]}
                                    onClick={() => onSelect(option)}
                                    className={`px-4 py-3 text-base cursor-pointer transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 
                                        ${selected === option[optionValue] ? 'bg-blue-50 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-700 dark:text-gray-300'}`}
                                >
                                    {option[optionKey]}
                                </div>
                            ))
                        ) : (
                            <div className="px-8 py-4 text-base text-gray-500 dark:text-gray-400">
                                No {optionName} found
                            </div>
                        )}
                    </div>

                    <button
                        data-tooltip-id="global"
                        data-tooltip-content="Add New Option"
                        onClick={() => onNewOptionClicked("New Option")}
                        className="w-full px-3 py-1 text-base text-left border-t border-gray-200 dark:border-gray-600 text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 font-medium transition-colors duration-200"
                    >
                        + Add New {optionName}
                    </button>
                </div>
            )}
        </div>
    );
}
