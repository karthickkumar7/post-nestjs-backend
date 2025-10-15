import { ERole } from 'src/types';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { PostEntity } from './post.entity';

@Entity()
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  username: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ default: '' })
  token: string;

  @Column({ default: ERole.USER })
  role: ERole;

  @OneToMany(() => PostEntity, (post) => post.user)
  posts: PostEntity['id'][];
}
