

import {carsService} from "@/app/services/cars.servise";

import {redirect} from "next/navigation";

    export default function Page() {
        async function handleCreate(formData: FormData) {
            "use server"
            const brand = formData.get("brand") as string;
            const price = Number(formData.get("price")) ;
            const year = Number(formData.get("year"));
            console.log({brand, price, year})
            await carsService.create({ brand, price, year});
            redirect("/cars");
        }




    return (
        <>
        <h1>Додати авто</h1>
        <form action={handleCreate}>
            <input
                placeholder="Модель"
                name="brand"
                type="text"
                required
                />
            <input
                placeholder="Ціна"
                name="price"
                type="number"
                required
            />
            <input
                placeholder="Рік"
                name="year"
                type="number"
                required
            />
            <button type="submit">Додати</button>
        </form>
        </>
    )
    };