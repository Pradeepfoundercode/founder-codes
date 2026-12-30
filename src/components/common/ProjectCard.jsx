import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import androidLogo from '../../assets/technology/AndroidDevelopmentLogo.png';
import awsLogo from '../../assets/technology/awslogo.png';
import dockerLogo from '../../assets/technology/dockerLogo.png';
import dotnetLogo from '../../assets/technology/dotnetLogo.png';
import flutterLogo from '../../assets/technology/flutterlogo.png';
import laravelLogo from '../../assets/technology/laravelLogo.png';
import mongodbLogo from '../../assets/technology/mongodbLogo.png';
import mysqlLogo from '../../assets/technology/mysqlLogo.png';
import nodeLogo from '../../assets/technology/nodeLogo.png';
import phpLogo from '../../assets/technology/phpLogo.png';
import pythonLogo from '../../assets/technology/PythonLogo.png';
import radisLogo from '../../assets/technology/radisLogo.png';
import reactLogo from '../../assets/technology/reactLogo.png';
import socketLogo from '../../assets/technology/socketLogo.png';
import Icon from './Icon';

const silkyEase = [0.22, 1, 0.36, 1];

const TECH_LOGO_MAP = {
  android: androidLogo,
  aws: awsLogo,
  docker: dockerLogo,
  '.net': dotnetLogo,
  dotnet: dotnetLogo,
  'dot net': dotnetLogo,
  flutter: flutterLogo,
  laravel: laravelLogo,
  mongodb: mongodbLogo,
  mongo: mongodbLogo,
  mysql: mysqlLogo,
  nodejs: nodeLogo,
  'node.js': nodeLogo,
  node: nodeLogo,
  php: phpLogo,
  python: pythonLogo,
  redis: radisLogo,
  radis: radisLogo,
  react: reactLogo,
  reactjs: reactLogo,
  'react.js': reactLogo,
  socket: socketLogo,
  socketio: socketLogo,
  'socket.io': socketLogo,
};

function getTechLogo(name = '') {
  return TECH_LOGO_MAP[name.trim().toLowerCase()] || null;
}

function PlatformIcon({ type }) {
  if (type === 'web') {
    return <Icon name="globe" className="h-4 w-4" />;
  }
  if (type === 'android') {
    return (
      <svg
        viewBox="0 0 40 40"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path fill="none" d="M0,0h40v40H0V0z" />
        <g>
          <path
            d="M19.7,19.2L4.3,35.3c0,0,0,0,0,0c0.5,1.7,2.1,3,4,3c0.8,0,1.5-0.2,2.1-0.6l0,0l17.4-9.9L19.7,19.2z"
            fill="#EA4335"
          />
          <path
            d="M35.3,16.4L35.3,16.4l-7.5-4.3l-8.4,7.4l8.5,8.3l7.5-4.2c1.3-0.7,2.2-2.1,2.2-3.6C37.5,18.5,36.6,17.1,35.3,16.4z"
            fill="#FBBC04"
          />
          <path
            d="M4.3,4.7C4.2,5,4.2,5.4,4.2,5.8v28.5c0,0.4,0,0.7,0.1,1.1l16-15.7L4.3,4.7z"
            fill="#4285F4"
          />
          <path
            d="M19.8,20l8-7.9L10.5,2.3C9.9,1.9,9.1,1.7,8.3,1.7c-1.9,0-3.6,1.3-4,3c0,0,0,0,0,0L19.8,20z"
            fill="#34A853"
          />
        </g>
      </svg>
    );
  }
  return null;
}

function ProjectDescription({ text }) {
  const [expanded, setExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el || expanded) return;

    const checkTruncation = () => {
      setIsTruncated(el.scrollHeight > el.clientHeight + 1);
    };

    checkTruncation();

    const observer = new ResizeObserver(checkTruncation);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text, expanded]);

  return (
    <div className="relative mt-1.5">
      <p
        ref={textRef}
        className={`text-[14px] leading-relaxed font-medium text-text-gray ${
          !expanded ? 'line-clamp-4' : ''
        }`}
      >
        {text}
      </p>
      {(isTruncated || expanded) && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded((prev) => !prev);
          }}
          className={`cursor-pointer text-[14px] font-medium text-text-gray ${
            !expanded
              ? 'absolute right-0 bottom-0 bg-white pl-2'
              : 'mt-1 inline-block'
          }`}
        >
          {expanded ? '..less' : '..more'}
        </button>
      )}
    </div>
  );
}

