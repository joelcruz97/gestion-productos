const API_URL = "https://api.escuelajs.co/api/v1/products";

export const obtenerProductos = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Error al obtener productos");
  }

  return response.json();
};

export const crearProducto = async (producto: {
  title: string;
  price: number;
  description: string;
}) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: producto.title,
      price: producto.price,
      description: producto.description,
      categoryId: 1,
      images: ["https://placehold.co/600x400"],
    }),
  });

  const data = await response.json();

  console.log("Respuesta API:", data);

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
};

export const actualizarProducto = async (
  id: number,
  producto: {
    title: string;
    price: number;
    description: string;
  }
) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: producto.title,
      price: producto.price,
      description: producto.description,
      categoryId: 1,
      images: ["https://placehold.co/600x400"],
    }),
  });

  const data = await response.json();

  console.log("Respuesta API:", data);

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
};

export const eliminarProducto = async (id: number) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(JSON.stringify(data));
  }

  return true;
};