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
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Featured personal projects—AI agents for investment research and LSTM-based market modeling.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "GitHub profile, personal repositories, and organization projects I contribute to.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-bookshelf",
          title: "bookshelf",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/books/";
          },
        },{id: "books-chip-war-the-fight-for-the-world-39-s-most-critical-technology",
          title: 'Chip War - The Fight for the World&amp;#39;s Most Critical Technology',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/chip_war/";
            },},{id: "books-project-maven-a-marine-colonel-his-team-and-the-dawn-of-ai-warfare",
          title: 'Project Maven - A Marine Colonel, His Team, and the Dawn of AI...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/project_maven/";
            },},{id: "books-other-minds-the-octopus-the-sea-and-the-deep-origins-of-consciousness",
          title: 'Other Minds - The Octopus, The Sea, and The Deep Origins of Consciousness...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/other_minds/";
            },},{id: "books-the-technological-republic-hard-power-soft-belief-and-the-future-of-the-west",
          title: 'The Technological Republic - Hard Power, Soft Belief, and the Future of the...',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_technological_republic/";
            },},{id: "books-on-the-edge-the-art-of-risking-everything",
          title: 'On The Edge - The Art of Risking Everything',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/on_the_edge/";
            },},{id: "books-breakneck-china-39-s-quest-to-engineer-the-future",
          title: 'Breakneck - China&amp;#39;s Quest to Engineer the Future',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/breakneck/";
            },},{id: "books-1177-b-c-the-year-civilization-collapsed",
          title: '1177 B.C. - The Year Civilization Collapsed',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/1177_bc/";
            },},{id: "books-abundance",
          title: 'Abundance',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/abundance/";
            },},{id: "books-a-brief-history-of-intelligence",
          title: 'A Brief History Of Intelligence',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/a_brief_history_of_intelligence/";
            },},{id: "books-freedom-39-s-forge",
          title: 'Freedom&amp;#39;s Forge',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/freedoms_forge/";
            },},{id: "books-the-power-law",
          title: 'The Power Law',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_power_law/";
            },},{id: "books-mobilize",
          title: 'Mobilize',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/mobilize/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Joseph_Berry_Resume.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%6F%73%65%70%68.%67.%62%65%72%72%79+%70%6F%72%74%66%6F%6C%69%6F@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/joseph-g-berry", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/jbsdoki", "_blank");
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
