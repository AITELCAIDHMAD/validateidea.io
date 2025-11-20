import { ClockCircleOutlined } from "@ant-design/icons";
import { Tag } from "antd";
import { getTimeAgo } from "../../helper/helper-front-end";

export default function RenderTimeAgo({ time }: { time: string | Date }) {
    return (
        <div className="my-2">
            <Tag
                color={"green"}
                className="m-1"
                data-tooltip-id='global'
                data-tooltip-content={time.toString()}
            >
                <span className="flex items-center gap-2">
                    <ClockCircleOutlined />
                    {getTimeAgo(time)}
                </span>
            </Tag>
        </div>
    );
}