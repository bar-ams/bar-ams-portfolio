import { site } from "../../data/portfolio";

export default function AboutPage() {
	return (
		<>
			<section className="grid gap-6 lg:grid-cols-2">
				<div className="panel p-6 sm:p-8 lg:p-10">
					<p className="eyebrow">About</p>
					<h1 className="max-w-[12ch] text-5xl font-semibold leading-[0.95] text-white sm:text-6xl">
						A portfolio system built for calm updates.
					</h1>
					<p className="mt-4 text-sm leading-8 text-slate-300 sm:text-base">
						The visual direction leans into dark navy surfaces, blue accents, and glass-like panels
						so your work feels editorial without becoming heavy. The layout stays clean and reusable
						so you can update it as your projects evolve.
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<a className="btn-primary" href="/projects/">
							View projects
						</a>
						<a className="btn-secondary" href={site.githubOrgUrl} target="_blank" rel="noreferrer">
							GitHub org
						</a>
						<a className="btn-secondary" href={site.linkedinUrl} target="_blank" rel="noreferrer">
							LinkedIn
						</a>
					</div>
				</div>

				<div className="panel p-6 sm:p-8 lg:p-10">
					<p className="section-kicker">Why it works</p>
					<h2 className="section-title">Focused on content, not clutter.</h2>
					<ul className="prose-list mt-6">
						<li>Global CSS carries the visual system so the site stays easy to maintain.</li>
						<li>Project cards are reusable, so adding more work is mostly CMS entry.</li>
						<li>The GitHub org and LinkedIn links are always visible for easy navigation.</li>
					</ul>
				</div>
			</section>

			<section className="mt-16">
				<div className="panel p-6 sm:p-8 lg:p-10">
					<p className="section-kicker">Next step</p>
					<h2 className="section-title">Add more projects directly in CMS.</h2>
					<p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
						When you’re ready, you can add more items to the `pojects` collection and expand the
						site with richer case studies and live demos.
					</p>
				</div>
			</section>
		</>
	);
}
