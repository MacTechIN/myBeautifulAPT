import { useState } from 'react';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '../firebase/config';
import { v4 as uuidv4 } from 'uuid';

export const useStorage = () => {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const uploadImage = async (file: File, path: string) => {
        setUploading(true);
        setError(null);
        try {
            // Create a unique filename
            const fileExtension = file.name.split('.').pop();
            const fileName = `${uuidv4()}.${fileExtension}`;
            const storageRef = ref(storage, `${path}/${fileName}`);

            const snapshot = await uploadBytes(storageRef, file);
            const downloadURL = await getDownloadURL(snapshot.ref);

            setUploading(false);
            return downloadURL;
        } catch (err: any) {
            console.error("Upload failed", err);
            setError(err);
            setUploading(false);
            throw err;
        }
    };

    return { uploadImage, uploading, error };
};
