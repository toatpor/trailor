import { Exclude } from 'class-transformer';
import { formatInTimeZone } from 'node_modules/date-fns-tz/dist/cjs';
import { BookingEntity } from 'src/booking/booking.entity';
import { ProvinceEntity } from 'src/province/province.entity';
import { UserEntity } from 'src/user/user.entity';
import { VehicleEntity } from 'src/vehicle/vehicle.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('detail')
export class ClientBookingEntity {
  @PrimaryGeneratedColumn()
  id: number;
  // 11 -4

  @Exclude()
  @Column({
    type: 'timestamp',
    // default: fromZonedTime(
    //   addHours(new Date(), 7),
    //   'Asia/Bangkok',
    //   // 'yyyy-MM-dd HH:mm:ssXXX',
    // ),
    default: formatInTimeZone(
      new Date(),
      'Asia/Bangkok',
      'yyyy-MM-dd HH:mm:ssXXX',
    ),
    nullable: false,
  })
  createDate: Date;

  @Column({
    type: 'text',
    nullable: true,
  })
  remark?: string;

  @Column({
    type: 'int2',
    nullable: true,
    default: 4800,
  })
  price?: number;

  @Column({
    type: 'int2',
    nullable: true,
    default: 1000,
  })
  deposits?: number;

  @Column({
    type: 'int2',
    nullable: true,
  })
  balance?: number;

  @Column({
    type: 'int2',
    nullable: true,
  })
  cost?: number;

  @ManyToOne(() => BookingEntity, (booking) => booking.clientBooking)
  booking: BookingEntity;

  @ManyToOne(() => VehicleEntity, (vehicle) => vehicle.clientBooking)
  vehicle: VehicleEntity;

  @ManyToOne(() => UserEntity, (user) => user.bookingDetail)
  user: UserEntity;

  @ManyToOne(() => ProvinceEntity, (province) => province.pick)
  pick: ProvinceEntity;

  @ManyToOne(() => ProvinceEntity, (province) => province.drop)
  drop: ProvinceEntity;
}
