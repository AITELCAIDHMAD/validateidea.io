import { Modal } from "antd";
import { useEffect } from "react";
import CloseIcon from "./CloseIcon";

export default function GenericModal({
    children,
    onCancel,
    title,
    width,
    footer,
    onEnterTriggered
}: {
    children: React.ReactNode,
    onCancel: (e: React.MouseEvent<HTMLButtonElement>) => void,
    title: React.ReactNode,
    width?: number | string,
    footer?: React.ReactNode,
    onEnterTriggered?: () => void
}) {


    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Enter' && onEnterTriggered) {
                onEnterTriggered();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onEnterTriggered]);

    return (
        <Modal
            styles={{ mask: { backgroundColor: 'rgba(0, 0, 0, 0.75)', backdropFilter: 'blur(4px)' } }}
            closeIcon={null}
            open={true}
            onCancel={onCancel}
            footer={footer || null}
            style={{ top: 20 }}
            title={
                <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 px-6 py-4 border-b border-gray-200 dark:border-[#1f1f1f]">
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">{title}</h2>
                    <div onClick={onCancel as any}>
                        <CloseIcon />
                    </div>
                </div>
            }
            width={width || '100%'}
        >
            <div className="p-6">
                {children}
            </div>
        </Modal>
    )
}