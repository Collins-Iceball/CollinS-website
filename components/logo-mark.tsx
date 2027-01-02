import Image from 'next/image';
import { cn } from '@/lib/utils';

interface LogoMarkProps {
  className?: string;
  priority?: boolean;
}

export function LogoMark({ className, priority = false }: LogoMarkProps) {
  return (
    <span className={cn('logo-mark', className)} aria-hidden="true">
      <Image src="/Logo.png" alt="" width={160} height={160} priority={priority} />
    </span>
  );
}
