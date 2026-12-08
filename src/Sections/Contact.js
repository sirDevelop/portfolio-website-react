const Contact = () => {
	return (
		<section id="contact" className="sections">
			<div className="main-container" id="about_section2">
				<h3 style={{ textAlign: "center" }}>
					<div className="slight-expand-on-hover my-4">
						Get In Touch
					</div>
				</h3>
				<div id="contact-form" style={{ textAlign: "center", padding: "20px 16px 60px" }}>
					<p style={{ color: "#ffffff", fontSize: "18px", marginBottom: "8px" }}>
						The best way to reach me is email:
					</p>
					<p style={{ fontSize: "18px", marginBottom: "28px" }}>
						<a href="mailto:cwaf17@gmail.com" style={{ color: "#ffd700" }}>cwaf17@gmail.com</a>
					</p>
					<div className="contact-links" style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
						<a href="https://www.linkedin.com/in/cwcw11/" target="_blank" rel="noreferrer">LinkedIn</a>
						<a href="https://github.com/sirDevelop" target="_blank" rel="noreferrer">GitHub</a>
						<a href={require("../assets/resume.pdf")} target="_blank" rel="noreferrer">Resume</a>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Contact
