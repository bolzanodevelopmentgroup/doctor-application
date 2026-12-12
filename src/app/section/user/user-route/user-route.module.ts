import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MyDatePickerModule  } from 'mydatepicker';
import { CommonServiceService } from '../../../component/common/common-service.service';
import { ViewUsersComponent } from '../view-users/view-users.component';
import { CreateUserComponent } from '../create-user/create-user.component';
import { UserDetailComponent } from '../user-detail/user-detail.component';
import { UserProfileComponent } from '../user-profile/user-profile.component'; 
import { ReviewsComponent } from '../reviews/reviews.component'; 
import { LoaderComponentUserData } from '../../../shared/component/loader-data/loader.component';
import { ColorPickerModule } from 'ngx-color-picker';
import {CUSTOM_ELEMENTS_SCHEMA} from  '@angular/core';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    MyDatePickerModule,
    ColorPickerModule,
     RouterModule.forChild([
            {path : 'viewuser', component : ViewUsersComponent},
            {path : 'createuser', component : CreateUserComponent}, 
            {path : 'userupdate/:id', component : CreateUserComponent},
            {path : 'userdetail/:id', component : UserDetailComponent},
            {path : 'userdetail', component : UserDetailComponent},
            {path : 'profile/:id', component : CreateUserComponent},
            {path : 'reviews', component: ReviewsComponent}  
          ])
    
  ],
  declarations: [
    ViewUsersComponent,
    CreateUserComponent,
    UserDetailComponent,
    LoaderComponentUserData,
    UserProfileComponent,
    ReviewsComponent 
  ],
  providers : [CommonServiceService],
  exports: [RouterModule],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ]
})
export class UserRouteModule { }
