import { Controller, Get, Route, Tags, Path, Post, Body } from "tsoa";
import { UserService } from "../../services/user/user.services"

@Route("users")
@Tags("Users")
export class UserController extends Controller {
  private userService = new UserService();

  @Get("/")
  public async getUsers() {
    return this.userService.getUsers();
  }

  @Get("{id}")
  public async getUserById(@Path() id: string) {
    return this.userService.getUserById(id);
  }
 
}
