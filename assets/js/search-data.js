// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-media-coverage",
          title: "media coverage",
          description: "Press, social media coverage, and mentions of my work.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/media/";
          },
        },{id: "nav-misc",
          title: "misc",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/personal/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-one-paper-has-been-accepted-to-soict-2022-and-received-the-best-paper-award",
          title: 'One paper has been accepted to SoICT 2022 and received the Best Paper...',
          description: "",
          section: "News",},{id: "news-one-paper-has-been-accepted-to-gecco-2023-late-breaking-abstract",
          title: 'One paper has been accepted to GECCO 2023 (Late-breaking Abstract).',
          description: "",
          section: "News",},{id: "news-one-paper-has-been-accepted-to-informatica",
          title: 'One paper has been accepted to Informatica.',
          description: "",
          section: "News",},{id: "news-i-will-serve-as-a-reviewer-for-ieee-cec-2024",
          title: 'I will serve as a reviewer for IEEE CEC 2024.',
          description: "",
          section: "News",},{id: "news-i-have-been-chosen-as-a-scholar-for-the-hyundai-cmk-global-scholarship-2024-a-prestigious-scholarship-for-top-southeast-asian-students",
          title: 'I have been chosen as a scholar for the Hyundai CMK Global Scholarship...',
          description: "",
          section: "News",},{id: "news-i-have-been-admitted-to-the-ms-program-at-kaist-school-of-computing-for-spring-2024-and-received-the-kaist-scholarship-a-new-journey",
          title: 'I have been admitted to the MS program at KAIST School of Computing...',
          description: "",
          section: "News",},{id: "news-one-paper-has-been-accepted-to-cec-2024",
          title: 'One paper has been accepted to CEC 2024.',
          description: "",
          section: "News",},{id: "news-one-paper-has-been-accepted-to-gecco-2024",
          title: 'One paper has been accepted to GECCO 2024.',
          description: "",
          section: "News",},{id: "news-one-paper-has-been-accepted-to-aaai-2025",
          title: 'One paper has been accepted to AAAI 2025.',
          description: "",
          section: "News",},{id: "news-this-year-i-will-serve-as-a-reviewer-for-multiple-ai-venues-ieee-cec-2025-ijcnn-2025-bmvc-2025-and-ieee-transactions-on-evolutionary-computation-if-11-7",
          title: 'This year, I will serve as a reviewer for multiple AI venues: IEEE...',
          description: "",
          section: "News",},{id: "news-one-paper-has-been-accepted-to-icml-2025",
          title: 'One paper has been accepted to ICML 2025.',
          description: "",
          section: "News",},{id: "news-one-preprint-on-arxiv-vlms-are-biased",
          title: 'One preprint on arXiv: VLMs are Biased.',
          description: "",
          section: "News",},{id: "news-i-will-serve-as-a-reviewer-for-aaai-2026",
          title: 'I will serve as a reviewer for AAAI 2026.',
          description: "",
          section: "News",},{id: "news-i-will-attend-icml-2025-in-vancouver-to-present-b-score-and-vlms-are-biased-visit-our-poster-to-discuss-or-grab-a-coffee-happy-to-connect",
          title: 'I will attend ICML 2025 in Vancouver to present B-score and VLMs are...',
          description: "",
          section: "News",},{id: "news-i-successfully-defended-my-ms-thesis-relieved-and-proud-to-reach-this-milestone",
          title: 'I successfully defended my MS thesis. Relieved and proud to reach this milestone....',
          description: "",
          section: "News",},{id: "news-google-deepmind-and-bytedance-have-used-my-vlms-are-biased-benchmark",
          title: 'Google DeepMind and ByteDance have used my VLMs are Biased benchmark!',
          description: "",
          section: "News",},{id: "news-starting-a-new-research-engineer-position-at-mbzuai-i-m-thrilled-to-begin-this-next-chapter",
          title: 'Starting a new Research Engineer position at MBZUAI. I’m thrilled to begin this...',
          description: "",
          section: "News",},{id: "news-vlms-are-biased-has-been-accepted-to-iclr-2026",
          title: 'VLMs are Biased has been accepted to ICLR 2026!',
          description: "",
          section: "News",},{id: "news-i-received-the-outstanding-ms-thesis-award-from-kaist-for-my-master-s-thesis",
          title: 'I received the Outstanding MS Thesis Award from KAIST for my Master’s thesis....',
          description: "",
          section: "News",},{id: "news-vlms-are-biased-is-featured-on-sky-news-watch-the-film-and-read-the-article",
          title: 'VLMs are Biased is featured on Sky News — watch the film and...',
          description: "",
          section: "News",},{id: "news-i-am-coming-to-university-of-michigan-this-fall-2026-as-a-computer-science-and-engineering-phd-student-advised-by-rada-mihalcea-it-s-a-dream-come-true",
          title: 'I am coming to University of Michigan this Fall 2026 as a Computer...',
          description: "",
          section: "News",},{id: "news-i-will-serve-as-a-reviewer-for-neurips-2026",
          title: 'I will serve as a reviewer for NeurIPS 2026.',
          description: "",
          section: "News",},{id: "news-i-have-arrived-in-ann-arbor-to-start-my-phd-at-university-of-michigan-a-new-journey-begins",
          title: 'I have arrived in Ann Arbor to start my PhD at University of...',
          description: "",
          section: "News",},{id: "news-deep-and-shallow-biases-in-language-models-has-been-accepted-to-emnlp-2026",
          title: 'Deep and shallow biases in language models has been accepted to EMNLP 2026!...',
          description: "",
          section: "News",},{id: "news-vlms-are-biased-has-been-used-by-bytedance-to-evaluate-seed-2-0-alibaba-qwen-to-evaluate-qwen3-8-and-moonshot-ai-as-a-source-benchmark-for-perceptionbench",
          title: 'VLMs are Biased has been used by ByteDance to evaluate Seed 2.0, Alibaba...',
          description: "",
          section: "News",},{id: "news-vmmu-has-been-accepted-to-findings-of-aacl-ijcnlp-2026-happy-to-contribute-to-research-on-low-resource-languages",
          title: 'VMMU has been accepted to Findings of AACL-IJCNLP 2026! Happy to contribute to...',
          description: "",
          section: "News",},{id: "news-i-will-attend-emnlp-2026-in-budapest-to-present-deep-and-shallow-biases-in-language-models-happy-to-connect-with-everyone",
          title: 'I will attend EMNLP 2026 in Budapest to present Deep and shallow biases...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%76%6F%6B%68%61%6E%68%61%6E%32%35@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=oMVU2tMAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/anvo25", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/an_vo12", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/vokhanhan25", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
