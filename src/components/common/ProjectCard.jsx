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
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="0"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M5.68524564,7.91390616 L18.4032637,7.91390616 L18.4032637,18.2777185 C18.4032637,18.8934049 17.9041016,19.392567 17.2891666,19.392567 L16.0152889,19.392567 L16.0152889,22.54887 C16.0152889,23.3504036 15.3759782,24 14.5867968,24 C13.7955958,24 13.1572245,23.3504036 13.1572245,22.54887 L13.1572245,19.392567 L10.9323651,19.392567 L10.9323651,22.54887 C10.9323651,23.3504036 10.2917863,24 9.50265183,24 C8.71365828,24 8.07312646,23.3504036 8.07312646,22.54887 L8.07312646,19.392567 L6.80037593,19.392567 C6.18530006,19.392567 5.68519867,18.8934049 5.68519867,18.2777185 L5.68519867,7.91390616 L5.68524564,7.91390616 Z M3.19295784,7.82931914 C2.39574512,7.82931914 1.75,8.48511514 1.75,9.2946801 L1.75,15.0216583 C1.75,15.8302839 2.39574512,16.4872071 3.19295784,16.4872071 C3.99031146,16.4872071 4.63591568,15.8302839 4.63591568,15.0216583 L4.63591568,9.2946801 C4.63591568,8.48511514 3.99031146,7.82931914 3.19295784,7.82931914 L3.19295784,7.82931914 Z M18.4033106,6.86955468 L5.68524564,6.86955468 C5.84220834,5.05767343 7.01754994,3.49847301 8.70952521,2.59567916 L7.50032062,0.820150132 C7.33725225,0.580713909 7.39877862,0.254013563 7.63868451,0.0909921564 C7.8783086,-0.07202925 8.20435141,-0.0100332096 8.36821822,0.229215147 L9.68615071,2.16574601 C10.4168586,1.91306518 11.2100322,1.76798505 12.0442547,1.76798505 C12.8794634,1.76798505 13.672684,1.91306518 14.4033449,2.16607478 L15.7212774,0.229919647 C15.8831246,-0.00998624287 16.2102007,-0.0719822833 16.4498248,0.0910391231 C16.6897307,0.25406053 16.7512571,0.580760876 16.5881887,0.820197099 L15.3799704,2.59572613 C17.0718987,3.49795638 18.2464419,5.0571568 18.4033106,6.86955468 L18.4033106,6.86955468 Z M10.0653129,4.40760737 C10.0653129,4.01905189 9.75068296,3.70390535 9.36226837,3.70390535 C8.97286748,3.70390535 8.65823758,4.01905189 8.65823758,4.40760737 C8.65823758,4.79597499 8.97390075,5.11098063 9.36226837,5.11098063 C9.75063599,5.11098063 10.0653129,4.79597499 10.0653129,4.40760737 L10.0653129,4.40760737 Z M15.5194145,4.40760737 C15.5194145,4.01905189 15.2037044,3.70390535 14.8153837,3.70390535 C14.4259828,3.70390535 14.1122923,4.01905189 14.1122923,4.40760737 C14.1122923,4.79597499 14.4259828,5.11098063 14.8153837,5.11098063 C15.2037514,5.11098063 15.5194145,4.79597499 15.5194145,4.40760737 L15.5194145,4.40760737 Z M20.8965378,7.82729957 C20.1001704,7.82729957 19.4525936,8.48408187 19.4525936,9.2936938 L19.4525936,15.0226915 C19.4525936,15.8323035 20.1001704,16.4892736 20.8965378,16.4892736 C21.6939384,16.4892736 22.3384623,15.8323504 22.3384623,15.0226915 L22.3384623,9.2936938 C22.3385093,8.48408187 21.6939384,7.82729957 20.8965378,7.82729957 L20.8965378,7.82729957 Z"
        />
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
              <motion.a
                key={`${platform.type}-${idx}`}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.2 }}
                aria-label={platform.label}
                className="group/btn relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-blue-500/40 bg-white text-blue-600 transition hover:border-btn-bg hover:bg-btn-bg hover:text-white"
              >
                <PlatformIcon type={platform.type} />
                <PlatformTooltip label={platform.label} />
              </motion.a>
            ) : (
              <motion.span
                key={`${platform.type}-${idx}`}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.2 }}
                aria-label={platform.label}
                className="group/btn relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-blue-500/40 bg-white text-blue-600 transition hover:border-btn-bg hover:bg-btn-bg hover:text-white"
              >
                <PlatformIcon type={platform.type} />
                <PlatformTooltip label={platform.label} />
              </motion.span>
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
