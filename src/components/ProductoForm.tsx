import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} from "../services/productoService";
import type { Producto } from "../types/producto";

function ProductoForm() {
  const [productos, setProductos] = useState<Producto[]>([]);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const [idEditar, setIdEditar] = useState<number | null>(null);

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      const data = await obtenerProductos();
      setProductos(data);
    } catch (error) {
      console.error(error);
      toast.error("Error al cargar productos");
    }
  };

  const guardarProducto = async () => {
    if (
      !title.trim() ||
      !price.trim() ||
      !description.trim()
    ) {
      toast.error("Todos los campos son obligatorios");
      return;
    }

    try {
      if (idEditar !== null) {
        await actualizarProducto(idEditar, {
          title,
          price: Number(price),
          description,
        });

        toast.success("Producto actualizado correctamente");

        setIdEditar(null);
      } else {
        await crearProducto({
          title,
          price: Number(price),
          description,
        });

        toast.success("Producto creado correctamente");
      }

      setTitle("");
      setPrice("");
      setDescription("");

      cargarProductos();
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar producto");
    }
  };

  const editarProducto = (producto: Producto) => {
    setTitle(producto.title);
    setPrice(producto.price.toString());
    setDescription(producto.description);

    setIdEditar(producto.id);
  };

  const borrarProducto = async (id: number) => {
    try {
      await eliminarProducto(id);

      toast.success("Producto eliminado correctamente");

      cargarProductos();
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar producto");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Gestión de Productos
      </h1>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-bold mb-4">
          {idEditar !== null
            ? "Editar Producto"
            : "Registrar Producto"}
        </h2>

        <div className="space-y-3">
          <input
            type="text"
            placeholder="Nombre del producto"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="number"
            placeholder="Precio"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            placeholder="Descripción"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <button
            onClick={guardarProducto}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg"
          >
            {idEditar !== null
              ? "Actualizar Producto"
              : "Guardar Producto"}
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {productos.map((producto) => (
          <div
            key={producto.id}
            className="border p-4 rounded-lg shadow"
          >
            <h2 className="font-bold text-lg">
              {producto.title}
            </h2>

            <p>{producto.description}</p>

            <p className="font-semibold">
              L. {producto.price}
            </p>

            <div className="mt-3 flex gap-2">
              <button
                onClick={() =>
                  editarProducto(producto)
                }
                className="bg-yellow-500 text-white px-3 py-1 rounded-lg"
              >
                Editar
              </button>

              <button
                onClick={() =>
                  borrarProducto(producto.id)
                }
                className="bg-red-500 text-white px-3 py-1 rounded-lg"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductoForm;