import { ClockCircleOutlined } from "@ant-design/icons";
import { Tag } from "antd";
import { getTimeAgo } from "../../helper/helper-front-end";

export default function RenderTimeAgo({ time }: { time: string | Date }) {
    return (
        <div className="my-2">
            <Tag
                color={"green"}
                className="flex items-center gap-[8px] m-1"
                data-tooltip-id='global'
                data-tooltip-content={time.toString()}
            >
                <ClockCircleOutlined />
                {getTimeAgo(time)}
            </Tag>
        </div>
    );
}