/**
 * Reusable project showcase card shared across Home and Portfolio pages.
 */
function ProjectCard({
  project,
  index = 0,
  className = '',
  enableLayout = false,
  headingAs = 'h2',
  imageLoading = 'lazy',
  to,
  variants,
}) {
  const navigate = useNavigate();
  const HeadingTag = headingAs;
  const technologies = Array.isArray(project.tags) ? project.tags : [];
  const platforms = Array.isArray(project.platforms)
    ? project.platforms.filter(
        (p) => typeof p === 'object' && (p.type === 'web' || p.type === 'android'),
      )
    : [];

  const motionProps = variants
    ? { variants }
    : {
        layout: enableLayout,
        initial: { opacity: 0, y: 35, scale: 0.98 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        exit: enableLayout
          ? {
              opacity: 0,
              scale: 0.96,
              transition: { duration: 0.25 },
            }
          : undefined,
        viewport: { once: false, amount: 0.15 },
        transition: {
          duration: 1,
          delay: Math.min(index * 0.08, 0.4),
          ease: silkyEase,
        },
      };

  return (
    <motion.article
      {...motionProps}
      whileHover={{
        y: -5,
        transition: { duration: 0.35, ease: silkyEase },
      }}
      onClick={to ? () => navigate(to) : undefined}
      className={`flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-2 shadow-xs transition-all duration-300 hover:border-blue-50 hover:shadow-md hover:shadow-blue-100 ${
        to ? 'cursor-pointer' : ''
      } ${className}`}
    >
      <div>
        <div className="relative h-48 w-full overflow-hidden rounded-xl bg-slate-50">
          <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-blue-600 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-2xs">
            {project.badge}
          </span>
          <motion.img
            transition={{ duration: 0.55, ease: silkyEase }}
            src={project.image}
            alt={project.title}
            className="h-full w-full bg-white object-contain sm:bg-transparent sm:object-fill"
            loading={imageLoading}
          />
        </div>

        <div className="px-[7.5px] pt-[13.5px]">
          <HeadingTag className="text-[18px] font-semibold text-heading">
            {project.title}
          </HeadingTag>
          <ProjectDescription text={project.description} />

          {technologies.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {technologies.map((techName) => {
                const logo = getTechLogo(techName);
                return logo ? (
                  <img
                    key={techName}
                    src={logo}
                    alt={techName}
                    decoding="sync"
                    className="h-5 w-auto object-contain"
                  />
                ) : (
                  <span
                    key={techName}
                    className="text-xs font-medium text-text-gray"
                  >
                    {techName}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {platforms.length > 0 && (
        <div className="mt-3 flex items-center gap-2.5 px-[7.5px] pt-2">
          {platforms.map((platform, idx) =>
            platform.url ? (
              <a
                key={`${platform.type}-${idx}`}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={platform.label}
                className="group/btn relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-blue-500/40 bg-white text-blue-600 transition hover:border-slate-400 hover:bg-slate-200"
              >
                <PlatformIcon type={platform.type} />
                <PlatformTooltip label={platform.label} />
              </a>
            ) : (
              <span
                key={`${platform.type}-${idx}`}
                aria-label={platform.label}
                className="group/btn relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-blue-500/40 bg-white text-blue-600 transition hover:border-slate-400 hover:bg-slate-200"
              >
                <PlatformIcon type={platform.type} />
                <PlatformTooltip label={platform.label} />
              </span>
            ),
          )}
        </div>
      )}
    </motion.article>
  );
}

function PlatformTooltip({ label }) {
  if (!label) return null;

  return (
    <span className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full border border-blue-100 bg-white px-2.5 py-1 text-[11px] font-semibold text-blue-600 opacity-0 shadow-md shadow-blue-100/80 transition-all duration-200 group-hover/btn:translate-y-0 group-hover/btn:opacity-100">
      {label}
      <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b border-blue-100 bg-white" />
    </span>
  );
}

export default ProjectCard;
