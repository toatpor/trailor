import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '../user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UpdateAge {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  public async updateAllUser() {
    const users = await this.userRepository.find();

    for (let index = 0; index < users.length; index++) {
      users[index].age = Math.abs(
        users[index].age - (new Date().getFullYear() - 1),
      );
      await this.userRepository.save(users);
    }
    return users;
  }
}
