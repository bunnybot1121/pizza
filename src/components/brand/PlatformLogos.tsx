import React from 'react';

interface LogoProps {
  size?: number;
  className?: string;
}

/**
 * Official Google Maps multi-color pin emblem (#4285F4, #EA4335, #FBBC04, #34A853).
 */
export function GoogleMapsLogo({ size = 22, className = '' }: LogoProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M16,2.23,8.929,5.1593,12.9916,9.222A4.2486,4.2486,0,0,1,19.0208,15.21L25,9.23l.392-.392A9.9872,9.9872,0,0,0,16,2.23Z"
        fill="#4285F4"
      />
      <path
        d="M16,16.4733A4.25,4.25,0,0,1,12.9916,9.222L8.929,5.1593A9.9683,9.9683,0,0,0,6,12.23c0,4.4057,2.2651,7.1668,4.93,10,.1787.1828.3274.3852.4959.5746l7.5608-7.5609A4.2341,4.2341,0,0,1,16,16.4733Z"
        fill="#FBBC04"
      />
      <path
        d="M16,2.23a10,10,0,0,0-10,10,11.0918,11.0918,0,0,0,.5454,3.4546l12.8505-12.85A9.9563,9.9563,0,0,0,16,2.23Z"
        fill="#EA4335"
      />
      <path
        d="M16.9011,29.12a21.83,21.83,0,0,1,4.032-6.8966C23.7976,19.3129,26,16.636,26,12.23a9.9585,9.9585,0,0,0-.6041-3.3958l-13.97,13.97A18.0436,18.0436,0,0,1,15.0173,29.08.9975.9975,0,0,0,16.9011,29.12Z"
        fill="#34A853"
      />
      <circle cx="16" cy="12.23" r="3.1" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Official District by Zomato emblem sourced directly from district.in.
 */
export function DistrictLogo({ size = 22, className = '' }: LogoProps) {
  return (
    <img
      className={className}
      src="/images/brand/district-official.webp"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      loading="eager"
      decoding="sync"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'cover',
        borderRadius: '6px',
        flexShrink: 0,
      }}
    />
  );
}

/**
 * Official Swiggy emblem mark (#FC8019).
 */
export function SwiggyLogo({ size = 22, className = '' }: LogoProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        fill="#FC8019"
        d="M12.034 24c-.376-.411-2.075-2.584-3.95-5.513-.547-.916-.901-1.63-.833-1.814.178-.48 3.355-.743 4.333-.308.298.132.29.307.29.409 0 .44-.022 1.619-.022 1.619a.441.441 0 1 0 .883-.002l-.005-2.939c0-.255-.278-.319-.331-.329-.511-.002-1.548-.006-2.661-.006-2.457 0-3.006.101-3.423-.172-.904-.591-2.383-4.577-2.417-6.819C3.849 4.964 5.723 2.225 8.362.868A8.13 8.13 0 0 1 12.026 0c4.177 0 7.617 3.153 8.075 7.209l.001.011c.084.981-5.321 1.189-6.39.904-.164-.044-.206-.212-.206-.284L13.5 4.996a.442.442 0 0 0-.884.002l.009 3.866a.33.33 0 0 0 .268.32l3.354-.001c1.79 0 2.542.207 3.042.588.333.254.461.739.349 1.37C18.633 16.755 12.273 23.71 12.034 24z"
      />
    </svg>
  );
}
