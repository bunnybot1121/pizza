import React from 'react';
import Link from 'next/link';
import './PillButton.css';

interface PillButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'ghost' | 'dark-solid' | 'dark-ghost';
  showArrow?: boolean;
  external?: boolean;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}

/**
 * Reusable capsule pill CTA with bottom-up curtain sweep and directional arrow tilt.
 */
export function PillButton({
  href,
  onClick,
  variant = 'solid',
  showArrow = false,
  external = false,
  children,
  className = '',
  ariaLabel,
}: PillButtonProps) {
  const classes = `hc-pill-btn hc-pill-btn--${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span className="hc-pill-arr" aria-hidden="true">
          →
        </span>
      )}
    </>
  );

  if (href) {
    if (external || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes} aria-label={ariaLabel}>
      {content}
    </button>
  );
}
