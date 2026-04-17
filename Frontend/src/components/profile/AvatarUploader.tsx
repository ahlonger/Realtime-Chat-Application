import { useUserStore } from '@/store/useUserStore';
import React, { useRef } from 'react'
import { Button } from '../ui/button';
import { Camera } from 'lucide-react';

const AvatarUploader = () => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const {updateAvatarUrl} = useUserStore();

    const handleClick = () => {
        fileInputRef.current?.click();
    }

    const handleUpload = async (e:React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if(!file) return;

        const formData = new FormData();
        formData.append("file",file);

        await updateAvatarUrl(formData);
        
    }
    return (
        <div className="absolute -bottom-1 -right-1 z-10">
            <Button
                size="icon"
                variant="secondary"
                onClick={handleClick}
                className="size-10 rounded-full shadow-2xl border-2 border-background 
                hover:scale-110 transition-smooth hover:bg-primary hover:text-primary-foreground group/btn"
            >
                <Camera className="size-5 transition-smooth group-hover/btn:rotate-12" />
            </Button>

            <input
                type="file"
                hidden
                ref={fileInputRef}
                onChange={handleUpload}
                accept="image/*"
            />
        </div>
    );
};

export default AvatarUploader