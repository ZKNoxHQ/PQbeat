import { Stage, STAGE_INFO, PROTOCOL_STAGE_INFO } from '@/lib/types';

interface StageBadgeProps {
  stage: Stage | 0 | 1 | 2;
  type?: 'chain' | 'protocol';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const colorMap: Record<string, string> = {
  'stage-0': 'bg-red-500/20 text-red-400 border-red-500/30',
  'stage-1': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  'stage-2': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  'stage-3': 'bg-green-500/20 text-green-400 border-green-500/30',
  'stage-4': 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
};

const dotColorMap: Record<string, string> = {
  'stage-0': 'bg-red-500',
  'stage-1': 'bg-orange-500',
  'stage-2': 'bg-yellow-500',
  'stage-3': 'bg-green-500',
  'stage-4': 'bg-cyan-500',
};

export function StageBadge({ stage, type = 'chain', size = 'md', showLabel = true }: StageBadgeProps) {
  const info = type === 'protocol' 
    ? PROTOCOL_STAGE_INFO[stage as 0 | 1 | 2] 
    : STAGE_INFO[stage as Stage];
  
  const colorClass = colorMap[info.color];
  const dotColor = dotColorMap[info.color];
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  return (
    <div
      className={`stage-badge inline-flex items-center gap-2 rounded-full border font-mono font-medium ${colorClass} ${sizeClasses[size]}`}
      title={info.description}
    >
      <span className={`w-2 h-2 rounded-full ${dotColor} animate-pulse`} />
      {showLabel ? info.label : `S${stage}`}
    </div>
  );
}
