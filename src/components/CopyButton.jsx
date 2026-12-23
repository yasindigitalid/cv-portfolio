import { useEffect, useState } from 'react';
import { cvData } from '../data/cvData.js';
import Icon from './Icon.jsx';

const { ui } = cvData;
const labels = { idle: ui.copy, done: ui.copied, failed: ui.copyFailed };

export default function CopyButton({ value, label }) {
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (status === 'idle') return undefined;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('done');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="relative inline-flex items-center gap-1 text-sm font-medium text-accent after:absolute after:-inset-x-2 after:-inset-y-2.5 hover:underline"
    >
      <Icon name={status === 'done' ? 'check' : 'copy'} className="h-3.5 w-3.5" />
      <span aria-live="polite">{labels[status]}</span>
      <span className="sr-only">{label}</span>
    </button>
  );
}
