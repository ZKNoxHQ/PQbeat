import { Check, X, AlertCircle } from 'lucide-react';

interface StatusIndicatorProps {
  status: boolean | null;
  size?: 'sm' | 'md';
}

export function StatusIndicator({ status, size = 'md' }: StatusIndicatorProps) {
  const sizeClasses = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  
  if (status === null) {
    return (
      <span className="text-pq-text-dim" title="Not applicable">
        <AlertCircle className={sizeClasses} />
      </span>
    );
  }
  
  if (status) {
    return (
      <span className="text-green-400" title="Yes">
        <Check className={sizeClasses} />
      </span>
    );
  }
  
  return (
    <span className="text-red-400" title="No">
      <X className={sizeClasses} />
    </span>
  );
}
