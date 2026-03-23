import { app } from "./app.js";
import{connectDb} from "./database/db.js";



const port = 3000;

const main = async () => {
    try {
        await connectDb()
        app.listen(port, () => {
            console.log("server is running");

        })

    } catch (error) {
    }
}

main();