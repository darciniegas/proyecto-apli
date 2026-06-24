import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateEquipoDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsString()
  @IsOptional()
  marca?: string;

  @IsString()
  @IsNotEmpty()
  serial: string;

  @IsInt()
  @Min(1)
  cantidad: number;

  @IsInt()
  @Min(1)
  disponibles: number;

  @IsInt()
  categoriaId: number;
}