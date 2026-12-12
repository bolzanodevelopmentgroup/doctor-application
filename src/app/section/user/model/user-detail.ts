import { IUserDetail } from '../interface/user-detail';
export class UserClinic {
    constructor(
        public AssociateId : number,
        public AssociateClinicId : number,
        public AssociateUserId : number,
        public AssociateClinicName : string,
    ){ }
}
export class UserDetail implements IUserDetail{
    constructor(
        public UserId : number,
        public UserName : string,
        public UserPassword : string,
        public UserRePassword : string,
        public UserRole : string,
        public UserRoleId : number ,
        public FirstName : string,
        public LastName : string,
        public Gender : string,
        public ContactNo : number,
        public UserAddress : string,
        public Email : string,
        public ImagePath : string,
        public FacebookProfile: string,
        public LinkedInProfile: string,
        public UserType: string,
        public SpecializationId : number,
        public SpecializationText : string,
        public Type : string,
        public OrganizationId : number,
        public OrganizationName : string,
        public UserClinic : UserClinic[],
        public ColorCode : string
    ){ }
}
