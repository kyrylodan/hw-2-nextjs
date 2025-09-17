"use client";
import {useRouter} from "next/navigation";
    import {useState} from "react";
import {carsService} from "@/app/services/cars.servise";

    export default function Page() {
        const [brand, setBrand] = useState("");
        const [price, setPrice] = useState("");
        const [year, setYear] = useState("");
        const router = useRouter();

        const handleSubmit = async (e: React.FormEvent) => {
            e.preventDefault();


       await carsService.create({model: brand, price: +price, year: +year});
            router.push("/cars");
    };
    return (
        <>
        <h1>Додати авто</h1>
        <form onSubmit={handleSubmit}>
            <input
                placeholder="Модель"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                required
                />
            <input
                placeholder="Ціна"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
            />
            <input
                placeholder="Рік"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                required
            />
            <button type="submit">Додати</button>
        </form>
        </>
    )
    };