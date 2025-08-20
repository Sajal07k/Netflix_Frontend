import Navbar from "./components/Navbar"
import Questions from "./components/Questions"
import Reasons from "./components/Reasons"
import Trends from "./components/Trends"
import Subscription from "./components/Subscription"
import Footer from "./components/Footer"

function App() {
  
  return (
    <div className="bg-black px-30 text-white">
      <Navbar />
      <Trends />
      <Reasons />
      <Questions />
      <Subscription />
      <Footer />
    </div>
  )
}

export default App
