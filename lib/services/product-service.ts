import { db, storage } from "@/lib/firebase";
import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    updateDoc,
    serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
    barcode: string;
    imageUrl?: string;
    createdAt: any;
}

const COLLECTION_NAME = "products";

export const ProductService = {
    async getProducts(): Promise<Product[]> {
        const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
        return querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as Product[];
    },

    async createProduct(product: Omit<Product, "id" | "createdAt">) {
        await addDoc(collection(db, COLLECTION_NAME), {
            ...product,
            createdAt: serverTimestamp(),
        });
    },

    async updateProduct(id: string, updates: Partial<Product>) {
        await updateDoc(doc(db, COLLECTION_NAME, id), updates);
    },

    async deleteProduct(id: string) {
        await deleteDoc(doc(db, COLLECTION_NAME, id));
    },

    async uploadImage(file: File): Promise<string> {
        const storageRef = ref(storage, `products/${Date.now()}_${file.name}`);
        const snapshot = await uploadBytes(storageRef, file);
        return await getDownloadURL(snapshot.ref);
    },
};
