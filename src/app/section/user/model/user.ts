import { IUser } from '../interface/user';

export class User implements IUser{
    constructor(
        public UserId : number,
        public UserName : string,
        public UserPassword : string,
        public UserRole : string,
        public UserRoleId : number 
    ){ }
}
