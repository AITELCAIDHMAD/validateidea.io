// SkeletonTable.jsx
import { Skeleton } from 'antd';

export const LoadingElementParagraph = () => {
    return (
        <Skeleton
            active
            paragraph={{ rows: 5 }}
            title={false}
            style={{ margin: '16px 0' }}
        />
    );

};

export const LoadingElementButton = () => {
    return (
        <Skeleton.Button
            active
            shape='round'
            size='small'
            style={{ width: '100px', height: '30px' }}
            className='rounded-md'
        />
    );

};

export const LoadingElementInput = () => {
    return (
        <Skeleton.Input
            active
            className='rounded-md'
            size='small'
        />
    );
};

export const LoadingElementAvatar = () => {
    return (
        <Skeleton.Avatar
            active
            size='small'
            shape='circle'
        />
    );
};

export const LoadingElementNode = () => {
    return (
        <Skeleton.Node
            active
            style={{ width: '100px', height: '40px' }}
            className='rounded-md'
        />
    );
};

export const LoadingElementImage = () => {
    return (
        <Skeleton.Image
            active
            style={{ width: '100px', height: '100px' }}
            className='rounded-md'
        />
    );
};

export const LoadingElementTitle = () => {
    return (
        <Skeleton
            active
            title={true}
            paragraph={false}
        />
    );
};

export const LoadingElementList = ({ rows }: { rows?: number }) => {
    return (
        <Skeleton
            active
            paragraph={{ rows: rows ?? 1 }}

        />
    );
};

