import { CloseOutlined } from "@ant-design/icons";

export default function CloseIcon() {
    return (
        <div className=" text-gray-600 dark:text-gray-400 text-[18px] flex items-center justify-center hover:text-gray-900 dark:hover:text-gray-100 transition-all duration-200 ease-in-out cursor-pointer hover:scale-110">
            <CloseOutlined className="text-2xl" data-tooltip-id="global" data-tooltip-content="Close Modal" />
        </div>
    )
}