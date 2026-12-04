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
    heroVideo: "/videos/pixley-ai-preview.mp4",
    heroPoster: "/videos/pixley-ai-poster.jpg",
    context:
      "Pixley AI started as a video creation platform for kids. When the team decided to build a product for small businesses, they needed a launch video that could explain a new kind of software quickly. Krish, one of the two co-founders, reached out to us. It was our first paid project.",
    whatWeDid:
      "I took creative direction for the launch video, wrote the script, and created a style frame for the team to approve before production. Because the product is hard to show in a few seconds, the video combines screen recordings with custom animation to walk viewers through what Pixley AI Studio does. We made the full video in 15 days and went through two rounds of revisions before demo day.",
    result:
      "The video was published on demo day and drew engagement on LinkedIn. It also brought in inbound interest, including a few design leads. The launch creative gave the team a clear, polished way to introduce the product.",
    founderVideo: "/videos/pixley-founder.mp4",
    // founderPoster: "/videos/pixley-founder-poster.jpg",
  },
  {
    slug: "cross-bible",
    client: "Cross Bible",
    profileHref: "https://crossbible.com/",
    video: "/videos/cross-bible-preview.mp4",
    poster: "/videos/cross-bible-poster.jpg",
    heroVideo: "/videos/cross-bible-preview.mp4", // swap in the full video when ready
    heroPoster: "/videos/cross-bible-poster.jpg",
    context:
      "Stephen is the founder behind Cross Bible, a set of tools he built to make Bible study simpler and easier to understand. He has spent a long time developing the software, and his main way of reaching new users is his Cross Bible YouTube channel, which publishes practical bible study content. He had a demo video on his landing page, but it was a three-minute silent screen recording made in a single day that he didn't feel was engaging enough and did not have time to make better.",
    whatWeDid:
      "After a discovery call, Stephen gave me access to the software so I could go through every feature, from the core Bible comparison windows to the customization options and the Bible timeline. I used that to cut his three-minute screen recording down to a one-minute demo. I wrote the script, designed a style frame for approval, and then animated the full video over 15 days. Stephen went through seven rounds of revisions, and we kept refining until he was happy with the result. The final video was built around music, sound effects, and animation to show the product in a more engaging way.",
    result:
      "The new one-minute product demo replaced the old recording on his landing page. Because it was cut for the page, Stephen also published it on YouTube, ran ads with it, and had it converted into two additional aspect ratios so it could be used across other platforms.",
  },
  {
    slug: "mosaic",
    client: "Mosaic (YC 25)",
    profileHref: "https://www.instagram.com/reel/DVtUr5gj7JW/?hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    video: "/videos/mosaic-preview.mp4",
    poster: "/videos/mosaic-poster.jpg",
    heroVideo: "/videos/mosaic-preview.mp4",
    heroPoster: "/videos/mosaic-poster.jpg",
    context:
      "Mosaic (YC 25) is preparing an upcoming product launch. This was a spec project: an original launch video made to show how a launch for their product could look, created without a client brief from the company.",
    whatWeDid:
      "I wrote the script, designed a style frame, and animated the full video over 15 days, meeting the deadline from start to finish. The video was built to introduce the product clearly and make it feel worth paying attention to from the first few seconds.",
    result:
      "The video was delivered as a complete launch piece. It shows the kind of work I can produce on a short timeline, from script and style frame to a finished animated video.",
  },
];