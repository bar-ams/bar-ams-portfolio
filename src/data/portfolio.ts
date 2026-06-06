export const site = {
	name: "Bar Amsalem",
	tagline: "Glassy portfolio surfaces for projects, repos, and case studies.",
	description:
		"Portfolio site for managing projects, showcasing GitHub work, and keeping everything easy to update.",
	githubOrgUrl: "https://github.com/orgs/bar-ams/repositories",
	linkedinUrl: "https://www.linkedin.com/in/bar-amalem-082683144/",
	brandImage: "/logo.png",
};

export const navLinks = [
	{ href: "/", label: "Home" },
	{ href: "/projects/", label: "Projects" },
	{ href: "/about/", label: "About" },
	{ href: site.linkedinUrl, label: "LinkedIn" },
];

export const highlights = [
	{
		label: "Project slots",
		value: "Editable",
		description: "A clean structure for spotlighting your best builds and swapping them anytime.",
	},
	{
		label: "GitHub links",
		value: "Ready",
		description: "Each project can point to the org hub or a future repo URL with one field.",
	},
	{
		label: "Visual style",
		value: "Dark glass",
		description: "Blue-gray surfaces, soft borders, and layered depth for a modern portfolio feel.",
	},
];

export const processSteps = [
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
];
