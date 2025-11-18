import { CloseOutlined } from "@ant-design/icons";

export default function CloseIcon() {
    return (
        <div className="text-black dark:text-white text-[24px] absolute right-[0px] top-[5px] flex items-center justify-center hover:text-blue-500 dark:hover:text-blue-400 transition-all duration-200 ease-in-out cursor-pointer hover:scale-110">
            <CloseOutlined data-tooltip-id="global" data-tooltip-content="Close Modal" />
        </div>
    )
}