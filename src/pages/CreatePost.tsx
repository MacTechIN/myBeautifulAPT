import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Layout } from '../components/common/Layout';
import { ImageUpload } from '../components/common/ImageUpload';
import { useStorage } from '../hooks/useStorage';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';
import { Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { initAnonymousAuth } from '../firebase/config';

// Define Zod Schema
const schema = z.object({
    title: z.string().min(2, '제목을 2자 이상 입력하세요').max(50, '제목은 50자 이내여야 합니다'),
    description: z.string().min(10, '내용을 10자 이상 입력하세요').max(2000),
    price: z.number().min(0, '가격은 0원 이상이어야 합니다').optional(),
});

type FormData = z.infer<typeof schema>;

export default function CreatePost() {
    const [images, setImages] = useState<File[]>([]);
    const { uploadImage, uploading } = useStorage();
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: { price: 0 }
    });

    const onSubmit = async (data: FormData) => {
        try {
            setIsSubmitting(true);

            // Ensure auth (Anonymous login if not logged in for demo)
            let currentUser = user;
            if (!currentUser) {
                currentUser = await initAnonymousAuth();
            }

            // Upload Images
            const imageUrls = [];
            if (images.length > 0) {
                for (const file of images) {
                    const url = await uploadImage(file, `marketplace/${currentUser.uid}`);
                    imageUrls.push(url);
                }
            }

            // Create Document
            await addDoc(collection(db, 'marketplace_items'), {
                title: data.title,
                description: data.description,
                price: data.price || 0,
                images: imageUrls,
                status: 'available',
                authorId: currentUser.uid,
                authorName: currentUser.isAnonymous ? '익명' : currentUser.displayName || '입주민',
                authorDongHo: '101동 1201호', // Hardcoded for demo/sim
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
                isEdited: false,
                viewCount: 0,
            });

            navigate('/marketplace');
        } catch (error) {
            console.error("Post creation failed:", error);
            alert("글 작성 중 오류가 발생했습니다.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Layout>
            <div className="py-2">
                <h2 className="text-lg font-bold mb-4">내 물건 팔기</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Image Upload */}
                    <section>
                        <label className="block text-sm font-medium mb-2">
                            사진 <span className="text-muted-foreground">({images.length}/3)</span>
                        </label>
                        <ImageUpload images={images} onImagesChange={setImages} />
                    </section>

                    {/* Title */}
                    <section>
                        <label className="block text-sm font-medium mb-1">제목</label>
                        <input
                            {...register('title')}
                            className="w-full p-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                            placeholder="제목을 입력하세요"
                        />
                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                    </section>

                    {/* Price */}
                    <section>
                        <label className="block text-sm font-medium mb-1">가격 (원)</label>
                        <input
                            type="number"
                            {...register('price', { valueAsNumber: true })}
                            className="w-full p-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                            placeholder="가격을 입력해주세요 (0원은 무료나눔)"
                        />
                        <p className="text-xs text-muted-foreground mt-1">0원을 입력하면 '무료나눔'으로 표시됩니다.</p>
                        {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
                    </section>

                    {/* Description */}
                    <section>
                        <label className="block text-sm font-medium mb-1">자세한 설명</label>
                        <textarea
                            {...register('description')}
                            className="w-full p-3 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[150px] resize-none"
                            placeholder="올릴 게시글 내용을 작성해주세요. (가품 및 판매금지품목은 게시가 제한될 수 있어요)"
                        />
                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                    </section>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting || uploading}
                        className={cn(
                            "w-full py-4 text-white font-bold rounded-xl transition-all active:scale-[0.99]",
                            isSubmitting ? "bg-muted text-muted-foreground" : "bg-primary hover:bg-primary-600 shadow-lg shadow-primary/30"
                        )}
                    >
                        {isSubmitting ? (
                            <span className="flex items-center justify-center">
                                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                                등록중...
                            </span>
                        ) : "완료"}
                    </button>
                </form>
            </div>
        </Layout>
    );
}
