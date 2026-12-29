export const COMPANY = "App4Arc";
export const EMAIL = "mail@app4arc.com";
export const GITHUB = "https://github.com/App4Arc";
export const SUMMARY = "App4Arc is a small software company in Dhaka, Bangladesh. We make small, free apps for Mac, Windows and Linux: ClipoMac, TaboMac and Snipo.";

/** The four arcs of the mark, outside to inside. */
export const ARCS = ["#e8391f", "#ff9db8", "#fff3dc", "#1857f5"];

export const mailto = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
