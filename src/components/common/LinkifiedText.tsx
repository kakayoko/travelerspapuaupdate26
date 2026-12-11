import { ExternalLink } from 'lucide-react';

export const SIPARI_URL = 'https://sipari-rajaampat.id';

interface Props {
  text: string;
  linkClassName?: string;
}

export function LinkifiedText({ text, linkClassName }: Props) {
  const parts = text.split(/(sipari-rajaampat\.id)/gi);
  return (
    <>
      {parts.map((part, idx) =>
        part.toLowerCase() === 'sipari-rajaampat.id' ? (
          <a
            key={idx}
            href={SIPARI_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={
              linkClassName ||
              'inline-flex items-center gap-0.5 font-bold text-[#1687C9] hover:text-[#123B67] underline underline-offset-2 break-all'
            }
          >
            <span>{part}</span>
            <ExternalLink className="w-3 h-3 shrink-0 inline" aria-hidden="true" />
          </a>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </>
  );
}
