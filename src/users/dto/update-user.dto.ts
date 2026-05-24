import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto'; // <-- Verify this line

export class UpdateUserDto extends PartialType(CreateUserDto) {}