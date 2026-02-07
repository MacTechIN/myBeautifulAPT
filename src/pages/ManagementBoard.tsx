import { useState } from 'react';
import { Layout } from '../components/common/Layout';
import { NoticeItem } from '../components/management/NoticeItem';
import { useRealtimeCollection } from '../hooks/useRealtime';
import type { ManagementNotice } from '../types';
import { orderBy } from 'firebase/firestore';
import { cn } from '../lib/utils';

const CATEGORIES = [
    { id: 'all', label: '전체' },
    { id: 'general', label: '일반' },
    { id: 'maintenance', label: '시설' },
    { id: 'safety', label: '안전' },
    { id: 'event', label: '행사' },
];

export default function ManagementBoard() {
    const [activeTab, setActiveTab] = useState('all');

    // Basic query for notices - sorting by isPinned first is handled by client or composite index
    const { data: notices, loading } = useRealtimeCollection<ManagementNotice>(
        'management_notices',
        [orderBy('isPinned', 'desc'), orderBy('createdAt', 'desc')]
    );

    const filteredNotices = activeTab === 'all'
        ? notices
        : notices.filter(n => n.category === activeTab);

    return (
        <Layout>
            <div className="sticky top-[56px] bg-background/95 backdrop-blur z-30 py-2 -mx-4 px-4 mb-4 border-b overflow-x-auto no-scrollbar">
                <div className="flex gap-2">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={cn(
                                "px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap",
                                activeTab === cat.id
                                    ? "bg-primary text-white"
                                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                            )}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-1">
                {loading ? (
                    <div className="text-center py-10 text-muted-foreground">로딩중...</div>
                ) : filteredNotices.length > 0 ? (
                    filteredNotices.map(notice => (
                        <NoticeItem key={notice.id} notice={notice} />
                    ))
                ) : (
                    <div className="text-center py-20 text-muted-foreground">
                        등록된 공지사항이 없습니다.
                    </div>
                )}
            </div>
        </Layout>
    );
}
