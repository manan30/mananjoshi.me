/* eslint-disable @typescript-eslint/no-var-requires */

const defaultTheme = require("tailwindcss/defaultTheme");

const semanticColor = (variable) => `rgb(var(${variable}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */

module.exports = {
	content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
	theme: {
		extend: {
			colors: {
				accent: {
					DEFAULT: semanticColor("--color-accent"),
					hover: semanticColor("--color-accent-hover"),
					label: semanticColor("--color-accent-label"),
					link: semanticColor("--color-accent-link"),
					"link-hover": semanticColor("--color-accent-link-hover"),
					wash: semanticColor("--color-accent-wash"),
				},
				body: {
					DEFAULT: semanticColor("--color-body"),
					strong: semanticColor("--color-body-strong"),
				},
				canvas: semanticColor("--color-canvas"),
				focus: semanticColor("--color-focus"),
				ink: semanticColor("--color-ink"),
				line: semanticColor("--color-line"),
				muted: semanticColor("--color-muted"),
				"on-accent": semanticColor("--color-on-accent"),
				"on-writing": semanticColor("--color-on-writing"),
				overlay: semanticColor("--color-overlay"),
				subtle: semanticColor("--color-subtle"),
				surface: {
					DEFAULT: semanticColor("--color-surface"),
					raised: semanticColor("--color-surface-raised"),
				},
				writing: {
					DEFAULT: semanticColor("--color-writing"),
					muted: semanticColor("--color-writing-muted"),
				},
			},
			fontFamily: {
				display: ["Rubik Variable", ...defaultTheme.fontFamily.sans],
				sans: ["Rubik Variable", ...defaultTheme.fontFamily.sans],
			},
			maxWidth: {
				reading: "72ch",
			},
		},
	},
	plugins: [
		require("@tailwindcss/line-clamp"),
		require("@tailwindcss/typography"),
	],
};
