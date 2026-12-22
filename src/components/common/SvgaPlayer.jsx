import { useEffect, useRef } from "react";
import SVGA from "svgaplayerweb";

const SvgaPlayer = ({ src, className = "" }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const player = new SVGA.Player(containerRef.current);
    const parser = new SVGA.Parser();

    parser.load(src, (videoItem) => {
      player.setVideoItem(videoItem);
      player.startAnimation();
    });

    return () => {
      player.stopAnimation();
      player.clear();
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