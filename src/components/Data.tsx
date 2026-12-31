/** Facts about the page for search engines. "<" is escaped so that text can't end the script. */
export const Data = ({ of }: { of: object }) =>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(of).replace(/</g, "\\u003c") }} />;
