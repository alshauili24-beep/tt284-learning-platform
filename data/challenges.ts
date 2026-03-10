export const challenges = [
  {
    id: 1,
    title: "Fix the Heading Tag",
    brokenCode: `<h1>Welcome to My Website<h1>`,
    fix: "Replace the last <h1> with </h1>",
  },
  {
    id: 2,
    title: "Fix the CSS Property",
    brokenCode: `p {\n  colour: blue;\n}`,
    fix: "Use color instead of colour",
  },
  {
    id: 3,
    title: "Fix the Missing Label",
    brokenCode: `<input type="text" name="username" />`,
    fix: "Add a label element for accessibility",
  },
  {
    id: 4,
    title: "Fix the Broken CSS Link",
    brokenCode: `<link rel="stylesheet" href="styles.csss">`,
    fix: "Correct the file name to styles.css",
  },
];