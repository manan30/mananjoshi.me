export const links = (url: URL) => [
	{ text: "Home", href: "/", highlighted: url.pathname === "/" },
	{
		text: "Projects",
		href: "/projects",
		highlighted: url.pathname.includes("/projects"),
	},
	{
		text: "Articles",
		href: "/articles",
		highlighted: url.pathname.includes("/articles"),
	},
	{
		text: "Journey",
		href: "/journey",
		highlighted: url.pathname.includes("/journey"),
	},
	{
		text: "Resume",
		href: "/resume.pdf",
	},
];
