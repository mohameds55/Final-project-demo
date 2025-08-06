import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, BsDropdownModule],
  providers: [BsModalService],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  // today = new Date();
  bsModalRef?: BsModalRef;

  constructor(private modalService: BsModalService) {}
  ngOnInit() {}
  // openEditProfile() {
  //   // const initialState = {
  //   //   class: 'modal-lg',
  //   // } as any;
  //   this.bsModalRef = this.modalService.show(EditProfileComponent, {
  //     class: 'customer-note-modal modal-lg',
  //     // initialState,
  //   });
  //   // this.bsModalRef.content.closeBtnName = 'Close';
  //   // this.bsModalRef.onHide?.subscribe((data) => {
  //   //   if (data === 'get_users') {
  //   //     this.getAllUsers();
  //   //   }
  //   // });
  // }

  // logout() {
  //   this.oidcSecurityService
  //     .logoff()
  //     .subscribe((result) => console.log(result));
  // }
}
