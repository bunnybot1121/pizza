'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Copy, ExternalLink, QrCode, X } from 'lucide-react';
import { cafeConfig } from '@/config/cafe.config';
import { generateQrMatrix } from '@/lib/qr';
import './QrMenuModal.css';

interface QrMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetPath?: string;
}

export function QrMenuModal({
  isOpen,
  onClose,
  targetPath = '/menu',
}: QrMenuModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);

  const baseUrl = cafeConfig.siteUrl.replace(/\/$/, '');
  const menuUrl = `${baseUrl}${targetPath}`;
  const matrix = useMemo(() => generateQrMatrix(menuUrl), [menuUrl]);
  const moduleCount = matrix.length;
  const quietZone = 4;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus({ preventScroll: true });
      previousFocusRef.current = null;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(menuUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="hc-qr-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hc-qr-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={modalRef} className="hc-qr-modal">
        <div className="hc-qr-head">
          <div className="hc-qr-title-wrap">
            <span className="hc-qr-kicker">
              <QrCode size={14} aria-hidden="true" />
              Digital Menu QR
            </span>
            <h3 id="hc-qr-title">Scan for Digital Menu</h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="hc-qr-close"
            onClick={onClose}
            aria-label="Close QR menu dialog"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <p className="hc-qr-sub">
          Point your phone camera at the code to view Pizzana&rsquo;s Kharghar menu.
        </p>

        <div className="hc-qr-card">
          <div className="hc-qr-code-frame">
            <svg
              viewBox={`0 0 ${moduleCount + quietZone * 2} ${moduleCount + quietZone * 2}`}
              className="hc-qr-svg"
              role="img"
              aria-label={`QR code linking to ${menuUrl}`}
            >
              <rect
                x={0}
                y={0}
                width={moduleCount + quietZone * 2}
                height={moduleCount + quietZone * 2}
                fill="#FFFFFF"
                rx={1.5}
              />
              {matrix.map((row, rIdx) =>
                row.map((dark, cIdx) =>
                  dark ? (
                    <rect
                      key={`${rIdx}-${cIdx}`}
                      x={cIdx + quietZone}
                      y={rIdx + quietZone}
                      width={1}
                      height={1}
                      fill="#191919"
                    />
                  ) : null
                )
              )}
            </svg>
          </div>

          <div className="hc-qr-url-row">
            <code className="hc-qr-url">{menuUrl}</code>
            <button
              type="button"
              className="hc-qr-icon-btn"
              onClick={handleCopy}
              aria-label={copied ? 'Copied menu URL' : 'Copy menu URL'}
            >
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div className="hc-qr-actions">
          <Link href={targetPath} className="hc-qr-action-btn is-primary" onClick={onClose}>
            <span>Open Menu</span>
            <ExternalLink size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
