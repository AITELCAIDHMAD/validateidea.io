import React from 'react';
import GenericModal from '../ui-components/GenericModal';

interface MobileNoteModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const MobileNoteModal: React.FC<MobileNoteModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (

        <GenericModal title={"Note"} onCancel={() => onClose()} footer={null}>

            <div className="text-center">
                <div className="mb-4">
                    <svg
                        className="w-16 h-16 mx-auto text-orange-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                    </svg>
                </div>


                <p className="text-gray-600 mb-4 leading-relaxed dark:text-white">
                    To be able to edit your landing page, use Drag and Drop Editor or Code Editor. we recommend using computer.
                </p>



                <button
                    onClick={onClose}
                    className="w-full bg-orange-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
                >
                    Okay
                </button>
            </div>
        </GenericModal>
    );
};
