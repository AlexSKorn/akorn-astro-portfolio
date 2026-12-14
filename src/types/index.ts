export interface IMetaHead {
	title: string;
	description: string;
	ogImageUrl?: string;
}

export interface IHeroProps {
	name: string;
}

export interface IExperienceResume {
	/** Set false to omit from the 1-page resume (e.g. folded into earlyCareerSummary) */
	include?: boolean;
	/** Resume role title (defaults to text after " - " in `name`) */
	title?: string;
	/** Resume company name (defaults to text before " - " in `name`) */
	company?: string;
	/** Resume location (defaults to `location` with " (remote)" stripped) */
	location?: string;
	/** Resume date range (defaults to expanded `startDate` -- `endDate`) */
	dates?: string;
	/** Tighter resume bullets; falls back to `description` if omitted */
	bullets?: string[];
}

export interface IExperienceLinkedIn {
	/** LinkedIn role title (defaults to text after " - " in `name`) */
	title?: string;
	/** LinkedIn company name (defaults to text before " - " in `name`) */
	company?: string;
	/** LinkedIn location (defaults to `location`) */
	location?: string;
	/** Optional narrative intro paragraph above bullets on LinkedIn */
	summary?: string;
	/** Verbose LinkedIn bullets; falls back to portfolio `description` if omitted */
	bullets?: string[];
}

export interface IExperience {
	name: string;
	location: string;
	startDate: string;
	endDate: string;
	description: string[];
	skills?: string[];
	resume?: IExperienceResume;
	linkedin?: IExperienceLinkedIn;
}

export interface ILinkedInConfig {
	/** LinkedIn headline (220-character limit) */
	headline: string;
	/** Verbose LinkedIn About section (2,600-character limit) */
	about: string;
}

export interface IOpenSourceContribution {
	name: string;
	technologies: string[];
	bullets: string[];
	url?: string;
	showOnResume?: boolean;
}

export interface IResumeSkillItem {
	label: string;
	items: string[];
}

export interface IResumeConfig {
	fullName: string;
	headline: string;
	phone: string;
	location: string;
	earlyCareerSummary?: {
		title: string;
		dates: string;
		subtitle: string;
		location: string;
	};
	/** Each inner array renders on one line, separated by " | " when multiple groups share a line */
	skillLines: IResumeSkillItem[][];
}
export interface IExperiences {
	/** Section anchor id; the heading gets `${id}-title` */
	id: string;
	title: string;
	details: IExperience[];
	/** Show only the first N entries in full; the rest collapse into one-line summaries */
	detailedCount?: number;
}

export type TechCategory =
	| "Languages"
	| "Frameworks"
	| "Databases & Caching"
	| "Artificial Intelligence"
	| "Cloud & Infrastructure"
	| "Monitoring & CI/CD";

export interface ITechnology {
	name: string;
	category: TechCategory;
}

export interface ITechnologies {
	title: string;
	technologies: ITechnology[];
}
