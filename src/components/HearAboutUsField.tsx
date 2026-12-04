import { useId, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { HEAR_ABOUT_US_OPTIONS, getLearnedFrom, validateHearAboutUs } from '@/lib/hearAboutUs';
import { cn } from '@/lib/utils';

export function useHearAboutUs() {
  const [source, setSource] = useState('');
  const [otherSource, setOtherSource] = useState('');
  const [error, setError] = useState('');
  return {
    source, otherSource, error,
    setSource: (value: string) => { setSource(value); setError(''); },
    setOtherSource,
    learnedFrom: getLearnedFrom(source, otherSource),
    validate: () => {
      const message = validateHearAboutUs(source);
      setError(message);
      return !message;
    },
    reset: () => { setSource(''); setOtherSource(''); setError(''); },
  };
}

type Props = {
  field: ReturnType<typeof useHearAboutUs>;
  className?: string;
};

export default function HearAboutUsField({ field, className }: Props) {
  const id = useId();
  return (
    <div className={cn('space-y-2 text-left', className)}>
      <Label htmlFor={id}>How did you hear about us? <span className="text-destructive">*</span></Label>
      <Select value={field.source} onValueChange={field.setSource}>
        <SelectTrigger id={id} aria-required="true" aria-invalid={!!field.error}
          aria-describedby={field.error ? `${id}-error` : undefined}
          className={cn('w-full bg-background text-foreground border-border', field.error && 'border-destructive')}>
          <SelectValue placeholder="Select an option" />
        </SelectTrigger>
        <SelectContent>
          {HEAR_ABOUT_US_OPTIONS.map(option => <SelectItem key={option} value={option}>{option}</SelectItem>)}
        </SelectContent>
      </Select>
      {field.error && <p id={`${id}-error`} role="alert" className="text-xs text-destructive">{field.error}</p>}
      {field.source === 'Other' && <Input aria-label="Please specify" placeholder="Please specify"
        value={field.otherSource} onChange={event => field.setOtherSource(event.target.value)}
        className="bg-background text-foreground border-border" />}
    </div>
  );
}