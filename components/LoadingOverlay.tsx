'use client';

import { Loader2 } from 'lucide-react';
import React from 'react';

const LoadingOverlay = () => {
    return (
        <div className="loading-wrapper">
            <div className="bg-[#f8f4e9] loading-shadow-wrapper">
                <div className="loading-shadow">
                    <Loader2 className="loading-animation w-12 h-12 text-[#663820]" />
                    <h2 className="loading-title">Synthesizing Your Book</h2>
                    <div className="loading-progress">
                        <div className="loading-progress-item">
                            <div className="loading-progress-status" />
                            <p>Analyzing PDF structure...</p>
                        </div>
                        <p className="text-center text-[#3d485e] mt-4 italic">
                            Grab a coffee, this might take a minute as we prepare your AI interview.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoadingOverlay;
