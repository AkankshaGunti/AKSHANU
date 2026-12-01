import { Fragment } from 'react';

export function SplitWords({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span className="split-word">
            <span style={{ animationDelay: `${0.15 + (offset + i) * 0.07}s` }}>{word}</span>
          </span>{' '}
        </Fragment>
      ))}
    </>
  );
}
