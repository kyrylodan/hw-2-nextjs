
import Link from "next/link";
import {carsService} from "@/app/services/cars.servise";

export default async function CarsPage() {
    const cars = await carsService.getAll();


    return (
        <>
        <h1>Список авто</h1>
            <Link href={"/CreateCarPage"}>Додати авто</Link>
            <ul>
                {cars.map((car:any) => (
                    <li key={car.id}>
                        {car.brand} {car.price} {car.year}
                    </li>
                ))}
            </ul>
        </>
    )
}