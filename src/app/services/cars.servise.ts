export const carsService = {
    getAll: async () => {
        const res = await fetch('http://owu.linkpc.net/carsAPI/v1/cars', {
            cache: "no-store"
        });
        return res.json();
    },


    create: async (car: { brand: string; price: number; year: number}) => {
        const res = await fetch('http://owu.linkpc.net/carsAPI/v1/cars',{
            method: 'POST',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(car),
        });
        return res.json()
    },
};