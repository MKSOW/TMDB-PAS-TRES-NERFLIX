'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function BackButton() {
    const router = useRouter();

    return (
        <button
            onClick={() => router.back()}
            className="text-accent hover:text-red-500 transition font-semibold text-lg bg-transparent border-none cursor-pointer"
        >
            ← Retour
        </button>
    );
}
