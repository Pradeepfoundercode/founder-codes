function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  titleWeight = 'font-bold',
  titleClassName = '',
  eyebrowClassName = '',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const resolvedTitleClass =
    titleClassName ||
    `mt-1.5 text-2xl ${titleWeight} tracking-tight text-slate-900 sm:text-3xl lg:text-[34px]`;
  const resolvedEyebrowClass =
    eyebrowClassName ||
    'text-xs font-bold tracking-[0.12em] text-blue-600 uppercase';

  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow ? <p className={resolvedEyebrowClass}>{eyebrow}</p> : null}
      {title ? (
        <h2 className={resolvedTitleClass}>
          {title}
        </h2>
      ) : null}
      {subtitle ? (
        <p className="mt-2 max-w-2xl text-base text-brand-muted sm:text-[17px]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export default SectionHeader;
