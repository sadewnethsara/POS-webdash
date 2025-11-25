import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export interface Cashier {
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: any;
}

const COLLECTION_NAME = "cashiers";

export const CashierService = {
    async getCashiers(): Promise<Cashier[]> {
        const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
        return querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as Cashier[];
    },

    async createCashier(name: string, email: string, password?: string) {
        const response = await fetch("/api/cashiers", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || "Failed to create cashier");
        }
    },

    async deleteCashier(id: string) {
        const response = await fetch(`/api/cashiers?id=${id}`, {
            method: "DELETE",
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || "Failed to delete cashier");
        }
    },
};
