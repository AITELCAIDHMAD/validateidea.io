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
            maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
            closeIcon={<CloseIcon />}
            open={true}
            onCancel={onCancel}
            footer={footer || null}
            style={{ top: 20 }}
            className="dark:bg-main-dark [&_.ant-modal-content]:p-0 [&_.ant-modal-content]:m-0 [&_.ant-modal-content]:bg-white [&_.ant-modal-content]:dark:bg-main-dark w-full [&_.ant-modal-close]:hover:bg-transparent"
            title={
                <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-900 p-[16px]">
                    <h2 className="text-[20px] font-bold text-blue-900 dark:text-blue-50">{title}</h2>
                </div>
            }
            width={width || '100%'}
        >
            {children}
        </Modal>
    )
}