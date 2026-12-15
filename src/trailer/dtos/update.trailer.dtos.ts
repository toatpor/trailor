import { PartialType } from '@nestjs/mapped-types';
import { CreateTrailerDtos } from './create.trailer.dtos';

export class UpdateTrailerDto extends PartialType(CreateTrailerDtos) {}
