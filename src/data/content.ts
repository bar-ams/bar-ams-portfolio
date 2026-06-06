export const content = {
  site: {
    name: "Bar Amsalem",
    tagline: "Glassy portfolio surfaces for projects, repos, and case studies.",
    description:
      "Portfolio site for managing projects, showcasing GitHub work, and keeping everything easy to update.",
    layoutDescription:
      "Dark, glassy portfolio site for projects and GitHub links.",
    githubOrgUrl: "https://github.com/orgs/bar-ams/repositories",
    linkedinUrl: "https://www.linkedin.com/in/bar-amalem-082683144/",
    brandImage: "/logo.png",
  },
  components: {
    menu: {
      ariaLabel: "Primary",
      links: [
        { href: "/", label: "Home" },
        { href: "/projects/", label: "Projects" },
        { href: "/about/", label: "About" },
        {
          href: "https://www.linkedin.com/in/bar-amalem-082683144/",
          label: "LinkedIn",
        },
      ],
    },
    header: {
      brand: {
        ariaLabel: "Bar Amsalem home",
        sectionLabel: "Portfolio",
      },
      socialLinks: {
        linkedin: "LinkedIn",
      },
    },
    projectCard: {
      actions: {
        viewProject: "View project",
        openGithub: "Open GitHub",
      },
      statusLabels: {
        archived: "ARCHIVED",
        planned: "PLANNED",
        wip: "WIP",
        live: "LIVE",
      },
    },
  },
  pages: {
    home: {
      metadata: {
        title: "Portfolio",
      },
      hero: {
        eyebrow: "Portfolio / Project management",
        title: "Dark, glassy pages for your best work.",
        description:
          "This portfolio gives you a polished home for your projects, keeps your GitHub org and LinkedIn profile visible, and leaves you with a simple structure you can update over time.",
        actions: {
          browseProjects: "Browse projects",
          openGithubOrg: "Open GitHub org",
          openLinkedin: "Open LinkedIn",
        },
        quickNotesAriaLabel: "Quick notes",
        quickNotes: [
          "Dark blue-gray palette",
          "Glass surfaces",
          "Tailwind powered",
        ],
      },
      readiness: {
        title: "What this site is ready for",
        description:
          "A portfolio homepage that reads from the live CMS collection and stays easy to update whenever you add more work.",
        highlights: [
          {
            label: "Project slots",
            value: "Editable",
            description:
              "A clean structure for spotlighting your best builds and swapping them anytime.",
          },
          {
            label: "GitHub links",
            value: "Ready",
            description:
              "Each project can point to the org hub or a future repo URL with one field.",
          },
          {
            label: "Visual style",
            value: "Dark glass",
            description:
              "Blue-gray surfaces, soft borders, and layered depth for a modern portfolio feel.",
          },
        ],
      },
      repoHub: {
        title: "Repo hub",
        description:
          "Your GitHub organization and LinkedIn profile are surfaced throughout the site so your work and profile stay close together.",
        actions: {
          seeRepositories: "See repositories",
          viewLinkedin: "View LinkedIn",
        },
      },
      selectedWork: {
        kicker: "Selected work",
        title: "Cards you can turn into real case studies.",
        description:
          "The site reads this section from the live CMS collection, so the project list stays in sync with the dashboard.",
      },
      management: {
        kicker: "Management",
        title: "Simple editing workflow.",
        description:
          "The structure is designed to stay manageable even if you add more work later.",
        steps: [
          {
            title: "Add a project",
            text: "Update the project array, or later connect a Wix CMS collection if you want dashboard editing.",
          },
          {
            title: "Link the repo",
            text: "Point the `linkUrl` field at a repository, the portfolio site, or a future project page.",
          },
          {
            title: "Publish the update",
            text: "The site is structured so content changes can stay small, fast, and easy to review.",
          },
        ],
      },
      cta: {
        kicker: "Ready for your real projects",
        title: "Everything is wired around your GitHub org.",
        description:
          "When you update the `pojects` collection, the homepage updates with the same content without touching the page code.",
        actions: {
          learnMore: "Learn more",
          openProjects: "Open projects",
        },
      },
    },
    about: {
      metadata: {
        title: "About",
        description:
          "A short explanation of the portfolio structure, the visual direction, and how project management works.",
      },
      hero: {
        eyebrow: "About",
        title: "A portfolio system built for calm updates.",
        description:
          "The visual direction leans into dark navy surfaces, blue accents, and glass-like panels so your work feels editorial without becoming heavy. The layout stays clean and reusable so you can update it as your projects evolve.",
        actions: {
          viewProjects: "View projects",
          githubOrg: "GitHub org",
          linkedin: "LinkedIn",
        },
      },
      whyItWorks: {
        kicker: "Why it works",
        title: "Focused on content, not clutter.",
        points: [
          "Global CSS carries the visual system so the site stays easy to maintain.",
          "Project cards are reusable, so adding more work is mostly CMS entry.",
          "The GitHub org and LinkedIn links are always visible for easy navigation.",
        ],
      },
      nextStep: {
        kicker: "Next step",
        title: "Add more projects directly in CMS.",
        description:
          "When you’re ready, you can add more items to the `pojects` collection and expand the site with richer case studies and live demos.",
      },
    },
    projects: {
      metadata: {
        title: "Projects",
        description:
          "All portfolio projects in one place, with GitHub org links and room for future CMS management.",
      },
      hero: {
        eyebrow: "Projects",
        title: "Your work, organized from the CMS collection.",
        description:
          "This page reads directly from the `pojects` collection, so the dashboard controls the project list and item pages.",
        actions: {
          browseGithubOrg: "Browse GitHub org",
          linkedin: "LinkedIn",
          backHome: "Back home",
        },
      },
      contentModel: {
        kicker: "Content model",
        title: "What each CMS entry holds",
        fields: ["Name", "Description", "Image", "GitHub link"],
      },
    },
    projectDetail: {
      metadata: {
        notFoundTitle: "Project not found",
        detailDescriptionSuffix:
          "project detail page with summary and GitHub link.",
        notFoundDescription: "Project not found.",
      },
      hero: {
        eyebrow: "Project detail",
        actions: {
          openGithub: "Open GitHub",
          backToProjects: "Back to projects",
        },
      },
      overview: {
        kicker: "Overview",
        title: "Project snapshot",
        fields: {
          name: "Name:",
          github: "GitHub:",
        },
      },
      aboutEntry: {
        kicker: "What it is",
        title: "About this entry",
        description:
          "This page is wired to a specific item from the `pojects` CMS collection. You can expand it later with richer case-study sections or more fields without changing the routing model.",
        sourceNote:
          "The list page and the item page now read from the same live source.",
      },
      notFound: {
        title: "Project not found",
        description:
          "The item id in the URL does not match any entry in the CMS collection.",
        action: "Back to projects",
      },
    },
  },
} as const;

export type SiteContent = typeof content;
