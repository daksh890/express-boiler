import { AppDataSource } from "../../config/dbSource";
import { User } from "../../entities/User";
import { validate } from "class-validator";

export class UserService {
  private repo = AppDataSource.getRepository(User);

  async getUsers() {
    const users = await this.repo.find();
    return users;
  }

  async getUserById(id: string) {
    const user = await this.repo.findOne({ where: { id } });
    if(!user){
        throw new Error(`User with ID ${id} not found`);
    }
    return user;
  }
}
