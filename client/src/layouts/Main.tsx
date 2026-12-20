import { Outlet } from "react-router-dom"
import Navbar from "../common/Navbar"
import Footer from "../common/Footer"
import { Bounce, ToastContainer } from 'react-toastify'

function Main() {
  return (
    <section>
        <ToastContainer
          position="bottom-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
        <Navbar />
        <main className="max-w-7xl mx-auto">
            <Outlet />
        </main>
        <Footer />
    </section>
  )
}

export default Main