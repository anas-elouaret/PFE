/**
 * A heading rendered one word per span, so useHomeMotion can move each word.
 *
 * Split here in React rather than with GSAP's SplitText: SplitText rewrites
 * the DOM behind React's back, and this text changes when the visitor
 * switches language. Whole words only, never letters — Arabic letters join.
 */
export default function RevealWords({ text }) {
  return String(text)
    .split(" ")
    .map((word, i) => (
      <span key={`${word}-${i}`}>
        {i > 0 && " "}
        <span data-word className="inline-block">
          {word}
        </span>
      </span>
    ));
}
