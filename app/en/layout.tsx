import type { Metadata } from "next";
import { notFound } from "next/navigation";
import i18nConfig from "../i18nConfig";

import localFont from "next/font/local";
import "@/app/styles/main.scss";
import "@/app/styles/global.css";

const providenceSans = localFont({
	src: "../styles/fonts/Providence-Sans.otf",
});

export const metadata: Metadata = {
	title: "Portfolou",
	description: "Portfolio website of Louisa Chaduc",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>, params: { locale: string }) {
	if (!i18nConfig.locales.includes(params.locale)) {
		notFound();
	}

	return (
		<html lang="en">
			<body className={providenceSans.className}>{children}</body>
		</html>
	);
}
