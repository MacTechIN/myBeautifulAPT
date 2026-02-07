import { useState } from 'react';
import { Layout } from '../components/common/Layout';
import { ItemCard } from '../components/marketplace/ItemCard';
import { useRealtimeCollection } from '../hooks/useRealtime';
import type { MarketplaceItem } from '../types';
import { orderBy } from 'firebase/firestore';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function MarketplaceBoard() {
    const [filter, setFilter] = useState<'all' | 'available' | 'completed'>('all');

    const { data: items, loading } = useRealtimeCollection<MarketplaceItem>(
        'marketplace_items',
        [orderBy('createdAt', 'desc')]
    );

    const filteredItems = items.filter(item => {
        if (filter === 'all') return true;
        if (filter === 'available') return item.status === 'available' || item.status === 'reserved';
        if (filter === 'completed') return item.status === 'completed';
        return true;
    });

    return (
        <Layout>
            <div className="flex justify-between items-center mb-4 sticky top-[56px] bg-background z-30 py-2">
                <div className="flex gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={cn("text-xs font-medium px-2 py-1 rounded", filter === 'all' ? "bg-black text-white" : "text-muted-foreground")}
                    >
                        전체
                    </button>
                    <button
                        onClick={() => setFilter('available')}
                        className={cn("text-xs font-medium px-2 py-1 rounded", filter === 'available' ? "bg-black text-white" : "text-muted-foreground")}
                    >
                        거래중
                    </button>
                    <button
                        onClick={() => setFilter('completed')}
                        className={cn("text-xs font-medium px-2 py-1 rounded", filter === 'completed' ? "bg-black text-white" : "text-muted-foreground")}
                    >
                        완료
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-2 gap-3">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="aspect-square bg-muted rounded-xl animate-pulse" />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-2 gap-3 pb-20">
                    {filteredItems.map(item => (
                        <ItemCard key={item.id} item={item} />
                    ))}
                </div>
            )}

            {/* FAB */}
            <Link
                to="/create-post"
                className="fixed bottom-20 right-4 w-12 h-12 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-600 transition-colors z-40 active:scale-95"
            >
                <Plus className="w-6 h-6" />
            </Link>
        </Layout>
    );
}
