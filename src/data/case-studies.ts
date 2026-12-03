export type CaseStudy = {
  slug: string;
  client: string;
  profileHref: string; // "View Profile" button on the detail page
  video: string; // short looping preview on the case studies list
  poster: string; // first frame, shown while the preview loads
  heroVideo: string; // main video on the detail page, with a sound toggle
  heroPoster: string;
  context: string;
  whatWeDid: string;
  result: string;
  founderVideo?: string; // optional, a grey placeholder shows until you add it
  founderPoster?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "pixley-ai",
    client: "Pixley AI (YC 25)",
    profileHref: "https://lnkd.in/p/g-Hjxw3m", // replace with the client's real profile
    video: "/videos/pixley-ai-preview.mp4",
    poster: "/videos/pixley-ai-poster.jpg",
    heroVideo: "/videos/pixley-ai-launch.mp4",
    heroPoster: "/videos/pixley-ai-poster.jpg",
    context:
      "Lorem ipsum dolor sit amet consectetur. In molestie amet imperdiet faucibus nisi nunc gravida proin cursus. Amet pharetra egestas dui justo. Fames ut euismod blandit mi cursus nunc pharetra.",
    whatWeDid:
      "Lorem ipsum dolor sit amet consectetur. Facilisi purus ultrices lacinia mauris viverra facilisi nec. At cum maecenas in fermentum fermentum lorem. Vitae elit facilisis justo volutpat pharetra varius.",
    result:
      "Lorem ipsum dolor sit amet consectetur. Laoreet proin enim cras nam mollis elit nulla. Erat massa interdum turpis cras sed. Eu est fermentum convallis in ullamcorper id.",
    // founderVideo: "https://media.yourdomain.com/pixley-founder.mp4",
    // founderPoster: "/videos/pixley-founder-poster.jpg",
  },
  {
    slug: "cross-bible",
    client: "Cross Bible",
    profileHref: "https://example.com/cross-bible",
    video: "/videos/cross-bible-preview.mp4",
    poster: "/videos/cross-bible-poster.jpg",
    heroVideo: "/videos/cross-bible-preview.mp4", // swap in the full video when ready
    heroPoster: "/videos/cross-bible-poster.jpg",
    context:
      "Lorem ipsum dolor sit amet consectetur. In molestie amet imperdiet faucibus nisi nunc gravida proin cursus. Amet pharetra egestas dui justo.",
    whatWeDid:
      "Lorem ipsum dolor sit amet consectetur. Facilisi purus ultrices lacinia mauris viverra facilisi nec. Vitae elit facilisis justo volutpat.",
    result:
      "Lorem ipsum dolor sit amet consectetur. Laoreet proin enim cras nam mollis elit nulla. Erat massa interdum turpis cras sed.",
  },
  {
    slug: "mosaic",
    client: "Mosaic (YC 25)",
    profileHref: "https://example.com/mosaic",
    video: "/videos/mosaic-preview.mp4",
    poster: "/videos/mosaic-poster.jpg",
    heroVideo: "/videos/mosaic-preview.mp4",
    heroPoster: "/videos/mosaic-poster.jpg",
    context:
      "Lorem ipsum dolor sit amet consectetur. In molestie amet imperdiet faucibus nisi nunc gravida proin cursus.",
    whatWeDid:
      "Lorem ipsum dolor sit amet consectetur. Facilisi purus ultrices lacinia mauris viverra facilisi nec.",
    result:
      "Lorem ipsum dolor sit amet consectetur. Laoreet proin enim cras nam mollis elit nulla.",
  },
];