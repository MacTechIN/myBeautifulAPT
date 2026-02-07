import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '../components/common/Layout';
import { useRealtimeCollection } from '../hooks/useRealtime';
import type { MarketplaceItem } from '../types';
import { where, documentId, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuthStore } from '../store/authStore';
import { StatusToggle } from '../components/marketplace/StatusToggle';
import { formatDistanceToNow } from 'date-fns';
import { ko } from 'date-fns/locale';
import { ArrowLeft, Share2, MoreVertical } from 'lucide-react';
import { cn } from '../lib/utils';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/css';
// import 'swiper/css/pagination';

export default function MarketplaceDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuthStore();

    const { data: items, loading } = useRealtimeCollection<MarketplaceItem>(
        'marketplace_items',
        [where(documentId(), '==', id)]
    );

    const item = items[0];
    const isOwner = user?.uid === item?.authorId;

    const handleStatusChange = async (newStatus: any) => {
        if (!item) return;
        try {
            await updateDoc(doc(db, 'marketplace_items', item.id), {
                status: newStatus
            });
        } catch (e) {
            console.error("Status update error", e);
        }
    };

    if (loading) return <Layout showBottomNav={false}><div className="p-4">로딩중...</div></Layout>;
    if (!item) return <Layout showBottomNav={false}><div className="p-4">게시물을 찾을 수 없습니다.</div></Layout>;

    return (
        <Layout showBottomNav={false}>
            {/* Top Bar */}
            <div className="absolute top-0 left-0 right-0 h-14 flex items-center justify-between px-4 z-20 bg-gradient-to-b from-black/30 to-transparent pointer-events-none">
                <button onClick={() => navigate(-1)} className="pointer-events-auto p-2 bg-white/20 backdrop-blur rounded-full text-white hover:bg-white/30">
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="pointer-events-auto flex gap-2">
                    <button className="p-2 bg-white/20 backdrop-blur rounded-full text-white hover:bg-white/30">
                        <Share2 className="w-5 h-5" />
                    </button>
                    {isOwner && (
                        <button className="p-2 bg-white/20 backdrop-blur rounded-full text-white hover:bg-white/30">
                            <MoreVertical className="w-5 h-5" />
                        </button>
                    )}
                </div>
            </div>

            {/* Image Carousel */}
            <div className="-mx-4 -mt-16 mb-4 bg-gray-100">
                <div className={`relative aspect-square w-full`}>
                    {item.images?.length > 0 ? (
                        <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">이미지 없음</div>
                    )}
                    {item.status !== 'available' && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
                            <span className="text-2xl font-bold text-white px-6 py-2 border-2 border-white rounded-lg">
                                {item.status === 'reserved' ? '예약중' : '거래완료'}
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* User Info */}
            <div className="flex items-center justify-between mb-4 border-b pb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-200 rounded-full" /> {/* Avatar Placeholder */}
                    <div>
                        <div className="text-sm font-semibold">{item.authorName}</div>
                        <div className="text-xs text-muted-foreground">{item.authorDongHo}</div>
                    </div>
                </div>
                <div className="text-right">
                    {/* Temperature/Manner grade could go here */}
                </div>
            </div>

            {/* Status Toggle (Owner Only) */}
            {isOwner && (
                <div className="mb-4">
                    <StatusToggle
                        currentStatus={item.status}
                        onStatusChange={handleStatusChange}
                        isOwner={isOwner}
                    />
                </div>
            )}

            {/* Content */}
            <div className="mb-20">
                <h1 className="text-xl font-bold mb-1">{item.title}</h1>
                <div className="text-xs text-muted-foreground mb-4">
                    {item.category && <span className="underline mr-2">{item.category}</span>}
                    {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true, locale: ko })}
                </div>

                <p className="text-base whitespace-pre-wrap leading-relaxed text-foreground/90">
                    {item.description}
                </p>
            </div>

            {/* Fixed Bottom Bar */}
            <div className="fixed bottom-0 left-0 right-0 p-4 border-t bg-background flex items-center justify-between max-w-[480px] mx-auto pb-6">
                <div className="flex items-center gap-2">
                    <span className="font-bold text-lg">
                        {item.price === 0 ? "무료나눔" : `${item.price?.toLocaleString()}원`}
                    </span>
                </div>
                <button
                    disabled={item.status !== 'available' || isOwner}
                    className={cn(
                        "px-6 py-2.5 rounded-lg font-bold text-white transition-colors",
                        item.status !== 'available'
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-primary hover:bg-primary-600"
                    )}
                >
                    {isOwner ? "대화 중인 채팅" : "채팅하기"}
                </button>
            </div>
        </Layout>
    );
}
