import Preloader from "./Components/Preloader"
import { Routes, Route } from "react-router-dom"
import { lazy, Suspense, useState } from 'react'

// check when its fully loaded, works with Suspense
// lazy loading - shows you preloader until the website is fully loaded
// lazy and suspense work together
const delay = 1500
const MainComponent = lazy(() => {
	return new Promise(resolve => {
		setTimeout(() => resolve(import("./Components/useMain")), delay);
	});
});
const Intro = lazy(() => import('./Sections/Intro'))
const Featured = lazy(() => import('./Sections/Featured'))
const More = lazy(() => import('./Sections/More'))
// const Music = lazy(() => import('./Sections/Music')) // Temporarily disabled
const PastProjects = lazy(() => import('./Sections/PastProjects'))
const Contact = lazy(() => import('./Sections/Contact'))
const DigitalArt = lazy(() => import('./Sections/DigitalArt'))
// const GenerativeArt = lazy(() => import('./Sections/GenerativeArt')) // Temporarily disabled for performance
const Footer = lazy(() => import('./Sections/Footer'))

const App = () => {
	const [preloaderStage, setPreloaderStage] = useState(0)
	const removeTheQuote = () => {
		setTimeout(() => {
			setPreloaderStage(1)
		}, delay)
		return <></>
	}

	return (
		<>
			{/* when you change the page, this part shows */}
			<Suspense fallback={<Preloader preloaderStage={preloaderStage} />}>
				{removeTheQuote()}
				{/* when you refresh the page both preloaders stage 0 and 1 are shown */}
				<MainComponent>
					<Routes>
						<Route
							path="/"
							element={
								<>
									<Intro />
									<Featured />
									<More />
									{/* <Music /> */} {/* Temporarily disabled */}
									<PastProjects />
									<Contact />
								</>
							}
						/>
						<Route
							path="/digital_art"
							element={
								<>
									<DigitalArt />
								</>
							}
						/>
						{/* <Route
							path="/generative_art"
							element={
								<>
									<GenerativeArt />
									<Contact />
								</>
							}
						/> */}
						<Route
							path="/contact"
							element={
								<>
									<Intro />
									<Contact />
								</>
							}
						/>
					</Routes>
					<Footer />
				</MainComponent>
			</Suspense>
		</>
	)
}

export default App
