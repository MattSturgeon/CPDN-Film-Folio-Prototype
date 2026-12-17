import { lorem } from "../lib/lorem-text";

// TODO: use the lorem-ipsum library with a mulburry32 seeded-random to generate additional paragraphs.
// For now, we never need more than three paragraphs so keep things simple.
type NumberZeroToThree = 0 | 1 | 2 | 3;

export interface LoremProps {
  paragraphs?: NumberZeroToThree;
  seed?: number;
}

export function Lorem({ paragraphs = 2 }: LoremProps) {
  const text = lorem.slice(0, paragraphs);

  return (
    <>
      {text.map((para, index) => (
        <p key={index}>{para}</p>
      ))}
    </>
  );
}

export default Lorem;
