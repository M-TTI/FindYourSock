import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("users")
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column("varchar", { length: 20 })
    username!: string;

    constructor(id: number, username: string) {
        this.id = id;
        this.username = username;
    }
}