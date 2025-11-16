import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
} from "typeorm";

import { IsEmail, Length } from "class-validator";


@Entity("users")
@Unique(["email"])
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column("varchar",{ length: 100 })
  @Length(2, 100)
  name: string;

  @Column("varchar",{ length: 150 })
  @IsEmail({}, { message: "Invalid email format" })
  email: string;

  @Column("text",{ select: false }) 
  password: string; 

  @Column("boolean",{ default: false })
  isVerified: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
