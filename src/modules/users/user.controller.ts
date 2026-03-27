import { 
  Body, 
  Controller, 
  Delete, 
  Get, 
  HttpCode, 
  HttpException, 
  HttpStatus, 
  Param, 
  ParseIntPipe, 
  Post, 
  Put, 
  Req, 
  UseGuards
} from "@nestjs/common";

import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { CreateUserDto } from "./dto/create.user.dto";
import { UpdateUserDto } from "./dto/update.user.dto";
import { UserService } from "./user.service";
import { User } from "@prisma/client";
import { AuthGuard } from "src/common/guards/auth.guard";

type SafeUser = Omit<User, 'password' | 'refresh_token'>;

@Controller('api/users')
@ApiTags("Usuarios")
@UseGuards(AuthGuard)
export class UserController {

  constructor(
    private readonly userSvc: UserService
  ) {}

  // Obtener todos los usuarios

  // no mostrar el usuario que esta en sesión
  @Get()
  public async getUsers(@Req()request: any): Promise<SafeUser[]> {
    const user = request['user'];
    return await  this.userSvc.getUsers(user.id);
  }

  // Obtener usuario por ID
  @Get(':id')
  @HttpCode(200)
  public async getUserById(
    @Param("id", ParseIntPipe) id: number
  ): Promise<SafeUser> {

    const user = await this.userSvc.getUserById(id);

    if (!user) {
      throw new HttpException(
        `Usuario con ID ${id} no encontrado`,
        HttpStatus.NOT_FOUND
      );
    }

    return user;
  }

  // Insertar usuario
  @Post()
  @ApiOperation({ summary: 'Insert a user in the db' })
  public async insert(
    @Body() user: CreateUserDto
  ): Promise<SafeUser> {

    const result = await this.userSvc.insertUser(user);

    if (!result) {
      throw new HttpException(
        "Usuario no registrado",
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }

    return result;
  }

  // Actualizar usuario
  @Put(":id")
  public async updateUser(
    @Param("id", ParseIntPipe) id: number,
    @Body() user: UpdateUserDto
  ): Promise<SafeUser> {

    return this.userSvc.updateUser(id, user);
  }

  // Eliminar usuario
  @Delete(':id')
  public async deleteUser(
    @Param("id", ParseIntPipe) id: number
  ): Promise<boolean> {

    const result = await this.userSvc.deleteUser(id);

    if (!result) {
      throw new HttpException(
        "User not Found",
        HttpStatus.NOT_FOUND
      );
    }

    return true;
  }
}