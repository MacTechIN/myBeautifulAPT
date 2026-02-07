import { useNavigate, useParams } from 'react-router-dom';
import { Layout } from '../components/common/Layout';
import { useRealtimeCollection } from '../hooks/useRealtime';
import type { ManagementNotice } from '../types';
import { where, documentId } from 'firebase/firestore';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { ArrowLeft } from 'lucide-react';

export default function ManagementDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: notices, loading } = useRealtimeCollection<ManagementNotice>(
        'management_notices',
        [where(documentId(), '==', id)]
    );

    const notice = notices[0];

    if (loading) return <Layout><div className="p-4">로딩중...</div></Layout>;
    if (!notice) return <Layout><div className="p-4">공지사항을 찾을 수 없습니다.</div></Layout>;

    return (
        <Layout>
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-sm text-muted-foreground mb-4 hover:text-foreground"
            >
                <ArrowLeft className="w-4 h-4 mr-1" />
                목록으로
            </button>

            <article>
                <div className="border-b pb-4 mb-4">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                            {notice.category}
                        </span>
                        <span className="text-xs text-muted-foreground">
                            {format(new Date(notice.createdAt), 'yyyy.MM.dd HH:mm', { locale: ko })}
                        </span>
                    </div>
                    <h1 className="text-xl font-bold text-foreground">{notice.title}</h1>
                    <div className="flex justify-between items-center mt-2 text-xs text-muted-foreground">
                        <span>{notice.authorName}</span>
                        <span>조회 {notice.viewCount}</span>
                    </div>
                </div>

                <div className="min-h-[200px] whitespace-pre-wrap leading-relaxed text-sm">
                    {notice.content}
                </div>

                {notice.images?.length > 0 && (
                    <div className="mt-6 space-y-2">
                        {notice.images.map((img, idx) => (
                            <img key={idx} src={img} alt={`첨부이미지-${idx}`} className="rounded-lg w-full" />
                        ))}
                    </div>
                )}
            </article>
        </Layout>
    );
}
