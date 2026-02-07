import type { PostStatus } from '../../types';
import { Check, Clock, Package } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StatusToggleProps {
    currentStatus: PostStatus;
    onStatusChange: (status: PostStatus) => void;
    isOwner: boolean;
}

export const StatusToggle = ({ currentStatus, onStatusChange, isOwner }: StatusToggleProps) => {
    if (!isOwner) return null;

    return (
        <div className="flex gap-2 p-2 bg-muted/30 rounded-lg overflow-x-auto">
            <StatusButton
                status="available"
                current={currentStatus}
                onClick={() => onStatusChange('available')}
                icon={Package}
                label="판매중"
                disabled={currentStatus === 'completed'}
            />
            <StatusButton
                status="reserved"
                current={currentStatus}
                onClick={() => onStatusChange('reserved')}
                icon={Clock}
                label="예약중"
                disabled={currentStatus === 'completed'}
            />
            <StatusButton
                status="completed"
                current={currentStatus}
                onClick={() => {
                    if (confirm('거래 완료로 변경하시겠습니까? 완료 후에는 상태를 변경할 수 없습니다.')) {
                        onStatusChange('completed');
                    }
                }}
                icon={Check}
                label="거래완료"
                disabled={currentStatus === 'completed'}
            />
        </div>
    );
};

const StatusButton = ({ status, current, onClick, icon: Icon, label, disabled }: any) => {
    const isActive = current === status;
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={cn(
                "flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium transition-all whitespace-nowrap",
                isActive
                    ? "bg-white shadow-sm text-primary ring-1 ring-black/5"
                    : "text-muted-foreground hover:bg-white/50",
                disabled && "opacity-50 cursor-not-allowed"
            )}
        >
            <Icon className="w-3.5 h-3.5" />
            {label}
        </button>
    );
};
