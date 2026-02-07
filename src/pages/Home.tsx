import { Layout } from '../components/common/Layout';
import { NoticeItem } from '../components/management/NoticeItem';
import { ItemCard } from '../components/marketplace/ItemCard';
import { useRealtimeCollection } from '../hooks/useRealtime';
import type { ManagementNotice, MarketplaceItem } from '../types';
import { orderBy, where, limit } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';

export default function Home() {
    const { data: notices } = useRealtimeCollection<ManagementNotice>(
        'management_notices',
        [where('isPinned', '==', true), limit(2)]
    );

    const { data: items } = useRealtimeCollection<MarketplaceItem>(
        'marketplace_items',
        [orderBy('createdAt', 'desc'), limit(4)]
    );

    return (
        <Layout>
            {/* Pinned Notices Section */}
            <section className="mb-6">
                <div className="flex justify-between items-center mb-2 px-1">
                    <h2 className="font-bold text-lg">📢 주요 공지</h2>
                    <Link to="/management" className="text-xs text-muted-foreground flex items-center">
                        전체보기 <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                </div>
                {notices.map(notice => (
                    <NoticeItem key={notice.id} notice={notice} />
                ))}
                {notices.length === 0 && (
                    <div className="bg-muted/30 p-4 rounded-lg text-center text-sm text-muted-foreground">
                        등록된 공지사항이 없습니다.
                    </div>
                )}
            </section>

            {/* Recommended Items Section */}
            <section>
                <div className="flex justify-between items-center mb-3 px-1">
                    <h2 className="font-bold text-lg">🎁 이웃의 나눔</h2>
                    <Link to="/marketplace" className="text-xs text-muted-foreground flex items-center">
                        더보기 <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    {items.map(item => (
                        <ItemCard key={item.id} item={item} />
                    ))}
                </div>

                {items.length === 0 && (
                    <div className="py-8 text-center text-sm text-muted-foreground">
                        아직 올라온 물건이 없어요.
                        <br />첫 번째 나눔의 주인공이 되어보세요!
                    </div>
                )}
            </section>

            {/* FAB */}
            <Link
                to="/create-post"
                className="fixed bottom-20 right-4 w-12 h-12 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-600 transition-colors z-40 active:scale-95"
                aria-label="글쓰기"
            >
                <Plus className="w-6 h-6" />
            </Link>
        </Layout>
    );
}
