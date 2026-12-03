import { execFileSync } from "node:child_process";
import { mkdirSync, copyFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { info } from "../src/data/info.ts";
import type { IExperience, IOpenSourceContribution } from "../src/types/index.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");
const outDir = resolve(rootDir, "resume");
const texPath = resolve(outDir, "AlexKornResume.tex");
const previewPdfPath = resolve(outDir, "AlexKornResume.pdf");
const publicPdfPath = resolve(rootDir, "public/assets/AlexKornResume.pdf");

const MONTH_EXPANSIONS: Record<string, string> = {
	Jan: "January",
	Feb: "February",
	Mar: "March",
	Apr: "April",
	May: "May",
	Jun: "June",
	Jul: "July",
	Aug: "August",
	Sep: "September",
	Sept: "September",
	Oct: "October",
	Nov: "November",
	Dec: "December",
};

function escapeLatex(text: string): string {
	return text
		.replace(/\\/g, "\\textbackslash{}")
		.replace(/([&%$#_{}])/g, "\\$1")
		.replace(/~/g, "\\textasciitilde{}")
		.replace(/\^/g, "\\textasciicircum{}")
		.replace(/·/g, "$\\cdot$");
}

function expandDatePart(part: string): string {
	const trimmed = part.trim();
	if (trimmed === "Current" || trimmed === "Present") return "Present";
	const [month, ...rest] = trimmed.split(" ");
	const fullMonth = MONTH_EXPANSIONS[month];
	return fullMonth ? [fullMonth, ...rest].join(" ") : trimmed;
}

function formatResumeDates(exp: IExperience): string {
	if (exp.resume?.dates) return exp.resume.dates;
	if (!exp.startDate) return "";
	return `${expandDatePart(exp.startDate)} -- ${expandDatePart(exp.endDate)}`;
}

function splitRoleName(name: string): { company: string; title: string } {
	const sep = name.indexOf(" - ");
	if (sep === -1) return { company: name, title: "" };
	return {
		company: name.slice(0, sep).trim(),
		title: name.slice(sep + 3).trim(),
	};
}

function stripRemote(location: string): string {
	return location.replace(/\s*\(remote\)\s*/i, "").trim();
}

function renderExperienceSection(): string {
	const experienceList: readonly IExperience[] = info.experience;
	const entries = experienceList.filter((exp) => exp.resume?.include !== false);
	const blocks: string[] = [];

	for (const exp of entries) {
		const parsed = splitRoleName(exp.name);
		const title = escapeLatex(exp.resume?.title ?? parsed.title);
		const company = escapeLatex(exp.resume?.company ?? parsed.company);
		const location = escapeLatex(exp.resume?.location ?? stripRemote(exp.location));
		const dates = escapeLatex(formatResumeDates(exp));
		const rawBullets =
			exp.resume?.bullets ??
			exp.description.map((line) => line.replace(/^-\s*/, "").trim());

		const bulletLines = rawBullets
			.map((bullet) => `        \\resumeItem{${escapeLatex(bullet)}}`)
			.join("\n");

		blocks.push(
			[
				"    \\resumeSubheading",
				`      {${title}}{${dates}}`,
				`      {${company}}{${location}}`,
				"      \\resumeItemListStart",
				bulletLines,
				"      \\resumeItemListEnd",
			].join("\n"),
		);
	}

	if (info.resume.earlyCareerSummary) {
		const early = info.resume.earlyCareerSummary;
		blocks.push(
			[
				"    \\resumeSubheading",
				`      {${escapeLatex(early.title)}}{${escapeLatex(early.dates)}}`,
				`      {${escapeLatex(early.subtitle)}}{${escapeLatex(early.location)}}`,
			].join("\n"),
		);
	}

	return [
		"%-----------EXPERIENCE-----------",
		"\\section{Experience}",
		"  \\resumeSubHeadingListStart",
		"",
		blocks.join("\n\n"),
		"",
		"  \\resumeSubHeadingListEnd",
	].join("\n");
}

function renderSkillsSection(): string {
	const lines = info.resume.skillLines.map((groupList) => {
		const renderedGroups = groupList.map(
			(group) =>
				`\\textbf{${escapeLatex(group.label)}}{: ${escapeLatex(group.items.join(", "))}}`,
		);
		return `     ${renderedGroups.join(" $|$ ")}`;
	});

	return [
		"%-----------TECHNICAL SKILLS-----------",
		"\\section{Technical Skills}",
		" \\begin{itemize}[leftmargin=0.15in, label={}]",
		"    \\small{\\item{",
		lines.join(" \\\\\n"),
		"    }}",
		" \\end{itemize}",
	].join("\n");
}

function renderOpenSourceSection(): string {
	const openSourceList: readonly IOpenSourceContribution[] = info.openSource;
	const items = openSourceList.filter((item) => item.showOnResume !== false);
	if (items.length === 0) return "";

	const blocks = items.map((item) => {
		const heading = `\\textbf{${escapeLatex(item.name)}} $|$ \\emph{${escapeLatex(item.technologies.join(", "))}}`;
		const bullets = item.bullets
			.map((bullet) => `            \\resumeItem{${escapeLatex(bullet)}}`)
			.join("\n");

		return [
			"      \\resumeProjectHeading",
			`          {${heading}}{}`,
			"          \\resumeItemListStart",
			bullets,
			"          \\resumeItemListEnd",
		].join("\n");
	});

	return [
		"%-----------OPEN SOURCE CONTRIBUTIONS-----------",
		"\\section{Open Source Contributions}",
		"    \\resumeSubHeadingListStart",
		blocks.join("\n\n"),
		"    \\resumeSubHeadingListEnd",
	].join("\n");
}

function renderEducationSection(): string {
	const educationList: readonly IExperience[] = info.education;
	const entries = educationList.filter((edu) => edu.resume?.include !== false);
	const blocks = entries.map((edu) => {
		const school = escapeLatex(edu.resume?.company ?? edu.name);
		const location = escapeLatex(edu.resume?.location ?? edu.location);
		const degree = escapeLatex(edu.resume?.title ?? edu.description[0] ?? "");
		const dates = escapeLatex(formatResumeDates(edu));

		return [
			"    \\resumeSubheading",
			`      {${school}}{${location}}`,
			`      {${degree}}{${dates}}`,
		].join("\n");
	});

	return [
		"%-----------EDUCATION-----------",
		"\\section{Education}",
		"  \\resumeSubHeadingListStart",
		blocks.join("\n\n"),
		"  \\resumeSubHeadingListEnd",
	].join("\n");
}

function generateLatex(): string {
	const { resume, socialMedia, baseUrl } = info;
	const portfolioUrl = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;

	const sections = [
		renderExperienceSection(),
		renderSkillsSection(),
		renderOpenSourceSection(),
		renderEducationSection(),
	].filter(Boolean);

	return `%-------------------------
% Auto-generated from src/data/info.ts by scripts/generate-resume.mts
% Do not edit manually; update src/data/info.ts and re-run npm run resume:preview
% Based off of: https://github.com/sb2nov/resume
%------------------------

\\documentclass[letterpaper,11pt]{article}

\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{fancyhdr}
\\usepackage[english]{babel}
\\usepackage{tabularx}
\\ifdefined\\pdfgentounicode
  \\input{glyphtounicode}
  \\pdfgentounicode=1
\\fi

\\pagestyle{fancy}
\\fancyhf{}
\\fancyfoot{}
\\renewcommand{\\headrulewidth}{0pt}
\\renewcommand{\\footrulewidth}{0pt}

% Adjust margins
\\addtolength{\\oddsidemargin}{-0.5in}
\\addtolength{\\evensidemargin}{-0.5in}
\\addtolength{\\textwidth}{1in}
\\addtolength{\\topmargin}{-.5in}
\\addtolength{\\textheight}{1.0in}

\\urlstyle{same}

\\raggedbottom
\\raggedright
\\setlength{\\tabcolsep}{0in}

% Sections formatting
\\titleformat{\\section}{
  \\vspace{-4pt}\\scshape\\raggedright\\large
}{}{0em}{}[\\color{black}\\titlerule \\vspace{-5pt}]

%-------------------------
% Custom commands
\\newcommand{\\resumeItem}[1]{
  \\item\\small{
    {#1 \\vspace{-2pt}}
  }
}

\\newcommand{\\resumeSubheading}[4]{
  \\vspace{-2pt}\\item
    \\begin{tabular*}{0.97\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
      \\textbf{#1} & #2 \\\\
      \\textit{\\small#3} & \\textit{\\small #4} \\\\
    \\end{tabular*}\\vspace{-7pt}
}

\\newcommand{\\resumeProjectHeading}[2]{
    \\item
    \\begin{tabular*}{0.97\\textwidth}{l@{\\extracolsep{\\fill}}r}
      \\small#1 & #2 \\\\
    \\end{tabular*}\\vspace{-7pt}
}

\\renewcommand\\labelitemii{$\\vcenter{\\hbox{\\tiny$\\bullet$}}$}

\\newcommand{\\resumeSubHeadingListStart}{\\begin{itemize}[leftmargin=0.15in, label={}]}
\\newcommand{\\resumeSubHeadingListEnd}{\\end{itemize}}
\\newcommand{\\resumeItemListStart}{\\begin{itemize}}
\\newcommand{\\resumeItemListEnd}{\\end{itemize}\\vspace{-5pt}}

%-------------------------------------------
%%%%%%  RESUME STARTS HERE  %%%%%%%%%%%%%%%%%%%%%%%%%%%%

\\begin{document}

%----------HEADING----------
\\begin{center}
    \\textbf{\\Huge \\scshape ${escapeLatex(resume.fullName)}} \\\\ \\vspace{2pt}
    \\small ${escapeLatex(resume.headline)} \\\\ \\vspace{2pt}
    \\small ${escapeLatex(resume.phone)} $|$
    \\small ${escapeLatex(resume.location)} $|$
    \\href{mailto:${socialMedia.email}}{\\underline{${escapeLatex(socialMedia.email)}}} $|$
    \\href{${socialMedia.linkedin}}{\\underline{LinkedIn}} $|$
    \\href{${socialMedia.github}}{\\underline{GitHub}} $|$
    \\href{${portfolioUrl}}{\\underline{Portfolio}}
\\end{center}

${sections.join("\n\n")}

\\end{document}
`;
}

function main() {
	const args = new Set(process.argv.slice(2));
	const shouldCompile = args.has("--compile") || args.has("--publish");
	const shouldPublish = args.has("--publish");

	mkdirSync(outDir, { recursive: true });
	const latex = generateLatex();
	writeFileSync(texPath, latex, "utf8");
	console.log(`Generated ${texPath}`);

	if (!shouldCompile) return;

	execFileSync("tectonic", ["-X", "compile", texPath, "--outdir", outDir], {
		stdio: "inherit",
	});
	console.log(`Compiled ${previewPdfPath}`);

	if (shouldPublish) {
		copyFileSync(previewPdfPath, publicPdfPath);
		console.log(`Published ${publicPdfPath}`);
	}
}

main();
