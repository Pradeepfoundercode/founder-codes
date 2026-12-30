/**
 * Renders an <img> when `src` is provided; otherwise renders a clean,
 * accessible placeholder container so images can be swapped in easily.
 */
function ImagePlaceholder({
  src,
  alt = 'Placeholder image',
  label = 'Image Placeholder',
  className = '',
  imgClassName = 'h-full w-full object-cover',
}) {
  if (src) {
    return <img src={src} alt={alt} decoding="sync" className={imgClassName} />;
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex flex-col items-center justify-center gap-1.5 border border-dashed border-slate-300 bg-slate-100/80 text-slate-400 select-none ${className}`}
    >
      <svg
        className="h-6 w-6 shrink-0 text-slate-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16.5V6.75A2.25 2.25 0 0 1 5.25 4.5h13.5A2.25 2.25 0 0 1 21 6.75v9.75m-18 0A2.25 2.25 0 0 0 5.25 18.75h13.5A2.25 2.25 0 0 0 21 16.5m-18 0 5.159-5.159a2.25 2.25 0 0 1 3.182 0l3.159 3.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0L21 14.25m-9-6h.008v.008H12V8.25Z"
        />
      </svg>
      {label ? (
        <span className="px-2 text-center text-[11px] font-medium text-slate-500">
          {label}
        </span>
      ) : null}
    </div>
  );
}

export default ImagePlaceholder;
