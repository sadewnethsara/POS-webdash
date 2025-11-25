import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebase-admin";
import * as admin from 'firebase-admin';

export async function POST(request: Request) {
    try {
        const { name, email, password } = await request.json();

        if (!adminAuth || !adminDb) {
            return NextResponse.json(
                { error: "Server configuration error" },
                { status: 500 }
            );
        }

        if (!name || !email || !password) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // 1. Create User in Firebase Auth
        const userRecord = await adminAuth.createUser({
            email,
            password,
            displayName: name,
        });

        // 2. Set Custom Claims (Role)
        await adminAuth.setCustomUserClaims(userRecord.uid, { role: "cashier" });

        // 3. Create Document in Firestore
        await adminDb.collection("cashiers").doc(userRecord.uid).set({
            name,
            email,
            role: "cashier",
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        return NextResponse.json({ success: true, uid: userRecord.uid });
    } catch (error: any) {
        console.error("Error creating cashier:", error);
        return NextResponse.json(
            { error: error.message || "Internal Server Error" },
            { status: 500 }
        );
    }
}

export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json({ error: "Missing ID" }, { status: 400 });
        }

        // 1. Delete from Firebase Auth
        await adminAuth.deleteUser(id);

        // 2. Delete from Firestore
        await adminDb.collection("cashiers").doc(id).delete();

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("Error deleting cashier:", error);
        return NextResponse.json(
            { error: error.message || "Internal Server Error" },
            { status: 500 }
        );
    }
}
