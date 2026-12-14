function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow ? (
        <p className="text-xs font-bold tracking-[0.12em] text-blue-600 uppercase">
          {eyebrow}
        </p>
      ) : null}
      {title ? (
        <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-[34px]">
          {title}
        </h2>
      ) : null}
      {subtitle ? (
        <p className="mt-2 max-w-2xl text-base text-black sm:text-[17px]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export default SectionHeader;
