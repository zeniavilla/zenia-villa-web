import '../zv-skill-chip';

interface ZvSkillChipProps {
  label: string;
  variant?: 'primary' | 'ai';
  className?: string;
}

/**
 * React wrapper for <zv-skill-chip>, a read-only label.
 */
export function ZvSkillChip({ label, variant = 'primary', className }: ZvSkillChipProps) {
  return <zv-skill-chip label={label} variant={variant} className={className} />;
}
