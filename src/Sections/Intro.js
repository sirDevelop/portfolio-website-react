import React from "react"
import Dots from "../Components/Dots"
import Navigation from "../Components/Navigation"
import Slider from "../Components/Slider"
// import PersonalizeTheme from "../Components/PersonalizeTheme" // Removed theme selector
import LinkedIn from "../assets/image/linkedin.svg"

const Intro = () => {
	return (
		<section id="intro" className="sections">
			<div className="main-container intro">
				<div className="greeting-wrapper">
					<div className="slight-expand-on-hover">
						<h1>Cheng Wang</h1>
					</div>
				</div>
				<div className="intro-wrapper bg1">
					<div className="nav-wrapper border border-secondary border-bottom-0">
						<Dots />
						<Navigation />
					</div>
					<div className="left-column">
						<Slider />
						{/* <PersonalizeTheme /> */} {/* Removed theme selector */}
					</div>
					<div className="right-column d-none d-md-block">
						<div id="preview-shadow">
							<div id="preview">
								<div id="corner-tl" className="corner" />
								<div id="corner-tr" className="corner" />
								<div className="bio-div">
									<div className="slight-expand-on-hover">
										<h3 className="my-4">Introduction</h3>
									</div>
									<div className="linkedin">
										<a
											target="_blank"
											rel="noreferrer"
											href="https://www.linkedin.com/in/cwcw11/"
										>
											<img
												src={LinkedIn}
												alt="LinkedIn"
												height="40px"
												width="40px"
											/>
										</a>
									</div>
								</div>
								<div className="text-bold">
<ul className="intro-list">
										<li>Software engineer and math teacher</li>
										<li>3.5 years at Meta, IXL Learning and Johnson &amp; Johnson</li>
										<li>Teaching contest math at Art of Problem Solving and tutoring USACO on my own</li>
										<li>Building <a href="https://keplermath.com" target="_blank" rel="noreferrer">Kepler</a> and <a href="https://tsumegodojo.com" target="_blank" rel="noreferrer">Tsumego Dojo</a></li>
										<li>MIT 2018, Computer Science with a minor in Math</li>
									</ul>
								</div>
								<div id="corner-bl" className="corner" />
								<div id="corner-br" className="corner" />
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Intro
