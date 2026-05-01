import { useEffect, useState } from "react"
import Sidebar from "../components/Sidebar"
import { getProducts } from "../Services/productsApi"
import ProductsForYou from "../components/ProductsForYou"
import type { Product } from "../Type/TypeProduct.ts";

type Props = {
    token: string | null
}

export default function Home({ token }: Props) {

    const [products, setProducts] = useState<Product[]>([])

    const [filters, setFilters] = useState({
        search: "",
        minPrice: "",
        maxPrice: "",
        sortType: "default"
    });

    useEffect(() => {
        (async () => {
            try {
                const data = await getProducts()
                setProducts(data)
            } catch (error) {
                console.error(error)
            }
        })()
    }, [])

    const filtered = products.filter(p => {

        const name = p.name.toLowerCase()
        const price = p.price

        if (filters.search && !name.includes(filters.search.toLowerCase()))
            return false

        if (filters.minPrice && price < Number(filters.minPrice))
            return false

        if (filters.maxPrice && price > Number(filters.maxPrice))
            return false

        return true
    })

    const sorted = [...filtered].sort((a, b) => {

        if (filters.sortType === "price_asc")
            return a.price - b.price

        if (filters.sortType === "price_desc")
            return b.price - a.price

        return 0
    })

    return (
        <div className="layout">

            <Sidebar onFilterChange={setFilters} />

            <div className="content">

                <ProductsForYou products={sorted} token={token} />

            </div>

        </div>
    )
}