const API_URL = "http://localhost:5002/api/products";

export const getProducts = async () => {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Ошибка загрузки товаров");
    }

    return await response.json();
};


// 🔹 Добавить товар
export const addProduct = async (product: any) => {

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    });

    if (!response.ok) {
        throw new Error("Ошибка добавления товара");
    }

    return await response.json();
};


// 🔹 Удалить товар
export const deleteProduct = async (id: number) => {

    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Ошибка удаления товара");
    }
};