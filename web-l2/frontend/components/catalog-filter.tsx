"use client"

import { useEffect, useState } from "react"
import { ProductCard } from "@/components/product-card"
import type { Product } from "@/types/product"

const API_URL = "http://localhost:8000/api/search.php"

export function CatalogFilter() {
  const [query, setQuery] = useState("")
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    const controller = new AbortController()

    const timeoutId = window.setTimeout(async () => {
      try {
        setIsLoading(true)
        setErrorMessage("")

        const searchParams = new URLSearchParams({
          q: query,
        })

        const response = await fetch(`${API_URL}?${searchParams.toString()}`, {
          method: "GET",
          signal: controller.signal,
          cache: "no-store",
        })

        if (!response.ok) {
          throw new Error("Не удалось получить список товаров")
        }

        const data: Product[] = await response.json()
        setProducts(data)
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return
        }

        setProducts([])
        setErrorMessage("Ошибка при загрузке товаров")
      } finally {
        setIsLoading(false)
      }
    }, 300)

    return () => {
      controller.abort()
      window.clearTimeout(timeoutId)
    }
  }, [query])

  return (
    <div className="space-y-4">
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Поиск по каталогу..."
        aria-label="Поиск по каталогу"
        className="w-full rounded-md border bg-background px-3 py-2 outline-none"
      />

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Загрузка...</p>
      ) : null}

      {errorMessage ? (
        <p className="text-sm text-red-500">{errorMessage}</p>
      ) : null}

      {!isLoading && !errorMessage && products.length === 0 ? (
        <p className="text-sm text-muted-foreground">Ничего не найдено</p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  )
}