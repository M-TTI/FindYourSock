import { DataSource } from "typeorm"
import { User } from "../../entities/User.js"

export const AppDataSource = new DataSource({
    type: "postgres",
    host: "db",
    port: 5432,
    username: "postgres",
    password: process.env.POSTGRES_PASSWORD!,
    database: "postgres",
    logging: true,
    synchronize: true,
    entities: [User],
});

try {
    await AppDataSource.initialize()
    console.log("Data Source has been initialized!");
} catch (error) {
    console.error("Error during Data Source initialization", error);
}
