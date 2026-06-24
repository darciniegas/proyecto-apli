import { IsInt, Min } from 'class-validator';

export class CreatePrestamoDto {
  @IsInt()
  usuarioId: number;

  @IsInt()
  equipoId: number;

  @IsInt()
  @Min(1)
  cantidad: number;
}
