import { useEffect, useState } from 'react';

/**
 * One hidden live region for the whole app (Section 18, question 43; T-A11Y-1).
 * Screen readers such as TalkBack reliably read a live region only when it is already on the page
 * before its text changes. A toast that appears with its text already inside is often not read, so
 * a blind User might never hear "Your reading is very high". The toast stays as the visible message;
 * this region is what is spoken.
 */
type Message = { id: number; text: string };

let listener: ((message: Message) => void) | null = null;
let count = 0;

/** Speaks a message through the screen reader (if one is on). Does nothing when no announcer is shown. */
export function announce(text: string): void {
  count += 1;
  listener?.({ id: count, text });
}

export function LiveAnnouncer() {
  const [message, setMessage] = useState<Message | null>(null);

  useEffect(() => {
    listener = setMessage;
    return () => {
      if (listener === setMessage) listener = null;
    };
  }, []);

  return (
    <div data-testid="announcer" role="status" aria-live="polite" className="sr-only">
      {/* A new key replaces the text node, so the same message twice is still spoken twice. */}
      {message ? <span key={message.id}>{message.text}</span> : null}
    </div>
  );
}
