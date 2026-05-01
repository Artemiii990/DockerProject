import { useEffect, useState } from "react";
import "../styles/AdminPanel.css";

const AUTH_API = "http://localhost:5001";
const PRODUCT_API = "http://localhost:5002";
const ORDER_API = "http://localhost:5003";

export default function AdminPanel() {

    const [products, setProducts] = useState<any[]>([]);
    const [orders, setOrders] = useState([]);
    const [users, setUsers] = useState([]);

    const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
    const [activeTab, setActiveTab] = useState("products");

    // форма
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    const token = localStorage.getItem("token");

    // проверка админа
    useEffect(() => {
        const checkAdmin = async () => {
            if (!token) return setIsAdmin(false);

            const res = await fetch(`${AUTH_API}/api/Auth/checkadmin`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setIsAdmin(res.ok);
        };

        checkAdmin();
    }, [token]);

    // загрузка данных
    const loadData = async () => {
        const p = await fetch(`${PRODUCT_API}/api/products`).then(r => r.json());
        setProducts(p);

        const o = await fetch(`${ORDER_API}/api/orders/all`, {
            headers: { Authorization: `Bearer ${token}` }
        }).then(r => r.json());
        setOrders(o);

        const u = await fetch(`${AUTH_API}/api/Auth/users`, {
            headers: { Authorization: `Bearer ${token}` }
        }).then(r => r.json());
        setUsers(u);
    };

    useEffect(() => {
        if (isAdmin) loadData();
    }, [isAdmin]);

    // ДОБАВИТЬ ТОВАР
    const addProduct = async () => {

        await fetch(`${PRODUCT_API}/api/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                name,
                price: Number(price),
                imageUrl
            })
        });

        setName("");
        setPrice("");
        setImageUrl("");

        loadData();
    };

    // УДАЛИТЬ
    const deleteProduct = async (id: number) => {
        await fetch(`${PRODUCT_API}/api/products/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` }
        });

        loadData();
    };

    if (isAdmin === null) return <h2>Загрузка...</h2>;

    if (!isAdmin)
        return <div className="not-admin"> Нет доступа</div>;

    return (
        <div className="admin-container">

            <h1>Админ панель</h1>

            <div className="tabs">
                <button onClick={() => setActiveTab("products")}>Товары</button>
                <button onClick={() => setActiveTab("orders")}>Заказы</button>
                <button onClick={() => setActiveTab("users")}>Пользователи</button>
            </div>

            {/*  PRODUCTS */}
            {activeTab === "products" && (
                <>
                    <div className="form">
                        <input placeholder="Название" value={name} onChange={e => setName(e.target.value)} />
                        <input placeholder="Цена" value={price} onChange={e => setPrice(e.target.value)} />
                        <input placeholder="Image URL" value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
                        <button onClick={addProduct}>Добавить</button>
                    </div>

                    <div className="grid">
                        {products.map((p) => (
                            <div className="card" key={p.id}>

                                <img src={p.imageUrl} alt={p.name} />

                                <h3>{p.name}</h3>
                                <p>{p.price} грн</p>

                                <div className="actions">
                                    <button onClick={() => deleteProduct(p.id)}>Удалить</button>
                                </div>

                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* ORDERS */}
            {activeTab === "orders" && (
                <div className="grid">
                    {orders.map((o: any) => (
                        <div className="card" key={o.id}>
                            <h3>{o.productName}</h3>
                            <p>{o.status}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* USERS */}
            {activeTab === "users" && (
                <div className="grid">
                    {users.map((u: any) => (
                        <div className="card" key={u.id}>
                            <h3>{u.email}</h3>
                            <p>{u.userName}</p>
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}