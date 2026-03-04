import logo from "../assets/logo.webp"
const Home = () => {
  return (
    <div className="">
      <nav className="flex gap-4">
      <img className="w-10 h-5" src={logo} alt="Logo" />
      <button className="">
        Available
      </button>
      </nav>
    </div>
  )
}

export default Home
