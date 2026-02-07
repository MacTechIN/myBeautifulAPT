import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Layout } from '../components/common/Layout';
import { useAuthStore } from '../store/authStore';
import { useNavigate, useParams } from 'react-router-dom';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';
import { cn } from '../lib/utils';
import type { MarketplaceItem } from '../types';

const schema = z.object({
    title: z.string().min(2).max(50),
    description: z.string().min(10).max(2000),
    price: z.number().min(0).optional(),
});

type FormData = z.infer<typeof schema>;

export default function EditPost() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuthStore();

    // Revised approach for Edit: Display existing images.
    const [currentImageUrls, setCurrentImageUrls] = useState<string[]>([]);

    // const { uploadImage, uploading } = useStorage(); // Removed unused
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    useEffect(() => {
        const fetchItem = async () => {
            if (!id) return;
            const docRef = doc(db, 'marketplace_items', id);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data() as MarketplaceItem;

                // Security check
                if (user && data.authorId !== user.uid) {
                    alert("수정 권한이 없습니다.");
                    navigate('/marketplace');
                    return;
                }

                // Status check
                if (data.status === 'completed') {
                    alert("거래 완료된 물건은 수정할 수 없습니다.");
                    navigate('/marketplace');
                    return;
                }

                reset({
                    title: data.title,
                    description: data.description,
                    price: data.price,
                });
                setCurrentImageUrls(data.images || []);
                setIsLoading(false);
            } else {
                alert("게시물을 찾을 수 없습니다.");
                navigate('/marketplace');
            }
        };

        fetchItem();
    }, [id, user, navigate, reset]);

    const onSubmit = async (data: FormData) => {
        if (!id) return;
        try {
            setIsSubmitting(true);

            // Upload NEW images if any (in a real app, we'd merge new and old)
            // For this demo, let's say if you upload new images, they APPEND to existing, up to max 5?
            // Or simple: Just update text fields.

            const payload: any = {
                title: data.title,
                description: data.description,
                price: data.price || 0,
                updatedAt: serverTimestamp(),
                isEdited: true,
            };

            // Handle image updates if implemented
            // ...

            await updateDoc(doc(db, 'marketplace_items', id), payload);

            navigate(`/marketplace/${id}`);
        } catch (error) {
            console.error("Update failed:", error);
            alert("수정 중 오류가 발생했습니다.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) return <Layout><div className="p-4">로딩중...</div></Layout>;

    return (
        <Layout>
            <div className="py-2">
                <h2 className="text-lg font-bold mb-4">게시물 수정</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Read-only Images for now in Edit Mode */}
                    <section>
                        <label className="block text-sm font-medium mb-2">등록된 사진</label>
                        <div className="flex gap-2 overflow-x-auto">
                            {currentImageUrls.map((url, i) => (
                                <img key={i} src={url} alt="existing" className="w-20 h-20 object-cover rounded-md" />
                            ))}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">* 사진 수정은 현재 지원되지 않습니다.</p>
                    </section>

                    <section>
                        <label className="block text-sm font-medium mb-1">제목</label>
                        <input
                            {...register('title')}
                            className="w-full p-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                    </section>

                    <section>
                        <label className="block text-sm font-medium mb-1">가격 (원)</label>
                        <input
                            type="number"
                            {...register('price', { valueAsNumber: true })}
                            className="w-full p-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                    </section>

                    <section>
                        <label className="block text-sm font-medium mb-1">자세한 설명</label>
                        <textarea
                            {...register('description')}
                            className="w-full p-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[150px] resize-none"
                        />
                    </section>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={cn(
                            "w-full py-4 text-white font-bold rounded-xl transition-all",
                            isSubmitting ? "bg-muted" : "bg-primary hover:bg-primary-600"
                        )}
                    >
                        {isSubmitting ? "수정중..." : "수정 완료"}
                    </button>
                </form>
            </div>
        </Layout>
    );
}
