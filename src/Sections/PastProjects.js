import { useState } from "react"
import { Card, Row, Col } from "react-bootstrap"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCode, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons"

const PastProjects = () => {
	const [pastProjects] = useState([
		{ category: "learn", title: "Kepler", text: "Adaptive math practice for AMC 8/10/12, AIME and subject books from Prealgebra through Calculus II: about 12,500 original problems, 444 skills and 152 lessons. It tracks mastery per skill with spaced review and picks the next problem at the right difficulty. My own tutoring students use it. TypeScript, React, Node.js.", img: require("../assets/image/kepler.png"), live: "https://keplermath.com" },
		{ category: "learn", title: "Tsumego Dojo", text: "Go life-and-death puzzles where every answer is checked by an exact search solver paired with the KataGo engine. Every wrong first move gets a refutation, so you see why a move fails. Python, FastAPI, SVG, Stripe.", img: require("../assets/image/tsumego-dojo.png"), live: "https://tsumegodojo.com" },
		{ category: "learn", title: "Blackjack Trainer", text: "Teaches basic strategy and card counting with an in-game coach that flags mistakes as they happen, an end-of-shoe review, and drills that explain each missed hand. React, Vite.", img: require("../assets/image/blackjack-trainer.png"), live: "https://sirdevelop.github.io/blackjack-trainer/", link: "https://github.com/sirDevelop/blackjack-trainer" },
		{ category: "other", title: "MouthWatering Deals", text: "Online store with Google OAuth login, a catalog filtered by category, Stripe checkout and order history. React, Node.js, MongoDB.", img: require("../assets/image/ecommerce-website.png"), link: "https://github.com/sirDevelop/ecommerce-web-app" },
		{ category: "other", title: "ToDo List App", text: "To-do lists with Google OAuth login, editing and saving tasks, and overdue tasks highlighted. React, Node.js, MongoDB.", img: require("../assets/image/todo-react-app.png"), link: "https://github.com/sirDevelop/todoListReact" },
		{ category: "other", title: "Musical Beat Maker", text: "Pick from 4 kicks, 4 snares and 4 hi-hats to build a beat, with tempo from 20 to 300 bpm. React.", img: require("../assets/image/beatmaker-project.png"), link: "https://github.com/sirDevelop/beat-maker" },
		{ category: "other", title: "Musical Beat Producer", text: "Sequence up to 16 drum pads into a track with the keyboard or mouse, with tempo up to 300 bpm. Angular.", img: require("../assets/image/producer-project.png"), link: "https://github.com/sirDevelop/producer" },
		{ category: "other", title: "London Housing Prices", text: "Housing prices across 32 London boroughs over two decades, cleaned and analyzed with visualizations and conclusions. Python, Pandas.", img: require("../assets/image/london-housing-analysis.png"), link: "https://github.com/sirDevelop/London-Housing-Data-Analysis" }
	])

	const [activeFilter, setActiveFilter] = useState("*")

	return (
		<section id="past_projects" className="sections">
			<div className="main-container text-center">
				<div className="slight-expand-on-hover">
					<h3 className="text-center mt-4">Projects</h3>
				</div>
				<div className="container my-4">
					<ul id="filters" className="nav nav-tabs">
						{[["*", "All Projects"], ["learn", "Learning Products"], ["other", "Earlier Projects"]].map(([key, label]) => (
							<li className="nav-item" key={key}>
								<button
									type="button"
									className={`nav-link ${activeFilter === key ? "active" : ""}`}
									aria-current={activeFilter === key ? "page" : undefined}
									onClick={() => setActiveFilter(key)}
								>
									{label}
								</button>
							</li>
						))}
					</ul>
				</div>
				<Row>
					{/* <div className="spinner-grow mx-auto" role="status">
						<span className="sr-only">Loading...</span>
					</div> */}
					{pastProjects.map((project, i) => {
						return (
							<Col sm={4} key={i} className={`pb-3 projects ${activeFilter !== project.category && activeFilter !== "*" ? "hidden-project" : ""}`} >
								<Card className="h-100 d-flex flex-column">
									<Card.Img variant="top" className="card-img-top" width="250px" height="250px" src={project.img} alt={`Screenshot of ${project.title}`} onClick={() => window.open(project.live || project.link, "_blank")} style={{ cursor: 'pointer' }} />
									<Card.Body className="d-flex flex-column">
										<Card.Title>{project.title}</Card.Title>

										<Card.Text className="flex-grow-1">
											{project.text}
										</Card.Text>
										<div className="d-flex justify-content-center flex-wrap gap-2 mt-auto pt-3">
											{project.live && <a className="project-btn" href={project.live} target="_blank" rel="noreferrer">
												<FontAwesomeIcon icon={faArrowUpRightFromSquare} className="me-2" />
												Visit Site
											</a>}
											{project.link && <a className="project-btn" href={project.link} target="_blank" rel="noreferrer">
												<FontAwesomeIcon icon={faCode} className="me-2" />
												View Code
											</a>}
										</div>
									</Card.Body>
								</Card>
								{/* <div onMouseEnter={(e) => {
									if (!project.isHovered) setPastProjects(pastProjects => { return [...pastProjects.filter((_, index) => i !== index).map((_) => { return { ..._, isHovered: false } }), { ...project, isHovered: true, flipDir: getHoverDirection(e) }] })
									// alert(i)
									// console.log(project.img);
								}} onMouseLeave={(e) => {
									setPastProjects(pastProjects => { return [...pastProjects.map((_) => { return { ..._, isHovered: false } })] })
								}} className={`flip-card ${project.isHovered ? "hovered" : ""}`} >
								</div> */}
							</Col>
						)
					})}
				</Row>
			</div>
		</section>
	)
}

export default PastProjects
