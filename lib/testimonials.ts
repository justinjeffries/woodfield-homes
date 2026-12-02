// pending permission — summaries of testimonials Woodfield published on its
// former website (Wayback Machine capture of the testimonials page, 2019)
// and one Houzz review (Felecia Holmes, January 2013). These are paraphrases
// of the published themes, not newly collected quotations. Do not present
// them as cleared marketing quotes until the clients confirm permission.
// Personal names of people no longer with the company are omitted. Do not
// attribute these notes to Bryant Layman.

export type Testimonial = {
  name: string;
  source: string;
  summary: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Troy Dobbs",
    source: "Previously published on woodfieldhomes.com",
    summary:
      "A first-time build with Woodfield. The note described honesty, professionalism, financial integrity, flexibility, calls returned, and being encouraged to take part in the decisions.",
  },
  {
    name: "Matthew & Amy Cheek",
    source: "Previously published on woodfieldhomes.com",
    summary:
      "The agreed price was honored, and issues were repaired without complaint. They wrote about personal integrity. The same note also appeared on the company’s contact page.",
  },
  {
    name: "The Galvans",
    source: "Previously published on woodfieldhomes.com",
    summary:
      "They interviewed about seven builders and chose Woodfield for budget transparency and frequent meetings at the site. They moved in at the end of February 2000.",
  },
  {
    name: "Felecia Holmes",
    source: "Houzz review, January 2013",
    summary:
      "A custom-home review noting attention to detail, and a project that stayed with the timeline and the budget.",
  },
];
