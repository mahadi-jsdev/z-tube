"use client";

import React from 'react';
import ReactPlayer from 'react-player';

// Define a minimal interface for ReactPlayer's props that includes 'url'
interface MinimalReactPlayerProps {
  url: string;
  className?: string;
  width?: string | number;
  height?: string | number;
  controls?: boolean;
  playing?: boolean;
  light?: string | boolean;
  config?: {
    youtube?: object;
    // Add other player configs if needed
  };
  // Add other props as needed from react-player's actual API
}

// Cast ReactPlayer to a functional component with our minimal props
const TypedReactPlayer: React.FC<MinimalReactPlayerProps> = ReactPlayer as unknown as React.FC<MinimalReactPlayerProps>;

interface VideoPlayerProps {
  videoUrl: string;
  thumbnailUrl: string;
}

export default function VideoPlayer({ videoUrl, thumbnailUrl }: VideoPlayerProps) {
  return (
    <div className="relative pt-[56.25%] w-full h-full"> {/* 16:9 Aspect Ratio */}
      <TypedReactPlayer
        url={videoUrl}
        className="absolute top-0 left-0"
        width="100%"
        height="100%"
        controls={true}
        playing={true}
        config={{
          youtube: {}
        }}
      />
    </div>
  );
}