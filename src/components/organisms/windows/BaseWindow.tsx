import React, { useEffect, useRef } from 'react';

interface BaseWindowProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    width?: string;
    children: React.ReactNode;
    headerActions?: React.ReactNode;
    className?: string;
}

export default function BaseWindow({
    isOpen,
    onClose,
    title,
    width = 'w-[680px]',
    children,
    headerActions,
    className = '',
}: BaseWindowProps) {
    const dialogRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-150"
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                ref={dialogRef}
                className={`relative flex flex-col ${width} max-h-[90vh] bg-slate-900 border border-slate-700 rounded-lg shadow-2xl overflow-hidden font-sans text-slate-200 ${className}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-800 border-b border-slate-700 select-none">
                    <div className="flex items-center gap-3">
                        <span className="font-semibold text-sm tracking-wide text-white">{title}</span>
                        {headerActions}
                    </div>
                    <button
                        onClick={onClose}
                        title="Close (Esc)"
                        className="w-7 h-7 flex items-center justify-center rounded text-slate-400 hover:text-white hover:bg-slate-700 transition text-base font-bold leading-none"
                    >
                        ✕
                    </button>
                </div>

                {/* Content body */}
                <div className="flex-1 overflow-y-auto p-4">{children}</div>
            </div>
        </div>
    );
}
