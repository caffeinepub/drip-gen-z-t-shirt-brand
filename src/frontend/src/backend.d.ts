import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Cart = Array<bigint>;
export interface Product {
    originalPrice: bigint;
    name: string;
    tags: Array<string>;
    description: string;
    sizes: Array<string>;
    category: string;
    badge: string;
    rating: bigint;
    price: bigint;
    reviewCount: bigint;
}
export interface backendInterface {
    addToCart(user: Principal, productId: bigint): Promise<void>;
    clearCart(user: Principal): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getCart(user: Principal): Promise<Cart>;
    getProductsByBadge(badge: string): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    removeFromCart(user: Principal, productId: bigint): Promise<void>;
    searchProductsByName(searchTerm: string): Promise<Array<Product>>;
    subscribe(email: string): Promise<void>;
}
