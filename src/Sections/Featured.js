import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons"

const products = [
	{
		title: "Kepler",
		url: "https://keplermath.com",
		domain: "keplermath.com",
		tagline: "Adaptive math learning for AMC 8/10/12, AIME, and courses from Prealgebra through Calculus II",
		img: require("../assets/image/kepler.png"),
		points: [
			"About 12,500 original problems across 444 skills and 152 lessons, used by my own tutoring students",
			"A Rasch (IRT) model estimates each student's level, picks problems they should solve about 70% of the time, and predicts AMC scores",
			"A skill counts as mastered only after 3+ problems are solved without hints on 2+ days, then comes back for spaced review",
			"Every deploy checks each problem against about 4,000 outside problems for originality and verifies each answer by computation",
		],
		stack: ["TypeScript", "React", "Node.js", "Express", "SQLite", "Docker"],
	},
	{
		title: "Tsumego Dojo",
		url: "https://tsumegodojo.com",
		domain: "tsumegodojo.com",
		tagline: "Go life-and-death puzzles that show you why a move fails, not just that it is wrong",
		img: require("../assets/image/tsumego-dojo.png"),
		points: [
			"Every wrong first move gets a refutation, from answer trees generated offline",
			"Answers are checked by KataGo, about 280 problems are fully proven by an exact solver I wrote, and disagreements go to human review",
			"Engine replies are cached and likely next moves prefetched, so the live opponent stays fast on a CPU-only server",
			"Accounts, OAuth and guest play",
		],
		stack: ["Python", "FastAPI", "SQLite", "SVG", "KataGo", "Docker"],
	},
]

const Featured = () => {
	return (
		<section id="featured" className="sections">
			<div className="main-container">
				<div className="slight-expand-on-hover">
					<h3 className="text-center mt-4">What I'm Building</h3>
				</div>
				<p className="featured-lead text-center">
					Two learning products I designed, built and run on my own.
				</p>
				<div className="featured-grid">
					{products.map((p) => (
						<article className="featured-card" key={p.title}>
							<a href={p.url} target="_blank" rel="noreferrer" className="featured-shot">
								<img src={p.img} alt={`Screenshot of ${p.title}`} />
							</a>
							<div className="featured-body">
								<h3 className="featured-title">
									<a href={p.url} target="_blank" rel="noreferrer">{p.title}</a>
								</h3>
								<p className="featured-tagline">{p.tagline}</p>
								<ul className="featured-points">
									{p.points.map((pt) => <li key={pt}>{pt}</li>)}
								</ul>
								<ul className="featured-stack" aria-label={`${p.title} tech stack`}>
									{p.stack.map((s) => <li key={s}>{s}</li>)}
								</ul>
								<a className="project-btn featured-btn" href={p.url} target="_blank" rel="noreferrer">
									<FontAwesomeIcon icon={faArrowUpRightFromSquare} className="me-2" />
									Visit {p.domain}
								</a>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	)
}

export default Featured
