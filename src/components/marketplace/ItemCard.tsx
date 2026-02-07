import { Link } from 'react-router-dom';
import type { MarketplaceItem } from '../../types';
import { formatDistanceToNow } from 'date-fns';
import { ko } from 'date-fns/locale';

interface ItemCardProps {
    item: MarketplaceItem;
}

export const ItemCard = ({ item }: ItemCardProps) => {
    const isFree = item.price === 0 || !item.price;

    return (
        <Link to={`/marketplace/${item.id}`} className="block group">
            <div className="bg-card rounded-xl border overflow-hidden shadow-sm transition-all hover:shadow-md">
                <div className="relative aspect-square bg-muted">
                    {item.images?.[0] ? (
                        <img
                            src={item.images[0]}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform group-hover:scale-105"
                            loading="lazy"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground bg-slate-100">
                            <span className="text-xs">이미지 없음</span>
                        </div>
                    )}

                    {item.status !== 'available' && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <span className="font-bold text-white px-3 py-1 bg-black/50 rounded-full backdrop-blur-sm text-xs">
                                {item.status === 'reserved' ? '예약중' : '거래완료'}
                            </span>
                        </div>
                    )}
                </div>

                <div className="p-3">
                    <h3 className="font-medium text-foreground text-sm line-clamp-1 mb-1">
                        {item.title}
                    </h3>

                    <div className="flex items-baseline justify-between mb-2">
                        <span className={`font-bold ${isFree ? 'text-orange-500' : 'text-foreground'}`}>
                            {isFree ? '무료나눔' : `${item.price?.toLocaleString()}원`}
                        </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>{item.authorDongHo?.split(' ')?.[0] || '익명'}</span>
                        <span>
                            {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true, locale: ko })}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};
