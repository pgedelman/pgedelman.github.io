import React from 'react';
import { FaLinkedin, FaGithub, FaCode } from 'react-icons/fa';
import { profile } from '../data/content';

const items = [
  { href: profile.links.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
  { href: profile.links.github, label: 'GitHub', Icon: FaGithub },
  { href: profile.links.leetcode, label: 'LeetCode', Icon: FaCode },
];

/** Profile links: small monochrome icons (header) or plain text links (contact). */
export default function Links({ size = 18, variant = 'icons' }: { size?: number; variant?: 'icons' | 'text' }) {
  return (
    <div className={`links links--${variant}`}>
      {items.map(({ href, label, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
          {variant === 'icons' ? (
            <>
              {/* @ts-ignore */}
              <Icon size={size} />
            </>
          ) : (
            <>{label} ↗</>
          )}
        </a>
      ))}
    </div>
  );
}
