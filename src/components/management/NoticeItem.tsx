import { Pin } from 'lucide-react';
import type { ManagementNotice } from '../../types';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { cn } from '../../lib/utils';
import { Link } from 'react-router-dom';

interface NoticeItemProps {
    notice: ManagementNotice;
}

export const NoticeItem = ({ notice }: NoticeItemProps) => {
    return (
        <Link to={`/management/${notice.id}`}>
            <div className={cn(
                "bg-card mb-3 p-4 rounded-xl border shadow-sm transition-all active:scale-[0.99]",
                notice.isPinned ? "border-primary/30 bg-primary/5" : "border-border"
            )}>
                <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                        {notice.isPinned && (
                            <span className="flex items-center text-xs font-semibold text-primary px-2 py-0.5 bg-primary/10 rounded-full">
                                <Pin className="w-3 h-3 mr-1 fill-current" />
                                필독
                            </span>
                        )}
                        <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                            {notice.category}
                        </span>
                    </div>
                    <span className="text-[11px] text-muted-foreground">
                        {format(new Date(notice.createdAt), 'yyyy.MM.dd', { locale: ko })}
                    </span>
                </div>

                <h3 className="font-semibold text-foreground mb-1 line-clamp-1">
                    {notice.title}
                </h3>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {notice.content}
                </p>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center">
                        관리사무소
                    </span>
                    <span>조회 {notice.viewCount}</span>
                </div>
            </div>
        </Link>
    );
};
