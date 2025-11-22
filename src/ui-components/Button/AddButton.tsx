import { PlusOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { isDemo } from "../../config/config-front-end";

export default function AddButton({ text, onClick, loading, id, icon, disabled, tooltip }: { text: string, onClick: () => void, loading?: boolean, id?: string, icon?: React.ReactNode, disabled?: boolean, tooltip?: string }) {
  return (
    <Button

      variant="solid"
      color="blue"
      data-tooltip-id="global"
      data-tooltip-content={tooltip || text}
      type="primary"
      icon={icon || <PlusOutlined />}
      onClick={onClick}
      className={` px-[16px] py-[8px] h-auto font-bold shadow-md rounded-md transition-all duration-200 flex items-center gap-[8px] hover:scale-105 ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      loading={loading}
      id={id}
      disabled={disabled || loading || isDemo}
    >
      {text}
    </Button>
  )
}