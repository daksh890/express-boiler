import { Controller, Get, Route, Tags, Path, Post, Body } from "tsoa";
import { AuthService } from "../../services/auth/auth.services";
import { Response } from "express";
import { error } from "console";

@Route("auth")
@Tags("Auth")
export class AuthController extends Controller {
  private authService = new AuthService();

  @Post("signup")
    public async signUp(@Body() body: { name: string; email: string; password: string }) {
        try{
            const { name, email, password } = body;
            const user = await this.authService.signUp(name, email, password);
            this.setStatus(201);
            return user;
        } catch (err:any) {
            this.setStatus(400);
            return {error: err.message};
        }
    }

    @Post("login")
    public async signIn(@Body() body: { email: string; password: string }) {
        try{
            const { email, password } = body;
            const result = await this.authService.signIn(email, password);
            this.setStatus(200);
            return result;
        } catch (err:any) {
            this.setStatus(400);
            return  {error: err.message};
        }
    }
}