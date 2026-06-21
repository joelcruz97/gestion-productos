import ProductoForm from "./components/ProductoForm";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <ProductoForm />
      <ToastContainer />
    </>
  );
}

export default App;