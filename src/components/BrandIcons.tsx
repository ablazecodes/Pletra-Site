import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function StatProjectsIcon({ className = 'h-8 w-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="7" y="7" width="22" height="27" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M13 5h10v4H13V5z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 16h12M12 21h9M12 26h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M27 23l6-6 3 3-6 6-4 1 1-4z"
        fill="#F59E0B"
        fillOpacity="0.3"
        stroke="#F59E0B"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StatSatisfactionIcon({ className = 'h-8 w-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <circle cx="20" cy="18" r="7" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="2" />
      <path d="M17.2 18.8c.7 1.3 4.9 1.3 5.6 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M9 34c1.6-5.2 5.9-7.5 11-7.5s9.4 2.3 11 7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M20 4l1.2 2.4L24 6.8l-2 1.9.5 2.7L20 10l-2.5 1.4.5-2.7-2-1.9 2.8-.4L20 4z" fill="#F59E0B" />
      <circle cx="11" cy="9" r="1.6" fill="#F59E0B" />
      <circle cx="29" cy="9" r="1.6" fill="#F59E0B" />
    </svg>
  );
}

export function StatCertifiedIcon({ className = 'h-8 w-8', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true" {...props}>
      <path
        d="M12 24h16a6 6 0 001.2-11.9A8 8 0 0013.6 9.5 6.5 6.5 0 0012 24z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="27" r="5" fill="#F59E0B" fillOpacity="0.24" stroke="#F59E0B" strokeWidth="1.8" />
      <path d="M17.5 31.5L16 37l4-2 4 2-1.5-5.5" stroke="#F59E0B" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function IndustryIcon({ id, className = 'h-5 w-5' }: { id: string; className?: string }) {
  switch (id) {
    case 'telco':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 9v15M9 24l5-15 5 15M10.5 19h7" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="14" cy="8" r="2" fill="#F59E0B" />
          <path d="M9.5 5.5a6.5 6.5 0 019 0M6.5 3.5a10.5 10.5 0 0115 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'retail':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M5 10h18l-1.5-5h-15L5 10z" fill="#F59E0B" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M7 10v13h14V10M11 23v-6h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'financial-services':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="11" r="6.5" fill="#F59E0B" fillOpacity="0.22" stroke="#F59E0B" strokeWidth="1.8" />
          <path d="M14 7.5v7M15.8 9.2c0-.7-.8-1.2-1.8-1.2s-1.8.5-1.8 1.2.8 1.1 1.8 1.3 1.8.6 1.8 1.4-.8 1.3-1.8 1.3-1.8-.5-1.8-1.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M5 21h10l5-2.5 2 2-6 3.5H5v-3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'real-estate':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M4 13L14 5l10 8" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7 11v12h14V11" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M11 20v-4M14 20v-6M17 20v-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'healthcare':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 19s-6.5-4-6.5-8.5A3.8 3.8 0 0111.3 6.7c1.2 0 2.2.6 2.7 1.5a3.5 3.5 0 012.7-1.5 3.8 3.8 0 013.8 3.8C20.5 15 14 19 14 19z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M14 9.5v4M12 11.5h4" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 18l3 5h12l3-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 17h12a4.2 4.2 0 00.9-8.3A5.8 5.8 0 009.4 6.9a4.6 4.6 0 00-1.4 10.1z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M10 17v5M14 17v6M18 17v5" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="10" cy="23" r="1.3" fill="#F59E0B" />
          <circle cx="14" cy="24" r="1.3" fill="currentColor" />
          <circle cx="18" cy="23" r="1.3" fill="#F59E0B" />
        </svg>
      );
  }
}

export function ServiceIcon({ id, className = 'h-6 w-6' }: { id: string; className?: string }) {
  switch (id) {
    case 'salesforce-clouds':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 20h12a4.5 4.5 0 001-8.9A6 6 0 009.5 9a5 5 0 00-1.5 11z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="14" cy="14" r="2" fill="#F59E0B" />
        </svg>
      );
    case 'agentforce-ai':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="7" width="16" height="14" rx="4" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="11" cy="14" r="1.5" fill="#F59E0B" />
          <circle cx="17" cy="14" r="1.5" fill="#F59E0B" />
          <path d="M14 3v4M3 14h3M22 14h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'revenue-cloud-cpq':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="5" width="18" height="18" rx="3" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 18l3-4 3 2 4-6" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'data-360':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <ellipse cx="14" cy="8" rx="8" ry="3.2" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 8v6c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2V8" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 14v6c0 1.8 3.6 3.2 8 3.2s8-1.4 8-3.2v-6" stroke="#F59E0B" strokeWidth="1.8" />
        </svg>
      );
    case 'mulesoft':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="14" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="21" cy="8" r="3" stroke="#F59E0B" strokeWidth="1.8" />
          <circle cx="21" cy="20" r="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10 13l8-4M10 15l8 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'field-service':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 24s7-6.3 7-12a7 7 0 10-14 0c0 5.7 7 12 7 12z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="14" cy="12" r="2.6" fill="#F59E0B" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 4l8 3.5v6c0 5.2-3.4 9.5-8 10.5-4.6-1-8-5.3-8-10.5v-6L14 4z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M10.5 14l2.5 2.5 4.5-4.5" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
