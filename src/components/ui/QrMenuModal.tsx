'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, Check, Copy, ExternalLink, Printer, QrCode, X } from 'lucide-react';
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
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [domainInput, setDomainInput] = useState(cafeConfig.siteUrl.replace(/\/$/, ''));

  const cleanDomain = domainInput.trim().replace(/\/$/, '') || cafeConfig.siteUrl.replace(/\/$/, '');
  const isTempDomain =
    cleanDomain.includes('localhost') ||
    cleanDomain.includes('127.0.0.1') ||
    cleanDomain.includes('example.com') ||
    !cleanDomain.startsWith('https://');

  const menuUrl = `${cleanDomain}${targetPath}`;
  const matrix = useMemo(() => generateQrMatrix(menuUrl), [menuUrl]);
  const moduleCount = matrix.length;

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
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
      <div className="hc-qr-modal">
        <div className="hc-qr-head">
          <div className="hc-qr-title-wrap">
            <span className="hc-qr-kicker">
              <QrCode size={14} aria-hidden="true" />
              Table Menu QR Generator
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

        {isTempDomain && (
          <div className="pz-qr-warn" role="status">
            <AlertTriangle size={16} aria-hidden="true" />
            <span>
              <strong>Preview URL active:</strong> Do not print table QR tents for customers until
              Pizzana&rsquo;s verified <code>https://</code> production domain is entered below.
            </span>
          </div>
        )}

        <div className="pz-qr-domain-field">
          <label htmlFor="pz-qr-domain-input">Production base URL</label>
          <input
            id="pz-qr-domain-input"
            type="url"
            value={domainInput}
            onChange={(e) => setDomainInput(e.target.value)}
            placeholder="https://www.yourdomain.com"
          />
        </div>

        <div className="hc-qr-card">
          <div className="hc-qr-code-frame">
            <svg
              viewBox={`0 0 ${moduleCount + 4} ${moduleCount + 4}`}
              className="hc-qr-svg"
              role="img"
              aria-label={`QR code linking to ${menuUrl}`}
            >
              <rect
                x={0}
                y={0}
                width={moduleCount + 4}
                height={moduleCount + 4}
                fill="#FFFDF6"
                rx={1.5}
              />
              {matrix.map((row, rIdx) =>
                row.map((dark, cIdx) =>
                  dark ? (
                    <rect
                      key={`${rIdx}-${cIdx}`}
                      x={cIdx + 2}
                      y={rIdx + 2}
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
          <button
            type="button"
            className="hc-qr-action-btn"
            disabled={isTempDomain}
            title={
              isTempDomain
                ? 'Confirm a verified live https:// domain before printing'
                : 'Print QR code tent'
            }
            onClick={() => window.print()}
          >
            <Printer size={16} aria-hidden="true" />
            <span>{isTempDomain ? 'Confirm Domain to Print' : 'Print Table Tent'}</span>
          </button>
          <Link href={targetPath} className="hc-qr-action-btn is-primary" onClick={onClose}>
            <span>Open Menu</span>
            <ExternalLink size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
