import React from "react"
import parse from 'html-react-parser';
import { Row, Col } from "react-bootstrap"

const More = () => {
	const experience = [
		{ company: "Art of Problem Solving", role: "Math Instructor", dates: "2025 – present" },
		{ company: "IXL Learning (Rosetta Stone)", role: "Software Engineer", dates: "2024" },
		{ company: "Meta", role: "Software Engineer, Business Privacy Engineering", dates: "2022 – 2023" },
		{ company: "IXL Learning (Vocabulary.com)", role: "Software Engineer", dates: "2020 – 2022" },
		{ company: "Johnson & Johnson", role: "Software Engineer", dates: "2019 – 2020" },
	]

	const facts = [
		`I can ride a unicycle`,
		`I am a licensed paraglider`,
		`I am a licensed skydiver with close to 200 skydives`,
		`I have 2 cream-colored Shiba Inus named Marco and Indra`,
		`I grew up working at <a target="_blank" rel="noreferrer" href="http://www.benichopsticks.us/">my family restaurant</a>`
	]

	const skills = ["TypeScript / JavaScript", "React / Next.js", "Node.js / Express", "Python / FastAPI", "Java", "SQL (PostgreSQL, SQLite)", "Docker", "Stripe", "Claude / OpenAI APIs", "Git / GitHub Actions"]

	const coursework = [{ title: "Linear Algebra" }, { title: "Automata, Computability, & Complexity" }, { title: "Probability & Random Variables" }, { title: "Intro to Machine Learning" }, { title: "Design & Analysis of Algorithms" }, { title: "Computation Structures" }, { title: "Real Analysis" }, { title: "Advances in Computer Vision" }, { title: "Elements of Software Construction" }, { title: "Discrete Mathematics" }];


	return (
		<section id="more" className="sections">
			<div className="main-container">
				<div className="about-wrapper">
					<div className="about-me">
						<div className="slight-expand-on-hover">
							<h4>About</h4>
						</div>
						<div >
							<p>
								I build learning software and teach competition math. My current projects are <a target="_blank" rel="noreferrer" href="https://keplermath.com">Kepler</a>, an adaptive math platform my students use, and <a target="_blank" rel="noreferrer" href="https://tsumegodojo.com">Tsumego Dojo</a>, a Go puzzle trainer.
							</p>
							<br/>
						</div>

						<div id="certs" className="facts p-2">
							<ul className="list-style-none">
								<li><a target="_blank" rel="noreferrer" href="https://github.com/sirDevelop">My GitHub</a></li>
								{/* <li><Link to="/digital_art">Digital Artwork</Link> / <Link to="/generative_art">Generative Artwork</Link></li> */}
								<li className="text-bold mt-2">Experience</li>
								<ul>
									{experience.map((job, i) => {
										return <li className="my-1" key={i}>
											<span className="text-bold">{job.company}</span>, {job.role} <span style={{ whiteSpace: "nowrap" }}>({job.dates})</span>
										</li>
									})}
								</ul>
							</ul>
						</div>
<hr/>

						<div className="slight-expand-on-hover mb-3">
							<h4>Facts About Me</h4>
						</div>
						<div id="facts" className="facts p-2 pe-5">
							<ul className="list-style-none">
								{facts.map((fact, i) => {
									return (
										<li key={i} className={`${i !== facts.length - 1 ? "border-bottom" : ""} border-dark py-1 border-2 text-shadow`}>
											{parse(fact)}
										</li>
									)
								})}
							</ul>
						</div>
					</div>

					<div>

						<div className="slight-expand-on-hover mb-3">
							<h4>Relevant Coursework</h4>
						</div>
						<div id="courses" className="facts p-2 pe-5">
							<Row>
								<Col sm={6}>
									<ul className="list-style-none">
										{coursework.slice(0, Math.ceil(coursework.length / 2)).map((course, i, allOfElements) => {
											return (
												<li key={i} className={`${i !== allOfElements.length - 1 ? "border-bottom" : ""} border-dark py-1 border-2 text-shadow `}>
													{course.title}
												</li>
											)
										})}
									</ul>
								</Col>
								<Col sm={6}>
									<ul className="list-style-none">
										{coursework.slice(Math.ceil(coursework.length / 2)).map((course, i, allOfElements) => {
											return (
												<li key={i} className={`${i !== allOfElements.length - 1 ? "border-bottom" : ""} border-dark py-1 border-2 text-shadow`}>
													{course.title}
												</li>
											)
										})}
									</ul>
								</Col>
							</Row>

						</div>
						<hr />
						<div className="slight-expand-on-hover">
							<h4>Qualifications</h4>
						</div>
						<div className="text-bold">
							<p>
								<a
									target="_blank"
									rel="noreferrer"
									href={require("../assets/resume.pdf")}
								>
									Resume (PDF)
								</a>
							</p>
						</div>
						<div id="courses" className="d-block facts p-2 pe-5">
							<Row>
								<Col sm={6}>
									<ul className="my-2 list-style-none">
										{skills.slice(0, Math.ceil(skills.length / 2)).map((skill, i) => {
											return <li key={i} className="text-bold pb-1">{skill}</li>
										})}
									</ul>
								</Col>
								<Col sm={6}>
									<ul className="mt-2 list-style-none">
										{skills.slice(Math.ceil(skills.length / 2)).map((skill, i) => {
											return <li key={i} className="text-bold pb-1">{skill}</li>
										})}
									</ul>
								</Col>
							</Row>
						</div>
					</div>

				</div>
			</div>
		</section >
	)
}

export default More
