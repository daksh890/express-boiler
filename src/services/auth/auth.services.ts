import bycrypt from 'bcryptjs';
import { validate } from "class-validator";
import { AppDataSource } from '../../config/dbSource';
import { User } from '../../entities/User';
import { signJwt } from '../../utils/jwt';

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);

export class AuthService {
    private userRepo = AppDataSource.getRepository(User);

    async signUp(name:string, email: string, password: string) {
        const exist = await this.userRepo.findOne({ where: { email } });
        if (exist) {
            throw new Error('Email already in use');
        }

        const hashed = await bycrypt.hash(password, SALT_ROUNDS);
        const user = this.userRepo.create({ name, email, password: hashed });
         const errors = await validate(user);
            if (errors.length > 0) {
              const messages = errors.map(e => Object.values(e.constraints || {})).flat();
              throw new Error(messages.join(", "));
            }
        const saved = await this.userRepo.save(user);
        
        //@ts-ignore
        delete saved.password;
        console.log(saved);
        return saved;
    }

    async signIn(email: string, password: string) {
        const user = await this.userRepo.findOne({ where: { email }, select: ['id', 'email', 'password', 'name'] });
        if(!user) throw new Error('Invalid email or password');
        
        const isValid = await bycrypt.compare(password, user.password);
        if(!isValid) throw new Error('Invalid email or password');

        const token = signJwt({ id: user.id, email: user.email });

        const resultUser = {id:user.id, email:user.email, name:user.name};
        
        return { user: resultUser, token };     
    }
}