import type { Metadata } from "next";

import localFont from "next/font/local";
import "@/app/styles/main.scss";
import "@/app/styles/global.css";

const providenceSans = localFont({
	src: "./styles/fonts/Providence-Sans.otf",
});

export const metadata: Metadata = {
	title: "Portfolou",
	description: "Portfolio website of Louisa Chaduc",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<body className={providenceSans.className}>{children}</body>
		</html>
	);
}
