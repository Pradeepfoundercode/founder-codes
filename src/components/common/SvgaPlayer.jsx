
import { useEffect, useRef } from 'react';
import SVGA from 'svgaplayerweb';

import {
  getSvgaVideoItem,
} from '../../utils/imagePreloader';

const SvgaPlayer = ({ src, className = '' }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !src) return;

    let cancelled = false;

    let player = null;

    const initializePlayer = async () => {
      try {
        // Reuse already downloaded and parsed SVGA.
        const videoItem = await getSvgaVideoItem(src);

        if (cancelled || !videoItem) return;

        player = new SVGA.Player(containerRef.current);

        player.setVideoItem(videoItem);

        player.startAnimation();

      } catch (error) {
        console.error('SVGA player error:', error);
      }
    };

    void initializePlayer();

    return () => {
      cancelled = true;

      if (player) {
        player.stopAnimation();
        player.clear();
        player = null;
      }
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      className={className}
    />
  );
};

export default SvgaPlayer;
