import { IRole } from '../interface/role';
export class Role implements IRole{
    constructor(public RoleId : number,public RoleName : string){
        
    }
}